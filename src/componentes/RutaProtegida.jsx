import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function RutaProtegida({ children, rolesPermitidos = ["ADMIN", "VENDEDOR"] }) {
  const { usuario, estaAutenticado } = useAuth();

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to="/" replace />;
  }

  return children;
}