import { useEffect, useState } from "react";
import { Link,useNavigate, useParams } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import useRole from "../../../hook/useRole";
import useUser from "../../../hook/useUser";
import userService from "../../../services/userService";

const CreateUser = () => {
  const { roleData } = useRole();
  const {updateUser,loading} = useUser();
  const navigate = useNavigate();
  const {id} = useParams();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role_id: ""
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //Using this for Fullfilled the Input
  useEffect(()=>{
    async function LodeUser(){
      try{
        const res = await userService.getUserById(id);
        if(res){
          setFormData({
            name:res.name,
            email:res.email,
            password:"",
            role_id:res.role_id
          });
        }
      }catch(err){
        console.log(err);
        throw err;
      }
   }
    LodeUser();
  },[id]);


  const UpdateUserHandler =  async(e) => {
    e.preventDefault();

    const updateData = {
      name: formData.name,
      email: formData.email,
      role_id: formData.role_id,
    };

    if (formData.password && formData.password.trim() !== '') {
      updateData.password = formData.password;
    }

    await updateUser(id,formData);
    navigate("/dashboard/user");
  };

  return (
    <div className="max-w-3xl space-y-2 p-4">
      <div>
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          <Link
            to="/dashboard/user"
            className="hover:text-gray-900 transition-colors"
          >
            Users
          </Link>
          <span>/</span>
          <span className="text-gray-900">Update User</span>
        </nav>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900">
          Updat User
        </h1>
      </div>

      <form
        onSubmit={UpdateUserHandler}
        className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
      >
        <div className="grid grid-cols-2 gap-6 p-6">
          <div>
            <label className="block text-xs font-medium text-gray-600 tracking-wide mb-2">
              Username
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 tracking-wide mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 tracking mb-2">
              Password
            </label>
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                name="password"

                value={formData.password}
                autoComplete="new-password"
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full px-4 pr-12 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer transition-colors z-10"
              >
                {showPassword ? (
                  <FaEyeSlash className="text-base" />
                ) : (
                  <FaEye className="text-base" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 tracking-wide mb-2">
              Role
            </label>
            <select
              value={formData.role_id}
              name="role_id"
              onChange={handleChange}
              className="w-full px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
            >
              <option value="" disabled>
                Select Your Role
              </option>
              {roleData &&roleData?.length > 0 &&
                roleData.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.RoleName}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-end gap-3">
          <Link
            to="/dashboard/user"
            className="px-4 py-2 text-xs font-medium text-gray-500 hover:text-gray-900 rounded-lg transition-colors duration-150"
          >
            Discard Changes
          </Link>
          <button
            type="submit"
            className="px-4 cursor-pointer py-2 bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs rounded-lg transition-colors duration-150 shadow-sm"
          >
            {loading?"Updating...":"Update User"}

          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateUser;