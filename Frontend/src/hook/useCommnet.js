import { useEffect, useState } from "react";
import CommentService from "../services/commentService";
import { useParams } from "react-router-dom";
import { getName } from "../utils/Auth";
const useComment = ()=>{
    const {id:TicketId} = useParams()
    const [CommentData,setCommentData]=useState([]);


    useEffect(()=>{
       async function LoadComments(){
           try{
            const Comments = await CommentService.getComment(TicketId);
            setCommentData(Comments);
           }catch(err){
            console.log(err);
            throw err;
           }
       }
      LoadComments();
    },[TicketId]);


   const CreateComment = async(createData)=>{
        try{
            const create = await CommentService.createComments(createData);
            const completedComment = {
                ...create,
                user:{
                    name:getName()
                }
            }
            setCommentData(prev=>[completedComment,...prev]);

        }catch(err){
            console.log(err);
            throw err;
        }
   }
   const updateComment = async(commentId,commentData)=>{
        try{
            const update = await CommentService.updateComment(commentId,commentData);
            const completedComment = {
                ...update,
                user:{
                    name:getName()
                }
            }
            setCommentData(prev=>prev.map(c=>(c.id===commentId?completedComment:c)));
            console.log(update);
        }catch(err){
            console.log(err);
            throw err;
        }
   }
   const deleteComment = async(commentId)=>{
        try{
            await CommentService.deleteComment(commentId);
            setCommentData(prev=>prev.filter(c=>c.id!==commentId));
        }catch(err){
            console.log(err);
            throw err;
        }
   }
   return {CommentData,CreateComment,updateComment,deleteComment}
};

export default useComment;
