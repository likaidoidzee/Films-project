import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const token = localStorage.getItem("chemitoken");

  const isAuthenticated = true;

  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" replace />;
}