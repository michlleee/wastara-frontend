import { Navigate } from "react-router-dom";
import LoadingScreen from "../components/LoadingScreen";

function ProtectedRoute({ allowedRoles, userRole, loadingUser, children }) {
  if (loadingUser) {
    return <LoadingScreen loading={true} />;
  }
  if (!userRole || !allowedRoles.includes(userRole)) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;
