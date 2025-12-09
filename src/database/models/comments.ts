import { Schema, model, models, Types } from 'mongoose';

// TypeScript interface
export interface IComment {
    ticketId: Types.ObjectId; // Reference to ticket (ObjectId is still useful here)
    author: string; // CC of user commenting
    authorName: string; // Author name
    authorEmail: string; // Author email
    authorRole: 'client' | 'agent'; // Author role
    message: string;
    createdAt?: Date;
}

// Mongoose schema
const CommentSchema = new Schema(
    {
        ticketId: {
            type: Schema.Types.ObjectId,
            ref: 'Ticket',
            required: [true, 'TicketId is required'],
        },
        author: {
            type: String,
            required: [true, 'Author (CC) is required'],
            trim: true,
        },
        authorName: {
            type: String,
            required: [true, 'Author name is required'],
            trim: true,
        },
        authorEmail: {
            type: String,
            required: [true, 'Author email is required'],
            trim: true,
            lowercase: true,
        },
        authorRole: {
            type: String,
            enum: ['client', 'agent'],
            required: [true, 'Author role is required'],
        },
        message: {
            type: String,
            required: [true, 'Message is required'],
            trim: true,
            minlength: [1, 'Message cannot be empty'],
            maxlength: [2000, 'Message cannot exceed 2000 characters'],
        },
    },
    {
        timestamps: { createdAt: true, updatedAt: false }, // Only createdAt
    }
);

// Index to improve searches by ticket
CommentSchema.index({ ticketId: 1, createdAt: 1 });

// Export model
const Comment = models.Comment || model<IComment>('Comment', CommentSchema);

export default Comment;

