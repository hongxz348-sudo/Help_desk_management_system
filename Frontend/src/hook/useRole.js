import { useEffect, useState } from "react";
import roleService from "../services/roleService";
import Swal from "sweetalert2";
const useRole = ()=>{
    const [roleData,setRoleData] = useState([]);
    const [Loading,setLoading] = useState(false);
    useEffect(()=>{
        async function LoadRole(){
            try{
                setLoading(true);
                const LoadRole = await roleService.getAllRole();
                setRoleData(LoadRole);
            }catch(err){
                console.log(err);
                throw err;
            }finally{
                setLoading(false);
            }
        }
        LoadRole();
    },[]);

    const getRoleDetail = async(roleId)=>{
        try{
            setLoading(true);
            const roleDetail = await roleService.getRoleById(roleId);
            setRoleData(roleDetail);
        }catch(err){
            console.log(err);
            throw err;
        }finally{
            setLoading(false);
        }
    }

    const CreateRole = async(roleData)=>{
        try{
            setLoading(true);
            const roleCreate = await roleService.createRole(roleData);
            setRoleData(prev=>[...prev,roleCreate]);
            Swal.fire("Created!", "Role has been Created!", "success");
        }catch(err){
            Swal.fire("Error!", "Something went wrong while Creating.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }

    const updateRole = async(roleId,roleData)=>{
        try{
            setLoading(true);
            const roleUpdate = await roleService.updateRole(roleId,roleData);
            console.log(roleUpdate);
            setRoleData(prev=>prev.map(p=>p.id===roleId?roleUpdate:p));
            Swal.fire("Updated!", "Role has been Updated!", "success");
        }catch(err){
            Swal.fire("Error!", "Something went wrong while Updating.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }

    const deleteRole = async(roleId)=>{
        try{
            setLoading(true);
            await roleService.deleteRole(roleId);
            setRoleData(prev=>prev.filter(p=>p.id!==roleId));
            Swal.fire("Updated!", "Role has been Delete!", "success");
        }catch(err){
            Swal.fire("Error!", "Something went wrong while deleting.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }

    return {roleData,Loading,getRoleDetail,CreateRole,updateRole,deleteRole};
}
export default useRole;
