import api from "./api";

const CommentService = {
    getComment:async (CommentId)=>{
        const res = await api.get(`/comments/${CommentId}`);
        return res.data.Comment;
    },
    createComments:async( createData )=>{
        const res = await api.post("/comments/create",createData);
        return res.data.Comment;
    },
    updateComment:async (CommentId,CommentData)=>{
        const res = await api.put(`/comments/update/${CommentId}`,CommentData);
        return res.data.Comment;
    },
    deleteComment:async (CommentId)=>{
        const res = await api.delete(`/comments/delete/${CommentId}`);
        return res.data.Comment;
    },
};
export default CommentService;