import axios from "axios";
import api from "./api";
import { withAuth } from "./authClient";

export interface User {
  name: string;
  email: string;
  role: string;
}

export const roleLabels: Record<string, string> = {
  MANAGER: "Gerente",
  OPERATOR: "Operador",
};

// API de autenticação com o token do usuário logado
export const sessionApi = withAuth(
  axios.create({ baseURL: api.defaults.baseURL, timeout: api.defaults.timeout }),
);

export async function getMe() {
  const response = await sessionApi.get<User>("/auth/me");

  return response.data;
}
