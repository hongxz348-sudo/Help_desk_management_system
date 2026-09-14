import { Outlet, useNavigate } from "react-router-dom";
import Aside from "../Components/Layout/Aside";
import { useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const Token = localStorage.getItem("token");

  useEffect(() => {
    if (!Token) {
      navigate("/Unauthorized");
    }
  }, [Token, navigate]);

  const { hasPermission } = useContext(AuthContext);
  
  useEffect(() => {
      if (hasPermission("view_overview")) {
        navigate("/dashboard/overview", { replace: true });
      } else if (hasPermission("view_ticket")) {
        navigate("/dashboard/ticket", { replace: true });
      } else if (hasPermission("view_category")) {
        navigate("/dashboard/category", { replace: true });
      }else if (hasPermission("view_user")) {
        navigate("/dashboard/user", { replace: true });
      } else if (hasPermission("view_role")) {
        navigate("/dashboard/role", { replace: true });
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
  return (
    <div className="flex min-h-screen bg-gray-300 text-gray-800 ">
      <Aside />
      <div className="flex-1 flex flex-col overflow-y-scroll">
        <Outlet />
      </div>
    </div>
  );
}
