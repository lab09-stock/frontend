import { http } from "./client";
import { AUTH_ENDPOINTS } from "./endpoints";
import {
  setSession,
  clearSession,
  getRefreshToken,
  type AuthTokens,
} from "../lib/session";

export async function login(email: string, password: string) {
  const tokens = await http<AuthTokens>(AUTH_ENDPOINTS.login, {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  setSession(tokens);
}

export async function logout() {
  const refreshToken = getRefreshToken();
  try {
    if (refreshToken) {
      await http<void>(AUTH_ENDPOINTS.logout, {
        method: "POST",
        body: JSON.stringify({ refreshToken }),
      });
    }
  } catch {
    // A sessão local é encerrada mesmo se a API falhar.
  } finally {
    clearSession();
    window.location.href = "/login";
  }
}

export type User = { name: string; role: string; avatarUrl?: string };

export const me = () => http<User>(AUTH_ENDPOINTS.me);
