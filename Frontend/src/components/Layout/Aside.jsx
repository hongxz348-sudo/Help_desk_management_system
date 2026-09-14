import {
  FaTicketAlt,
  FaSignOutAlt,
  FaRegUser,
  FaUserFriends,
} from "react-icons/fa";
import { RxDashboard } from "react-icons/rx";
import { IoSettings } from "react-icons/io5";
import { Tag } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";


import { useContext } from "react";
import AuthContext from "../../context/AuthContext";

const Aside = () => {

  const navigate = useNavigate();
  const { user,hasPermission } = useContext(AuthContext);
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="w-64 h-screen shrink-0">
      <aside className="h-screen w-64 fixed  bg-gray-100 flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-3 h-10 border-b-2 border-gray-200 mb-2  px-2">
            <div className="h-6 w-6 bg-gray-900 rounded-md flex items-center justify-center text-white text-xs font-bold">
              ⌘
            </div>
            <span className="font-semibold text-sm tracking-tight">
              IT Help Desk MS
            </span>
          </div>

          <nav className="space-y-1">
            {hasPermission("view_overview") && (
              <NavLink
                to="overview"
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`
                }
              >
                <RxDashboard />
                Overview
              </NavLink>
            )}
            {hasPermission("view_ticket") &&(
                <NavLink
                  to="ticket"
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? "bg-gray-900 text-white"
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                    }`
                  }
                >
                  <FaTicketAlt />
                  Ticket
                </NavLink>
            )}
            {hasPermission("view_category")&&(
              <NavLink
                to="category"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`
                }
              >
                <Tag />
                Categories
              </NavLink>
            )}

            {hasPermission("view_user")&& (
              <NavLink
                to="user"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`
                }
              >
                <FaRegUser />
                User
              </NavLink>
            )}

            {hasPermission("view_role") && (
              <NavLink
                to="role"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`
                }
              >
                <FaUserFriends />
                Role
              </NavLink>
            )}

            {hasPermission("view_setting")  && (
              <NavLink
                to="setting"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`
                }
              >
                <IoSettings />
                Setting
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t-2 border-gray-100">
          <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
            {user?.name ? (
                <span className="font-bold text-lg text-gray-600 uppercase">
                    {user.name.slice(0, 1)}
                  </span>
                ) : (
                  <div className="h-full w-full rounded-full bg-gray-300 animate-pulse" />
                )}
            </div>

          <div className="flex-1 min-w-0">
            {user?.name ? (
              <p className="text-xs font-semibold text-gray-900 truncate uppercase tracking-wider">
                {user.name}
              </p>
              ) : (
                <div className="h-3 w-24 bg-gray-300 rounded animate-pulse mb-2"></div>
              )}
              {user?.email ? (
                <p className="text-[11px] text-gray-400 truncate mt-0.5">
                  {user.email}
                </p>
              ) : (
                <div className="h-2 w-32 bg-gray-200 rounded animate-pulse"></div>
              )}
          </div>

          <button
            onClick={handleLogout}
            title="Logout"
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-150 cursor-pointer"
          >
            <FaSignOutAlt className="text-lg" />
          </button>
        </div>
      </aside>
    </div>
  );
};

export default Aside;
