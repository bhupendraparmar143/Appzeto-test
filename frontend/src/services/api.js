import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const getTicketById = (id) =>
    api.get(`/tickets/${id}`);

export const updateTicket = (id, data) =>
    api.patch(`/tickets/${id}`, data);

export const addComment = (id, data) =>
    api.post(`/tickets/${id}/comments`, data);

export default api;