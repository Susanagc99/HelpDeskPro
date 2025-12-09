import axios from "axios";

/**
 * Interfaces para tipar las respuestas y peticiones de comentarios
 */

export interface CreateCommentData {
    ticketId: string;
    author: string;
    authorName: string;
    authorEmail: string;
    authorRole: 'client' | 'agent';
    message: string;
}

export interface CommentResponse {
    _id: string;
    ticketId: string;
    author: string;
    authorName: string;
    authorEmail: string;
    authorRole: 'client' | 'agent';
    message: string;
    createdAt: string;
}

/**
 * Servicio: Obtener comentarios de un ticket
 * Retorna comentarios en orden cronológico
 */
export const getCommentsByTicket = async (ticketId: string) => {
    try {
        const response = await axios.get(`/api/comments?ticketId=${ticketId}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error fetching comments");
    }
};

/**
 * Servicio: Crear un nuevo comentario
 * Tanto clientes como agentes pueden comentar
 */
export const createComment = async (commentData: CreateCommentData) => {
    try {
        const response = await axios.post("/api/comments", commentData);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error creating comment");
    }
};

/**
 * Servicio: Actualizar un comentario existente
 * Solo el autor puede editar su propio comentario
 */
export const updateComment = async (commentId: string, message: string, authorCC: string) => {
    try {
        const response = await axios.put(`/api/comments/${commentId}`, {
            message,
            authorCC,
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error updating comment");
    }
};

/**
 * Servicio: Eliminar un comentario
 * Solo el autor puede eliminar su propio comentario
 */
export const deleteComment = async (commentId: string, authorCC: string) => {
    try {
        const response = await axios.delete(`/api/comments/${commentId}?authorCC=${authorCC}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error deleting comment");
    }
};

