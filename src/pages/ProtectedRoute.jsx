import { Navigate } from "react-router-dom";

function ProtectedRoute({ allowedRoles, userRole, loadingUser, children }) {
  if (loadingUser) {
    return null;
  }
  if (!userRole || !allowedRoles.includes(userRole)) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;
