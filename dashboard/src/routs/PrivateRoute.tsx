import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/auth/useCheckAuth";
import type { JSX } from "react";

export default function PrivateRoute({ children }: { children: JSX.Element }) {
  const { data, isLoading, isError } = useAuth();

  if (isLoading) return <p>Cargando sesión...</p>;

  if (isError || !data?.user) {
    return <Navigate to="/" />;
  }

  return children;
}
