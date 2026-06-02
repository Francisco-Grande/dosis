import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/index.js";

const PrivateRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="spinner">Cargando...</div>;
  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default PrivateRoute;
