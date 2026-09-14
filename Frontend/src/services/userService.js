import api from "./api";

const userService = {
    getAllUsers:async(current_page,per_page) =>{
        const res = await api.get("/users",
            {
                params:{
                    current_page,
                    per_page
                }
            }
        );
        return res.data;
    },
    getUserById:async(userId) =>{
        const res = await api.get(`/users/${userId}`);
        return res.data;
    },
    createUser:async(userData) =>{
        const res = await api.post("/users/create",userData);
        return res.data;
    },
    updateUser:async(userId,UserData) =>{
        const res = await api.put(`/users/update/${userId}`,UserData);
        return res.data;
    },
    deteleUser:async(userId) =>{
        const res = await api.delete(`/users/delete/${userId}`);
        return res.data;
    },

};
export default userService;