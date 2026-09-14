import api from "../services/api";

const AuthService = {
    login:async(data)=>{
        const res = await api.post("/login",data);
        return res.data;
    },
    getProfile:async()=>{
        const res = await api.get("/profile");
        return res.data;
    }
}
export default AuthService;