/**
 * Initialize all cron jobs
 * This file should be imported in a server-side component
 */
import { initializeTicketRemindersCron } from './ticketReminders';

// Only run on server side
if (typeof window === 'undefined') {
    initializeTicketRemindersCron();
}

