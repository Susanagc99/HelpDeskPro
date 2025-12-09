import cron from 'node-cron';
import dbConnection from '@/lib/database';
import Ticket from '@/database/models/tickets';
import Comment from '@/database/models/comments';
import User from '@/database/models/users';
import { sendEmail } from '@/lib/email';
import { agentReminderTemplate } from '@/lib/emailTemplates/agentReminder';

/**
 * Function to find tickets without agent response
 * A ticket is considered "unresponded" if:
 * - Status is 'open' or 'in_progress'
 * - Has no comments from agents
 */
async function findUnrespondedTickets() {
    try {
        await dbConnection();

        // Get all open and in_progress tickets
        const openTickets = await Ticket.find({
            status: { $in: ['open', 'in_progress'] },
        }).lean();

        // Get all agent comments
        const agentComments = await Comment.find({
            authorRole: 'agent',
        }).lean();

        // Create a Set of ticket IDs that have agent comments
        const ticketsWithAgentResponse = new Set(
            agentComments.map((comment) => comment.ticketId.toString())
        );

        // Filter tickets that don't have agent comments
        const unrespondedTickets = openTickets.filter(
            (ticket) => !ticketsWithAgentResponse.has(ticket._id.toString())
        );

        return unrespondedTickets;
    } catch (error) {
        console.error('Error finding unresponded tickets:', error);
        throw error;
    }
}

/**
 * Function to send reminder emails to all agents
 */
async function sendReminderEmails() {
    try {
        // Find unresponded tickets
        const unrespondedTickets = await findUnrespondedTickets();

        if (unrespondedTickets.length === 0) {
            return;
        }

        // Get all active agents
        const agents = await User.find({
            role: 'agent',
            isActive: true,
        }).lean();

        if (agents.length === 0) {
            return;
        }

        // Prepare ticket data for email
        const ticketsData = unrespondedTickets.map((ticket) => ({
            title: ticket.title,
            priority: ticket.priority,
            createdAt: ticket.createdAt,
            clientName: ticket.clientName,
        }));

        // Send email to each agent
        const emailPromises = agents.map(async (agent) => {
            try {
                const emailHtml = agentReminderTemplate(agent.name, ticketsData);
                await sendEmail({
                    to: agent.email,
                    subject: `Reminder: ${unrespondedTickets.length} Ticket(s) Awaiting Response`,
                    html: emailHtml,
                });
            } catch (error: any) {
                console.error(`Error sending reminder to ${agent.email}:`, error.message);
            }
        });

        await Promise.all(emailPromises);
    } catch (error: any) {
        console.error('Error in ticket reminder cron job:', error);
    }
}

/**
 * Initialize cron job for ticket reminders
 * Runs daily at 9:00 AM
 * Cron expression: '0 9 * * *' (minute 0, hour 9, every day)
 */
export function initializeTicketRemindersCron() {
    // Schedule: Every day at 9:00 AM
    const cronExpression = '0 9 * * *';

    // Schedule the cron job
    cron.schedule(cronExpression, async () => {
        await sendReminderEmails();
    });

    // Run once on startup for testing (can be disabled in production)
    // This allows immediate testing of the reminder functionality
    sendReminderEmails().catch((error) => {
        console.error('Error running initial reminder check:', error);
    });
}

