import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const isAuthenticated =
    sessionStorage.getItem("elegant-home-admin") === "true";

  return isAuthenticated ? children : <Navigate to="/admin" replace />;
}