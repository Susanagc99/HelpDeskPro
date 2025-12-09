import { NextRequest, NextResponse } from 'next/server';
import dbConnection from '@/lib/database';
import Ticket from '@/database/models/tickets';
import { updateTicketSchema } from '@/schemas/ticketSchemas';
import { sendEmail } from '@/lib/email';
import { ticketClosedTemplate } from '@/lib/emailTemplates/ticketClosed';

/**
 * GET /api/tickets/[id]
 * Gets a specific ticket by ID
 * Useful for ticket detail view
 */
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnection();

        const { id } = await params;
        const ticket = await Ticket.findById(id).lean();

        if (!ticket) {
            return NextResponse.json(
                { error: 'Ticket not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: ticket,
        });

    } catch (error) {
        console.error('Error fetching ticket:', error);
        return NextResponse.json(
            { error: 'Error fetching ticket' },
            { status: 500 }
        );
    }
}

/**
 * PUT /api/tickets/[id]
 * Updates an existing ticket
 * Allows updating: status, priority
 * Only agents should be able to update
 */
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnection();

        const { id } = await params;
        const body = await request.json();

        // Validate with Yup
        try {
            await updateTicketSchema.validate(body);
        } catch (error: any) {
            return NextResponse.json(
                { error: error.message || 'Validation error' },
                { status: 400 }
            );
        }

        // Check if ticket exists
        const existingTicket = await Ticket.findById(id);

        if (!existingTicket) {
            return NextResponse.json(
                { error: 'Ticket not found' },
                { status: 404 }
            );
        }

        // Check if ticket is being closed
        const isClosing = body.status === 'closed' && existingTicket.status !== 'closed';

        // Update only sent fields
        const updatedTicket = await Ticket.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        // Send email notification if ticket was closed
        if (isClosing && updatedTicket) {
            try {
                const emailHtml = ticketClosedTemplate(
                    updatedTicket.clientName,
                    updatedTicket.title,
                    id
                );
                await sendEmail({
                    to: updatedTicket.clientEmail,
                    subject: `Ticket Closed: ${updatedTicket.title}`,
                    html: emailHtml,
                });
            } catch (emailError: any) {
                // Log email error but don't fail the request
                console.error('Error sending ticket closure email:', emailError);
            }
        }

        return NextResponse.json({
            success: true,
            data: updatedTicket,
            message: 'Ticket updated successfully',
        });

    } catch (error: any) {
        console.error('Error updating ticket:', error);
        return NextResponse.json(
            { error: error.message || 'Error updating ticket' },
            { status: 500 }
        );
    }
}

