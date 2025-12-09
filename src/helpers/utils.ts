/**
 * Formats date to readable format
 */
export const formatDate = (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

/**
 * Formats date to short format (mm/dd/yyyy)
 */
export const formatDateShort = (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US');
};

/**
 * Formats date with time
 */
export const formatDateTime = (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

/**
 * Capitaliza la primera letra de un string
 */
export const capitalize = (str: string): string => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Converts status to readable text
 */
export const getStatusText = (status: string): string => {
    const statusMap: Record<string, string> = {
        open: 'Open',
        in_progress: 'In Progress',
        resolved: 'Resolved',
        closed: 'Closed',
    };
    return statusMap[status] || status;
};

/**
 * Converts priority to readable text
 */
export const getPriorityText = (priority: string): string => {
    const priorityMap: Record<string, string> = {
        low: 'Low',
        medium: 'Medium',
        high: 'High',
    };
    return priorityMap[priority] || priority;
};

/**
 * Obtiene el color según el status
 */
export const getStatusColor = (status: string): string => {
    const colorMap: Record<string, string> = {
        open: '#3b82f6', // blue
        in_progress: '#f59e0b', // amber
        resolved: '#10b981', // green
        closed: '#6b7280', // gray
    };
    return colorMap[status] || '#6b7280';
};

/**
 * Obtiene el color según la prioridad
 */
export const getPriorityColor = (priority: string): string => {
    const colorMap: Record<string, string> = {
        low: '#10b981', // green
        medium: '#f59e0b', // amber
        high: '#ef4444', // red
    };
    return colorMap[priority] || '#6b7280';
};

/**
 * Valida si un email es válido
 */
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    return emailRegex.test(email);
};

/**
 * Trunca un texto si excede cierta longitud
 */
export const truncateText = (text: string, maxLength: number = 50): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

