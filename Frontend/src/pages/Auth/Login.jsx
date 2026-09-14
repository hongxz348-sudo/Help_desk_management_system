import {   useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getToken } from "../../utils/Auth";
import useAuth from "../../hook/useAuth";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const Token = getToken();

  const navigate = useNavigate();

  const {login,isLogged,completed} = useAuth();
  const SummitHandler =async (e) => {
    e.preventDefault();

    await login({email,password});
    if(isLogged){
      return navigate("/dashboard");
    }
  };


  useEffect(()=>{
    if(Token){
      return navigate("/dashboard");
    }
  },[Token,navigate]);

  return (
    <div className="h-screen bg-gray-300 flex items-center justify-center p-4">
      <div className="w-80 max-w-md bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div className="mb-8 text-center ">
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
            IT Help Desk
          </h2>
          <p className="text-sm text-gray-500 mt-1">Welcome back</p>
        </div>

        <form className="space-y-6" onSubmit={SummitHandler}>
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-gray-600 uppercase tracking-wide mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="password"
                className="block text-xs font-medium text-gray-600 uppercase tracking-wide"
              >
                Password
              </label>
            </div>

            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-400 focus:bg-white transition-all duration-200"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
              >
                {showPassword ? (
                  <FaEyeSlash className="text-base" />
                ) : (
                  <FaEye className="text-base" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={completed}
            className="w-full disabled:cursor-not-allowed cursor-pointer py-3 bg-gray-900 hover:bg-gray-800 text-white font-medium text-sm rounded-lg transition-colors duration-200 mt-2 shadow-sm"
          >
            {completed?"Logging...":"Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
