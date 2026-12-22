import {
  getToken,
  getRefreshToken,
  setSession,
  clearSession,
  type AuthTokens,
} from "../lib/session";
import { AUTH_ENDPOINTS } from "./endpoints";

// Sem URL configurada, usa o backend falso em app/api (src/mocks/auth.ts).
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

// Rotas que nunca disparam renovação (evita loop e falso refresh no login).
const NO_REFRESH_PATHS: string[] = [
  AUTH_ENDPOINTS.login,
  AUTH_ENDPOINTS.refresh,
  AUTH_ENDPOINTS.logout,
];

// Renovação em andamento, compartilhada por todas as requisições que recebem 401.
let refreshPromise: Promise<string> | null = null;

const request = (path: string, init: RequestInit, token?: string) =>
  fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...init.headers,
    },
  });

async function requestNewAccessToken(): Promise<string> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error("Sessão expirada");

  const res = await request(AUTH_ENDPOINTS.refresh, {
    method: "POST",
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) throw new Error("Sessão expirada");

  const data: Partial<AuthTokens> = await res.json();
  if (!data.token) throw new Error("Sessão expirada");

  // Sem rotação no backend, mantém o refresh token atual.
  setSession({ token: data.token, refreshToken: data.refreshToken ?? refreshToken });
  return data.token;
}

export function refreshAccessToken(): Promise<string> {
  refreshPromise ??= requestNewAccessToken().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
}

function expireSession(): never {
  clearSession();
  window.location.href = "/login?expired=1";
  throw new Error("Sessão expirada");
}

export async function http<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const token = getToken();
  let res = await request(path, init, token);

  const canRefresh =
    res.status === 401 &&
    !NO_REFRESH_PATHS.includes(path) &&
    Boolean(token || getRefreshToken());

  if (canRefresh) {
    let newToken: string;
    try {
      // Outra requisição pode já ter renovado o token enquanto esta aguardava.
      const currentToken = getToken();
      newToken =
        currentToken && currentToken !== token
          ? currentToken
          : await refreshAccessToken();
    } catch {
      return expireSession();
    }

    res = await request(path, init, newToken);
    if (res.status === 401) return expireSession();
  }

  if (!res.ok) throw new Error("Erro na requisição");
  return res.status === 204 ? (undefined as T) : res.json();
}
