import { Schema, model, models } from 'mongoose';

// TypeScript interface
export interface IUser {
    username: string;
    password: string;
    name: string;
    email: string;
    cc: string; // ID document
    role: 'client' | 'agent';
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

// Mongoose schema
const UserSchema = new Schema(
    {
        username: {
            type: String,
            required: [true, 'Username is required'],
            unique: true,
            trim: true,
            lowercase: true,
            minlength: [3, 'Username must be at least 3 characters'],
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at least 6 characters'],
        },
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
        },
        cc: {
            type: String,
            required: [true, 'CC (documento) is required'],
            unique: true,
            trim: true,
        },
        role: {
            type: String,
            enum: ['client', 'agent'],
            default: 'client',
            required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    }
);

// Export model (avoid recreating if already exists)
const User = models.User || model<IUser>('User', UserSchema);

export default User;

