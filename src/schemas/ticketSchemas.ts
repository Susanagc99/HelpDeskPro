import * as yup from 'yup';

/**
 * Create ticket validation schema
 */
export const createTicketSchema = yup.object().shape({
    title: yup
        .string()
        .required('Title is required')
        .min(5, 'Title must be at least 5 characters')
        .max(200, 'Title cannot exceed 200 characters')
        .trim(),
    description: yup
        .string()
        .required('Description is required')
        .min(10, 'Description must be at least 10 characters')
        .trim(),
    priority: yup
        .string()
        .oneOf(['low', 'medium', 'high'], 'Priority must be low, medium or high')
        .required('Priority is required'),
    createdBy: yup
        .string()
        .required('Creator CC is required'),
    clientName: yup
        .string()
        .required('Client name is required'),
    clientEmail: yup
        .string()
        .required('Client email is required')
        .email('Must be a valid email'),
});

/**
 * Update ticket validation schema
 * Only allows updating status and priority
 */
export const updateTicketSchema = yup.object().shape({
    title: yup
        .string()
        .min(5, 'Title must be at least 5 characters')
        .max(200, 'Title cannot exceed 200 characters')
        .trim(),
    description: yup
        .string()
        .min(10, 'Description must be at least 10 characters')
        .trim(),
    status: yup
        .string()
        .oneOf(['open', 'in_progress', 'resolved', 'closed'], 'Invalid status'),
    priority: yup
        .string()
        .oneOf(['low', 'medium', 'high'], 'Invalid priority'),
});

/**
 * Create comment validation schema
 */
export const createCommentSchema = yup.object().shape({
    ticketId: yup
        .string()
        .required('Ticket ID is required'),
    author: yup
        .string()
        .required('Author CC is required'),
    authorName: yup
        .string()
        .required('Author name is required'),
    authorEmail: yup
        .string()
        .required('Author email is required')
        .email('Must be a valid email'),
    authorRole: yup
        .string()
        .oneOf(['client', 'agent'], 'Role must be client or agent')
        .required('Author role is required'),
    message: yup
        .string()
        .required('Message is required')
        .min(1, 'Message cannot be empty')
        .max(2000, 'Message cannot exceed 2000 characters')
        .trim(),
});

/**
 * Update comment validation schema
 * Only allows updating the message
 */
export const updateCommentSchema = yup.object().shape({
    message: yup
        .string()
        .required('Message is required')
        .min(1, 'Message cannot be empty')
        .max(2000, 'Message cannot exceed 2000 characters')
        .trim(),
});
