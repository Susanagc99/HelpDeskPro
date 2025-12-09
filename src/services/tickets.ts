import axios from "axios";

/**
 * Interfaces para tipar las respuestas y peticiones
 * Facilitan el autocompletado y evitan errores de tipado
 */

export interface CreateTicketData {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    createdBy: string;
    clientName: string;
    clientEmail: string;
}

export interface UpdateTicketData {
    title?: string;
    description?: string;
    status?: 'open' | 'in_progress' | 'resolved' | 'closed';
    priority?: 'low' | 'medium' | 'high';
}

export interface TicketResponse {
    _id: string;
    title: string;
    description: string;
    createdBy: string;
    clientName: string;
    clientEmail: string;
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    priority: 'low' | 'medium' | 'high';
    createdAt: string;
    updatedAt: string;
}

export interface GetTicketsParams {
    createdBy?: string;
    status?: string;
    priority?: string;
}

/**
 * Servicio: Obtener lista de tickets
 * Permite filtrar por cliente, estado o prioridad
 */
export const getTickets = async (params?: GetTicketsParams) => {
    try {
        const queryParams = new URLSearchParams();

        if (params?.createdBy) queryParams.append("createdBy", params.createdBy);
        if (params?.status) queryParams.append("status", params.status);
        if (params?.priority) queryParams.append("priority", params.priority);

        const queryString = queryParams.toString();
        const url = queryString ? `/api/tickets?${queryString}` : "/api/tickets";

        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error fetching tickets");
    }
};

/**
 * Servicio: Obtener un ticket por ID
 * Usado para vista de detalle de ticket
 */
export const getTicketById = async (id: string) => {
    try {
        const response = await axios.get(`/api/tickets/${id}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error fetching ticket");
    }
};

/**
 * Servicio: Crear un nuevo ticket
 * Solo clientes deberían poder crear tickets
 */
export const createTicket = async (ticketData: CreateTicketData) => {
    try {
        const response = await axios.post("/api/tickets", ticketData);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error creating ticket");
    }
};

/**
 * Servicio: Actualizar un ticket existente
 * Solo agentes deberían poder actualizar (validar en frontend)
 */
export const updateTicket = async (id: string, ticketData: UpdateTicketData) => {
    try {
        const response = await axios.put(`/api/tickets/${id}`, ticketData);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw error;
        }
        throw new Error("Unknown error updating ticket");
    }
};
