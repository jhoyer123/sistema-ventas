import { Navigate } from "react-router-dom";
import { useCheckAuth } from "../hooks/auth/useCheckAuth";
import type { JSX } from "react";

export default function PrivateRoute({ children }: { children: JSX.Element }) {
  const { data, isLoading } = useCheckAuth();
  if (isLoading) return <p>Cargando sesión...</p>;

  if (!data?.user) return <Navigate to="/" replace />;

  return children;
}
