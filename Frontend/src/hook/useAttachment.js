import { useState } from "react"
import attachmentService from "../services/attachmentService";
import Swal from "sweetalert2";

const useAttachment = ()=>{
    const [attachement_data,setAttachment_data] = useState([]);
    const [deleteAlert,setDeleteAlert ] = useState(false);

    const deleteAttachment = async (file_id)=>{
        try{
            setDeleteAlert(true);
            const deleteRes = await attachmentService.delete(file_id);
            if(deleteRes.success){
                Swal.fire("Deleted!", deleteRes.message , "success");
                setAttachment_data(deleteRes.attachment);
            }
        }catch(error){
            Swal.fire("ERROR!!!", "Oops! We couldn't delete this File and try again." , "error");
            throw new error;
        }finally{
            setDeleteAlert(false);
        }
    }

    return {attachement_data,deleteAlert,deleteAttachment}
}
export default useAttachment;