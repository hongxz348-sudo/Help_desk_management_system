import api from "./api";
const attachmentService = {
    delete:async(file_id)=>{
        const res = await api.delete(`/Attachement/delete/${file_id}`);
        return res.data;
    }
}
export default attachmentService;