import { useContext, useState } from "react";
import ToastDelete from "../../../utils/ToastDelete";
import useRole from "../../../hook/useRole";
import LoadingAnimation from "../../../Components/Ui/LoadingAnimation";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../../context/AuthContext";
const IndexRole = () => {
  const { hasPermission } = useContext(AuthContext);
  const [RoleName, setRoleName] = useState("");
  const [isInput, setIsInput] = useState(false);
  const [isUpdate, setIsUpdate] = useState(!hasPermission("create_role"));
  const [updateId, setUpdateId] = useState(null);
  const{roleData,Loading,CreateRole,updateRole,deleteRole}=useRole();
  const navigate = useNavigate();
  //Create Section
  const createHandler = async () => {
    if (!RoleName.trim()) {
      return setIsInput(true);
    }
    setIsInput(false);
    await CreateRole({RoleName});
    setRoleName("");
  };

  //Update Section
  const SelectInputHandler = (id) => {
    setIsUpdate(true);
    const RoleId = roleData.find((role) => role.id === id);
    setRoleName(RoleId.RoleName);
    setUpdateId(id);
  };
  const updateHandler = async () => {
    if (!RoleName.trim()) {
      return setIsInput(true);
    }
    setIsInput(false);
    await updateRole(updateId,{RoleName});
    setRoleName("");
  };
  const cancelUpdateHandler = () => {
    setIsUpdate(false);
    setRoleName("");
  };

  //Delete Secition
  const ComfirmDeleteHandler = async (id) => {
    const isDelete = await ToastDelete();
    if(!isDelete) return;
    await deleteRole(id);
  };

  //Route to role Detail
  const RoleDetailHandler =(RoleId)=>{
    navigate(`/dashboard/role/detail/${RoleId}`);
  }
  return (
    <div className="flex-1 overflow-y-auto p-8 bg-gray-50 min-h-screen">
      <div className="mb-4 bg-gray-200 py-8 px-4 rounded-lg">
        <h1 className="text-2xl font-bold text-gray-900">Roles</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage and organize your support ticket roles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm h-fit">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            {!isUpdate ? "Create New Roles" : "Update Roles"}
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Role Name
              </label>
              <input
                type="text"
                value={RoleName}
                placeholder="e.g. Admin"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gray-400 focus:bg-white transition-all"
                onChange={(e) => setRoleName(e.target.value)}
              />
              {isInput && (
                <div className="flex items-center gap-1.5 animate-fade-in">
                  <small className="text-sm font-medium text-red-600 dark:text-red-400">
                    The field is required
                  </small>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={!isUpdate ? createHandler : updateHandler}
                className="w-full cursor-pointer py-3 bg-gray-900 hover:bg-black text-white font-medium text-sm rounded-xl transition-all shadow-sm"
              >
                {!isUpdate ? "Save Role" : "Update Role"}
              </button>

              {(isUpdate && hasPermission("create_role")) && (
                <button
                  onClick={cancelUpdateHandler}
                  className="w-full cursor-pointer py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-xs rounded-xl transition-all"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 max-h-96 shadow-sm overflow-y-auto">
          <div className="px-6 py-5 border-b border-gray-100 sticky top-0 bg-white z-10 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800">
              Role List{" "}
              <span className="text-sm text-gray-500 font-normal">
                ({roleData ? roleData.length : 0})
              </span>
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide w-16">
                    No
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Role name
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Created At
                  </th>
                  {(hasPermission("update_role")||hasPermission("delete_role"))&&(
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wide text-center w-40">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {roleData && roleData?.length > 0 ?
                    roleData.map((role, index) => (
                      <tr
                        className="hover:bg-gray-50/80 transition-colors"
                        key={role?.id}
                      >
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {index + 1}
                        </td>
                        <td
                          onClick={hasPermission("detail_role") ?()=>RoleDetailHandler(role.id):undefined}
                          className={`px-6 py-4 ${hasPermission("detail_role")?"hover:underline cursor-pointer":"cursor-default"}  text-sm font-medium text-gray-900`}>
                          {role?.RoleName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {role?.created_at
                            ? new Date(role?.created_at).toLocaleDateString()
                            : "N/A"}
                        </td>
                      {(hasPermission("update_role")&&hasPermission("delete_role"))&&(
                        <td className="px-6 py-4 text-center space-x-4">
                          {hasPermission("update_role")&&(
                            <button
                              className="text-xs cursor-pointer text-blue-600 hover:underline font-medium"
                              onClick={() => SelectInputHandler(role.id)}
                            >
                              Update
                            </button>
                          )}
                          {hasPermission("delete_role")&&(
                            <button
                              className="text-xs cursor-pointer text-red-600 hover:underline font-medium"
                              onClick={() => ComfirmDeleteHandler(role.id)}
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      )}
                      </tr>
                    ))
                  : !Loading && (
                      <tr>
                        <td
                          colSpan="4"
                          className="text-center py-8 text-sm text-gray-400"
                        >
                          No Role found.
                        </td>
                      </tr>
                    )}
              </tbody>
            </table>
          </div>
          {Loading && <LoadingAnimation />}
        </div>
      </div>
    </div>
  );
};
export default IndexRole;
