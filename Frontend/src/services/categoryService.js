import api from "./api";

export const categoryService= {
    getAllCategory: async ()=>{
        const  response = await api.get('/categories');
        return response.data;
    },
    createCategory: async (categroyData)=>{
        const response = await api.post('/categories/create',categroyData);
        return response.data;
    },
    updateCategory: async (id,categroyData)=>{
        const response = await api.put(`/categories/update/${id}`,categroyData);
        return response.data;
    },
    deleteCategory: async (id)=>{
        const response = await api.delete(`/categories/delete/${id}`);
        return response.data;
    }
};
