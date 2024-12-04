import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ canActive, redirectPath = "/login" }) => {
  if (!canActive) {
    return <Navigate to={redirectPath} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
