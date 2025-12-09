import { NextRequest, NextResponse } from 'next/server';
import dbConnection from '@/lib/database';
import Ticket from '@/database/models/tickets';
import { createTicketSchema } from '@/schemas/ticketSchemas';
import { sendEmail } from '@/lib/email';
import { ticketCreatedTemplate } from '@/lib/emailTemplates/ticketCreated';

/**
 * GET /api/tickets
 * Gets list of tickets with optional filters
 * Query params: createdBy, status, priority
 * Supports filtering for clients (only their tickets) and agents (all tickets)
 */
export async function GET(request: NextRequest) {
    try {
        await dbConnection();

        const { searchParams } = new URL(request.url);
        
        // Dynamic filter construction
        const filters: any = {};

        // Filter by client (user CC)
        const createdBy = searchParams.get('createdBy');
        if (createdBy) {
            filters.createdBy = createdBy;
        }

        // Filter by status
        const status = searchParams.get('status');
        if (status) {
            filters.status = status;
        }

        // Filter by priority
        const priority = searchParams.get('priority');
        if (priority) {
            filters.priority = priority;
        }

        // Get tickets ordered by date (most recent first)
        const tickets = await Ticket.find(filters)
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({
            success: true,
            data: tickets,
            count: tickets.length,
        });

    } catch (error) {
        console.error('Error fetching tickets:', error);
        return NextResponse.json(
            { error: 'Error fetching tickets' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/tickets
 * Creates a new ticket
 * Body: { title, description, priority, createdBy, clientName, clientEmail }
 * Validates data with Yup before saving
 */
export async function POST(request: NextRequest) {
    try {
        await dbConnection();

        const body = await request.json();

        // Validate with Yup
        try {
            await createTicketSchema.validate(body);
        } catch (error: any) {
            return NextResponse.json(
                { error: error.message || 'Validation error' },
                { status: 400 }
            );
        }

        // Create ticket with default values
        const newTicket = await Ticket.create({
            title: body.title,
            description: body.description,
            priority: body.priority || 'medium',
            createdBy: body.createdBy,
            clientName: body.clientName,
            clientEmail: body.clientEmail,
            status: 'open', // Initial status is always 'open'
        });

        // Send email notification to client
        try {
            const emailHtml = ticketCreatedTemplate(
                body.clientName,
                body.title,
                body.description,
                newTicket._id.toString(),
                body.priority || 'medium'
            );
            await sendEmail({
                to: body.clientEmail,
                subject: `Ticket Created: ${body.title}`,
                html: emailHtml,
            });
        } catch (emailError: any) {
            // Log email error but don't fail the request
            console.error('Error sending ticket creation email:', emailError);
        }

        return NextResponse.json({
            success: true,
            data: newTicket,
            message: 'Ticket created successfully',
        }, { status: 201 });

    } catch (error: any) {
        console.error('Error creating ticket:', error);
        return NextResponse.json(
            { error: error.message || 'Error creating ticket' },
            { status: 500 }
        );
    }
}

