import api from "./api";
import { getToken } from "../lib/session";

export interface User {
  name: string;
  email: string;
  role: string;
}


export async function getMe() {
  const response = await api.get<User>("/auth/me", {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

  return response.data;
}
