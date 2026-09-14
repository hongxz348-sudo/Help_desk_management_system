import api from "./api";

const roleService = {
    getAllRole:async()=>{
        const getRole = await api.get("/role");
        return getRole.data;
    },
    getRoleById:async(roleId)=>{
        const getRoleDetail =  await api.get(`/role/detail/${roleId}`);
        return getRoleDetail.data;
    },
    createRole:async(roleData)=>{
        const createRole = await api.post("/role/create",roleData);
        return createRole.data.data;
    },
    updateRole:async(roleId,roleData)=>{
        const updateRole = await api.put(`/role/update/${roleId}`,roleData);
        return updateRole.data.data;
    },
    deleteRole:async(roleId)=>{
        const deleteRole = await api.delete(`/role/delete/${roleId}`);
        return deleteRole.data.data;
    }
}
export default roleService;