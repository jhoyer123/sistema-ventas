import api from "../api/api";

export interface loginCredentials {
  email: string;
  password: string;
}

// login
export const login = async (credentials: loginCredentials) => {
  try {
    const response = await api.post("/login", credentials);
    return response.data;
  } catch (error: any) {
    throw error;
  }
};

//logout
export const logout = async () => {
  try {
    const response = await api.post("/logout");
    return response.data;
  } catch (error: any) {
    throw error;
  }
};

import type { User } from "@/context/AuthContext";

interface CheckAuthResponse {
  message: string;
  user: User;
}

//ckeck auth
export const checkAuth = async (): Promise<CheckAuthResponse> => {
  try {
    const response = await api.get("/me");
    return response.data;
  } catch (error: any) {
    throw error;
  }
};
