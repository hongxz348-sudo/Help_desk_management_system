import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import { getToken } from "../utils/Auth";
import AuthService from "../services/AuthService";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [permissions, setPermission] = useState([]);
  const [loading,setLoading]=useState(true);
  
  useEffect(() => {
    async function loadProfile() {
        const token = getToken();
        if (!token) return;
        try {
          const res = await AuthService.getProfile();
          setUser(res.user);
          setPermission(res.permission);
        } catch (err) {
          console.log(err);
        }finally{
          setLoading(false);
        }
    }
    loadProfile();
  }, []);


  //This is use for Trigger the component when user login
  const  ReLogin = async (token) => {
    localStorage.setItem("token", token);
    const res = await AuthService.getProfile();
    setUser(res.user);
    setPermission(res.permission);
  };

  const hasPermission = (name) => {
    return permissions.some(
      (p) => p.permission_name === name
    );
  };

  const logout = () => {
    setUser(null);
    setPermission([]);
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        permissions,
        loading,
        setPermission,
        logout,
        ReLogin,
        hasPermission
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
