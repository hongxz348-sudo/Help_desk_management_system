import {  useEffect, useState } from "react";
import userService from "../services/userService";
import Swal from "sweetalert2";

export default function useUser(){
    const [userData,setUserData] = useState([]);
    const [loading,setLoading] = useState(false);
    const [CurrentPage,SetCurrentPage] = useState(1);
    const [PerPage,setPerPage ] = useState(5);

    //Fetching all the user for display in the UI
    useEffect(()=>{
        async function loadUsers(){
            try{
                setLoading(true);
                const usersRes = await userService.getAllUsers(CurrentPage,PerPage);
                setUserData(usersRes);
            }catch(err){
                Swal.fire("Error!", "Something went wrong while fetching data.", "error");
                throw err;
            }finally{
                setLoading(false);
            }
        }
        loadUsers();
    },[CurrentPage,PerPage]);

    //Fetching user By Id
    const LoadUserById = async(userId)=>{
        try{
            setLoading(true);
            const userById = await userService.getUserById(userId);
            setUserData(userById);
        }catch(err){
            Swal.fire("Error!", "Something went wrong while fetching data.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }


    //Craete user
    const createUser =async(userData)=>{
        try{
            setLoading(true);
            const userCreateRes = await userService.createUser(userData);
            setUserData(prevUsers=>[...prevUsers,userCreateRes]);
            Swal.fire("Created!", "User has been Created!", "success");
        }catch(err){
            Swal.fire("Error!", "Something went wrong while Creating.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }

    //Update user
    const updateUser = async(userId,userData)=>{
        try{
            setLoading(true);
            const userUpadate = await userService.updateUser(userId,userData);
            setUserData(prevUsers=>prevUsers.map(u=>u.id===userUpadate?updateUser:u));
            Swal.fire("Updated!", "User has been Created!", "success")
        }catch(err){
            Swal.fire("Error!", "Something went wrong while Updating.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }

    //Delete user
    const deleteUser = async(userId)=>{
         try{
            setLoading(true);
            await userService.deteleUser(userId);
            setUserData(prevUsers=>prevUsers.filter(u=>u.id!==userId));
            Swal.fire("Deleted!", "User has been Deleted!", "success")
        }catch(err){
            Swal.fire("Error!", "Something went wrong while Deletin.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }
    return {userData,loading,PerPage,CurrentPage,setPerPage,SetCurrentPage,LoadUserById,createUser,updateUser,deleteUser};
};
