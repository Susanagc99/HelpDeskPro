import { Schema, model, models } from 'mongoose';

// TypeScript interface
export interface ITicket {
    title: string;
    description: string;
    createdBy: string; // Client CC (ID document)
    clientName: string; // Client name
    clientEmail: string; // Client email
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    priority: 'low' | 'medium' | 'high';
    createdAt?: Date;
    updatedAt?: Date;
}

// Mongoose schema
const TicketSchema = new Schema(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            minlength: [5, 'Title must be at least 5 characters'],
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
            minlength: [10, 'Description must be at least 10 characters'],
        },
        createdBy: {
            type: String,
            required: [true, 'CreatedBy (CC) is required'],
            trim: true,
        },
        clientName: {
            type: String,
            required: [true, 'Client name is required'],
            trim: true,
        },
        clientEmail: {
            type: String,
            required: [true, 'Client email is required'],
            trim: true,
            lowercase: true,
        },
        status: {
            type: String,
            enum: ['open', 'in_progress', 'resolved', 'closed'],
            default: 'open',
            required: true,
        },
        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium',
            required: true,
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    }
);

// Indexes to improve search performance
TicketSchema.index({ createdBy: 1, status: 1 }); // By client CC
TicketSchema.index({ status: 1, priority: 1 });

// Export model
const Ticket = models.Ticket || model<ITicket>('Ticket', TicketSchema);

export default Ticket;
