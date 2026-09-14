const TrComponent = ({userInfor,index,DeleteEvent,UpdateEvnet,hasPermission}) => {
  return (
    <tr className="transition-colors hover:bg-gray-50/80">
        <td className="px-6 py-3.5 font-medium text-gray-900">{index+1}</td>
        <td className="w-45 py-3.5">{userInfor.name}</td>
        <td className=" py-3.5 text-gray-500">{userInfor.email}</td>
        <td className="px-6 py-3.5">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${userInfor.role.RoleName==="admin"?"bg-blue-50 text-blue-700":"bg-green-50 text-green-700"}  border border-blue-100`}>
            {userInfor.role.RoleName}
            </span>
        </td>
        <td className=" px-6 py-3.5 text-center space-x-4">
          {hasPermission("update_user")&&(
            <button
              onClick={()=>UpdateEvnet(userInfor.id)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium cursor-pointer transition">
              Update
            </button>
          )}
          {hasPermission("delete_user")&&(
            <button
              onClick={()=>DeleteEvent(userInfor.id)}
              className="text-sm text-red-600 hover:text-red-700 font-medium cursor-pointer transition">
              Delete
            </button>
          )}
        </td>
    </tr>
  );
};

export default TrComponent;
