import axios from "axios";
import { getToken } from "../utils/Auth";

const api = axios.create({
    baseURL:'http://127.0.0.1:8000/api',
    headers:{
        'Accept': 'application/json'
    }
})

api.interceptors.request.use((config)=>{
    const latestToken = getToken();
    if(latestToken){
        config.headers.Authorization = `Bearer ${latestToken}`;
    }
    return config;
},(error)=>{
    return Promise.reject(error);
})

export default api;