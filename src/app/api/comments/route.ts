import { NextRequest, NextResponse } from 'next/server';
import dbConnection from '@/lib/database';
import Comment from '@/database/models/comments';
import Ticket from '@/database/models/tickets';
import { createCommentSchema } from '@/schemas/ticketSchemas';
import { sendEmail } from '@/lib/email';
import { agentResponseTemplate } from '@/lib/emailTemplates/agentResponse';

/**
 * GET /api/comments
 * Gets comments for a specific ticket
 * Required query param: ticketId
 * Returns comments ordered chronologically
 */
export async function GET(request: NextRequest) {
    try {
        await dbConnection();

        const { searchParams } = new URL(request.url);
        const ticketId = searchParams.get('ticketId');

        if (!ticketId) {
            return NextResponse.json(
                { error: 'ticketId is required' },
                { status: 400 }
            );
        }

        // Get comments ordered by date (oldest first)
        const comments = await Comment.find({ ticketId })
            .sort({ createdAt: 1 })
            .lean();

        return NextResponse.json({
            success: true,
            data: comments,
            count: comments.length,
        });

    } catch (error) {
        console.error('Error fetching comments:', error);
        return NextResponse.json(
            { error: 'Error fetching comments' },
            { status: 500 }
        );
    }
}

/**
 * POST /api/comments
 * Creates a new comment on a ticket
 * Body: { ticketId, author, authorName, authorEmail, authorRole, message }
 * Validates data with Yup before saving
 */
export async function POST(request: NextRequest) {
    try {
        await dbConnection();

        const body = await request.json();

        // Validate with Yup
        try {
            await createCommentSchema.validate(body);
        } catch (error: any) {
            return NextResponse.json(
                { error: error.message || 'Validation error' },
                { status: 400 }
            );
        }

        // Create comment
        const newComment = await Comment.create({
            ticketId: body.ticketId,
            author: body.author,
            authorName: body.authorName,
            authorEmail: body.authorEmail,
            authorRole: body.authorRole,
            message: body.message,
        });

        // Send email notification if agent commented
        if (body.authorRole === 'agent') {
            try {
                // Get ticket info for email
                const ticket = await Ticket.findById(body.ticketId).lean();
                if (ticket) {
                    const emailHtml = agentResponseTemplate(
                        ticket.clientName,
                        ticket.title,
                        body.authorName,
                        body.message,
                        body.ticketId
                    );
                    await sendEmail({
                        to: ticket.clientEmail,
                        subject: `New Response to Your Ticket: ${ticket.title}`,
                        html: emailHtml,
                    });
                }
            } catch (emailError: any) {
                // Log email error but don't fail the request
                console.error('Error sending agent response email:', emailError);
            }
        }

        return NextResponse.json({
            success: true,
            data: newComment,
            message: 'Comment added successfully',
        }, { status: 201 });

    } catch (error: any) {
        console.error('Error creating comment:', error);
        return NextResponse.json(
            { error: error.message || 'Error creating comment' },
            { status: 500 }
        );
    }
}

