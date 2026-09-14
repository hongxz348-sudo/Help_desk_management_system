import { useEffect, useState } from "react";
import SliderButton from "../../../Components/Ui/SliderButton";
import {useParams} from "react-router-dom";
import roleService from "../../../services/roleService";
import PageData from "./PageData";
import usePermssion from "../../../hook/usePermission";
import LoadingAnimation from "../../../Components/Ui/LoadingAnimation";
const RoleDetails = () => {
    const {RoleId} =useParams();
    const {permission,setPermission,loading,updatePermissio} =usePermssion();

    const [roleData,setRoleData] = useState(null);
    useEffect(()=>{
        async function LoadRole(){
            try{
                const res = await roleService.getRoleById(RoleId);
                setRoleData(res);
            }catch(err){
                console.log(err);
                throw err
            }
        }

        LoadRole();
    },[RoleId,permission]);

    const HandlePermissionChange = (permissionName, isChecked) => {
        setPermission((prev) => {
            if (isChecked) {
                return [...prev, permissionName];
            } else {
                return prev.filter((p) => p !== permissionName);
            }
        }
    )}

    const submitHandler = async () => {
        await updatePermissio(RoleId,{permissions:permission});
    };


    return (
        <div className="h-screen border border-gray-300 bg-zinc-100 p-3 flex flex-col">
            <div className="bg-white flex justify-between items-center w-full mb-3 rounded-2xl p-6 shadow-sm border border-zinc-200/60 shrink-0">
                <div>
                    <h1 className="text-xl font-bold text-zinc-900 tracking-tight">Role Detail</h1>
                    <p className="text-sm text-zinc-500 mt-0.5">This page is used for assigning permissions to the role.</p>
                </div>
                <div className="flex gap-3 items-center">
                    <span className="text-sm font-medium text-zinc-600">Current Role:</span>
                    <h3 className="bg-blue-600 text-white text-sm px-4 py-1.5 font-semibold rounded-full shadow-sm shadow-blue-600/20">
                        {roleData?.RoleName ?roleData.RoleName:"Loading..."}
                    </h3>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-zinc-200/60 overflow-hidden">
                <table className="border-collapse w-full text-left">
                    <thead>
                        <tr className="bg-zinc-50 border-b border-zinc-300">
                            <th className="py-3 px-6 text-zinc-700 font-semibold text-sm rounded-l-xl">Page</th>
                            <th className="py-3 px-6 text-zinc-700 font-semibold text-sm text-center">View Page</th>
                            <th className="py-3 px-6 text-zinc-700 font-semibold text-sm text-center">View Detail</th>
                            <th className="py-3 px-6 text-zinc-700 font-semibold text-sm text-center">Create</th>
                            <th className="py-3 px-6 text-zinc-700 font-semibold text-sm text-center">Update</th>
                            <th className="py-3 px-6 text-zinc-700 font-semibold text-sm text-center rounded-r-xl">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {PageData.map((data,index)=>(
                            <tr key={index} className="border-b border-zinc-200 hover:bg-zinc-50/50 transition-colors">
                                <td className="py-4 px-6 text-zinc-900 font-medium text-sm">{data.page_name}</td>
                                <td className="py-4 px-6 text-center">
                                    <SliderButton
                                        name={data.button_page}
                                        permission={{ include:permission.includes(data.button_page) }}
                                        HandlePermissionChange={HandlePermissionChange} />
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <SliderButton
                                        name={data.button_detail}
                                        disabled={data.button_detail?false:true}
                                        permission={{ include:permission.includes(data.button_detail) }}
                                        HandlePermissionChange={HandlePermissionChange}/>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <SliderButton
                                        name={data.button_create}
                                        disabled={data.button_create?false:true}
                                        permission={{ include:permission.includes(data.button_create) }}
                                        HandlePermissionChange={HandlePermissionChange}/>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <SliderButton
                                        name={data.button_update}
                                        disabled={data.button_update?false:true}
                                        permission={{include:permission.includes(data.button_update) }}
                                        HandlePermissionChange={HandlePermissionChange}/>
                                </td>
                                <td className="py-4 px-6 text-center">
                                    <SliderButton
                                        name={data.button_delete}
                                        disabled={data.button_delete?false:true}
                                        permission={{ include:permission.includes(data.button_delete) }}
                                        HandlePermissionChange={HandlePermissionChange}/>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="w-full flex justify-end">
                <button
                    onClick={submitHandler}
                    className="bg-blue-600 text-white px-4 py-2 rounded-full shadow cursor-pointer font-semibold mt-2 hover:bg-blue-700" >
                    {loading?"Sumitting...":" Submit permission"}
                </button>
            </div>
            <div>
                {loading&&(<LoadingAnimation />)}
            </div>
        </div>
    )
}

export default RoleDetails;