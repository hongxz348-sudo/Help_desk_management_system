import { useEffect, useState } from "react";
import { categoryService } from "../services/categoryService";
import Swal from "sweetalert2";
export function useCategories(){
    const [categories,setCategories]=useState([]);
    const [loading,setLoading]=useState(false);

    useEffect(()=>{
        async function loadCategories(){
            try{
                setLoading(true);
                const data = await categoryService.getAllCategory();
                setCategories(data);
            }catch(err){
                console.log(err);
            }finally{
                setLoading(false);
            }
        }
        loadCategories();
    },[]);

    const createCategory = async (createData)=>{
        try{
            setLoading(true);
            const create =  await categoryService.createCategory(createData);

            const newCategory = create.data ? create.data : create;
            setCategories(prev => [newCategory, ...prev]);
            Swal.fire("Create!", "Category has been Created!", "success");
        }catch(err){
            Swal.fire("Error!", "Something went wrong while Creating.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }

    const updateCategory = async (id,updateData)=>{
        try{
            setLoading(true);
            const update= await categoryService.updateCategory(id,updateData);
            setCategories(prev => prev.map(c => c.id == id ? update.data : c))
            Swal.fire("Update!", "Category has been Updated!", "success");
        }catch(err){
            console.log(err);
            Swal.fire("Error!", "Something went wrong while Update.", "error");
            throw err;
        }finally{
            setLoading(false);
        }
    }

    const deleteCategory = async (id) =>{
        try{
            setLoading(true);
            await categoryService.deleteCategory(id);
            setCategories(prev=>prev.filter(c=>c.id!==id));
            Swal.fire("Delete!", "Category has been Delete!", "success");
        }catch(err){
            console.log(err);
            Swal.fire("Error!", "Something went wrong while Update.", "error");
        }finally{
            setLoading(false);
        }
    }
    return {categories,loading,createCategory,updateCategory,deleteCategory};
};