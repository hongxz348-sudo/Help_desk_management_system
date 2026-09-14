import api from "./api";

const rolePermissionService = {
    getPermssionById:async(roleId)=>{
        const res = await api.get(`/RolePermission/detail/${roleId}`);
        return res.data;
    },
    updatePermissio:async(roleId,permissionData)=>{
        const res = await api.put(`/RolePermission/update/${roleId}`,permissionData);
        return res.data;
    }
};
export default rolePermissionService;