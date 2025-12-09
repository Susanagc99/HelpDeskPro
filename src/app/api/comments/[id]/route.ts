import { NextRequest, NextResponse } from 'next/server';
import dbConnection from '@/lib/database';
import Comment from '@/database/models/comments';
import { updateCommentSchema } from '@/schemas/ticketSchemas';

/**
 * PUT /api/comments/[id]
 * Updates an existing comment
 * Only the author can update their own comment
 * Body: { message }
 */
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnection();

        const { id } = await params;
        const body = await request.json();

        // Get comment to check author
        const existingComment = await Comment.findById(id);

        if (!existingComment) {
            return NextResponse.json(
                { error: 'Comment not found' },
                { status: 404 }
            );
        }

        // Validate that the requester is the author
        // We'll get author CC from the request body (sent from frontend)
        const requesterCC = body.authorCC;

        if (!requesterCC || existingComment.author !== requesterCC) {
            return NextResponse.json(
                { error: 'You can only edit your own comments' },
                { status: 403 }
            );
        }

        // Validate message
        try {
            await updateCommentSchema.validate({ message: body.message });
        } catch (error: any) {
            return NextResponse.json(
                { error: error.message || 'Validation error' },
                { status: 400 }
            );
        }

        // Update comment
        const updatedComment = await Comment.findByIdAndUpdate(
            id,
            { $set: { message: body.message } },
            { new: true, runValidators: true }
        );

        return NextResponse.json({
            success: true,
            data: updatedComment,
            message: 'Comment updated successfully',
        });

    } catch (error: any) {
        console.error('Error updating comment:', error);
        return NextResponse.json(
            { error: error.message || 'Error updating comment' },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/comments/[id]
 * Deletes an existing comment
 * Only the author can delete their own comment
 */
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnection();

        const { id } = await params;

        // Get comment to check author
        const existingComment = await Comment.findById(id);

        if (!existingComment) {
            return NextResponse.json(
                { error: 'Comment not found' },
                { status: 404 }
            );
        }

        // Get requester CC from query params
        const { searchParams } = new URL(request.url);
        const requesterCC = searchParams.get('authorCC');

        if (!requesterCC || existingComment.author !== requesterCC) {
            return NextResponse.json(
                { error: 'You can only delete your own comments' },
                { status: 403 }
            );
        }

        // Delete comment
        await Comment.findByIdAndDelete(id);

        return NextResponse.json({
            success: true,
            message: 'Comment deleted successfully',
        });

    } catch (error: any) {
        console.error('Error deleting comment:', error);
        return NextResponse.json(
            { error: error.message || 'Error deleting comment' },
            { status: 500 }
        );
    }
}

