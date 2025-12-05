import { useQuery } from "@tanstack/react-query";
import { checkAuth } from "../../services/authService";

export const useAuth = () => {
  return useQuery({
    queryKey: ["auth"],
    queryFn: checkAuth,
    retry: false,
  });
};
