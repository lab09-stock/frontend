  import { http } from "./client";
import { setSession, clearSession } from "../lib/session";

export type User = {
  name: string;
  role: string;
  avatarUrl?: string;
};

export async function login(email: string, password: string) {
  const { token } = await http<{ token: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  setSession(token);
}

export function logout() {
  clearSession();
  window.location.href = "/login";
}

export const me = () => http("/auth/me");