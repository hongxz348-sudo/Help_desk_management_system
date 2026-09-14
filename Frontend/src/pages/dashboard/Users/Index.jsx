import { Link, useNavigate } from "react-router-dom";
import useUser from "../../../hook/useUser";
import LoadingAnimation from "../../../Components/Ui/LoadingAnimation";
import TrComponent from "./TrComponent";
import Pagination from "../../../Components/Ui/Pagination";
import ToastDelete from "../../../utils/ToastDelete";
import { useContext } from "react";
import AuthContext from "../../../context/AuthContext";
const Index = () => {
  const {hasPermission} = useContext(AuthContext);
  const {userData,loading,CurrentPage,setCurrentPage,PerPage,setPerPage,deleteUser} = useUser();
  const navigate = useNavigate();

  const users = userData?.data;

  const handlePerPageChange = (e) => {
    setPerPage(e.target.value);
    setCurrentPage(1);
  };

  const DeleteHandler = async (DeleteUserId)=>{
    const IsDelete = await ToastDelete();
    if(!IsDelete) return;
    await deleteUser(DeleteUserId);
  };

  const UpdateHandler = (UpdateUserId)=>{
      navigate(`/dashboard/user/update/${UpdateUserId}`);
  }
  return (
    <div className="space-y-6 p-6 min-h-screen bg-gray-50/50">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-gray-900">
            List All Users
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage, prioritize, and assign customer requests.
          </p>
        </div>
        {hasPermission("create_user")&&(
          <Link to="/dashboard/user/create">
            <button className="inline-flex items-center justify-center bg-gray-900 hover:bg-gray-800 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors shadow-sm cursor-pointer">
              <svg
                className="w-3.5 h-3.5 mr-1.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              Create User
            </button>
          </Link>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-500">
                <th className="py-3 px-6 text-xs font-semibold uppercase tracking-wider w-30">
                  User ID
                </th>
                <th className="py-3  text-xs font-semibold uppercase tracking-wider">
                  Username
                </th>
                <th className="py-3 px-6 text-xs font-semibold uppercase tracking-wider">
                  Email
                </th>
                <th className="py-3 px-8 text-xs font-semibold uppercase tracking-wider w-32">
                  Role
                </th>
                {(hasPermission("update_user")||hasPermission("delete_user"))&&(
                  <th className=" py-3 px-6 text-center text-xs font-semibold uppercase tracking-wider w-50">
                    Action
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 text-sm text-gray-600">
                {users&&users.length>0?(
                    users.map((user,index)=>(
                      <TrComponent
                        key={user.id}
                        userInfor={user}
                        index={index}
                        DeleteEvent={DeleteHandler}
                        UpdateEvnet={UpdateHandler}
                        hasPermission={hasPermission}
                      />
                    ))
                ):(
                    <tr>
                        <td colSpan="5" className="py-8 text-center text-gray-400">
                            No users found.
                        </td>
                    </tr>
                )}
            </tbody>
          </table>
        </div>
      </div>

      {loading&&(
        <LoadingAnimation />
      )}

        <Pagination
            CurrentPage={CurrentPage}
            PerPage={PerPage}
            setCurrentPage={setCurrentPage}
            ApiData={userData}
            PerPageChangeHandler={handlePerPageChange}
        />

    </div>
  );
};

export default Index;