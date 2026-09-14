import api from "./api";

export const ticketService= {
    CountStatus: async ()=>{
        const response = await api.get('/tickets/status/count');
        return response.data;
    },
    createTicket: async (ticketData)=>{
        const response = await api.post('/tickets/create',ticketData);
        return response.data;
    },
    updateTicket: async (id,ticketData)=>{
        const response = await api.post(`/tickets/update/${id}`,ticketData);
        return response.data;
    },
    deleteTicket: async (id)=>{
        const response = await api.delete(`/tickets/delete/${id}`);
        return response.data;
    }
};
