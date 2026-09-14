import {  useContext, useEffect, useState } from "react";
import rolePermissionService from "../services/rolePermissionService";
import Swal from "sweetalert2";
import { useParams } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const usePermssion = ()=>{
        const [permission,setPermission] = useState([]);
        const [loading,setLoading] = useState(false);
        const {RoleId} =useParams();

        const {setPermission:ContextPermission} = useContext(AuthContext);
        useEffect(()=>{
        async function LoadPermission(){
                try{
                    setLoading(true);
                    const res = await rolePermissionService.getPermssionById(RoleId);
                    const Permission_name = res.map(p=>p.permission_name);
                    setPermission(Permission_name);

                }catch(err){
                    console.log(err);
                    throw err;
                }finally{
                    setLoading(false);
                }
        }
        LoadPermission();
        },[RoleId]);

        const updatePermissio = async (roleId,PermissionData)=>{
            try{
                setLoading(true);
                const update =  await rolePermissionService.updatePermissio(roleId,PermissionData);

                const newestUpadte = update.permission_data.map((value)=>{
                    return {permission_name:value}
                });
                if(update.success){
                    if(Number(update.role_update)===Number(update.current_role)){
                        ContextPermission(newestUpadte);
                        console.log("here is inside current role");
                    }
                    Swal.fire("Updated",update.message, "success");
                }
            }catch(err){
                Swal.fire("Error!", "Something went wrong while Updating.", "error");
                throw err;
            }finally{
                setLoading(false);
            }
        }

        return {permission,setPermission,loading,updatePermissio};
    }
    export default usePermssion;