import { Navigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import LoadingAnimation from "../Ui/LoadingAnimation";

const ProtectedRoute = ({ children, permission }) => {
  const { hasPermission,loading } = useContext(AuthContext);

  if(loading) return <LoadingAnimation />;

  if (!hasPermission(permission)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;