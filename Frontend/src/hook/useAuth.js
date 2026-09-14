import {  useContext, useState } from "react";
import Swal from "sweetalert2";
import AuthService from "../services/AuthService";
import AuthContext from "../context/AuthContext";
import { setName, setToken } from "../utils/Auth";
const useAuth = ()=>{

    const [completed,setCompleted] = useState(false);
    const [isLogged,setIsLogger ] = useState(false);
    const {ReLogin} = useContext(AuthContext);
    const login = async (data)=>{
        try{
            setCompleted(true);
            const res = await AuthService.login(data);
            if(res.success){
                setIsLogger(res.success);
                setToken(res.access_token);
                ReLogin(res.access_token);
                setName(res.user.name);
                Swal.fire("Logged!", res.message, "success");
            }
        }catch(err){
            Swal.fire("Failed!", "Your email and password are Incorrect!", "error");
            throw err;
        }finally{
            setCompleted(false);
        }
    }
    return {completed,login,isLogged}
}

export default useAuth;