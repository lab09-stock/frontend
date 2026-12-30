import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from "axios";
import api from "./api";
import { clearSession, getToken, setSession } from "../lib/session";
import type { LoginResponse } from "./login";

type RetriableConfig = InternalAxiosRequestConfig & { retried?: boolean };

const bearer = (token?: string) => (token ? `Bearer ${token}` : undefined);

// O refresh token fica em cookie HttpOnly: o navegador o envia sozinho.
async function refreshAccessToken(rejected?: string) {
  // Outra requisição (ou aba) pode já ter renovado enquanto esta aguardava
  const current = bearer(getToken());
  if (current && current !== rejected) return;

  const response = await api.post<LoginResponse>("/auth/refresh");
  setSession({ token: response.data.accessToken });
}

// Uma renovação por vez, inclusive entre abas: a API encerra todas as sessões
// quando o mesmo refresh token é usado duas vezes.
let queue: Promise<unknown> = Promise.resolve();

async function refreshInTurn(rejected?: string): Promise<void> {
  const refresh = () => refreshAccessToken(rejected);
  // navigator.locks só existe em HTTPS e localhost
  if (navigator.locks) return navigator.locks.request("refresh-token", refresh);

  const turn = queue.then(refresh);
  queue = turn.catch(() => undefined);
  return turn;
}

/** Troca o token atual por um novo, com os dados do usuário atualizados. */
export const renewToken = () => refreshInTurn(bearer(getToken()));

// Várias requisições podem falhar juntas: só a primeira redireciona
let sessionEnded = false;

function endSession() {
  if (sessionEnded) return;
  sessionEnded = true;
  clearSession();
  window.location.assign("/login?expired=1");
}

/** Envia o token em toda requisição e o renova quando a API responde 401. */
export function withAuth(client: AxiosInstance): AxiosInstance {
  client.interceptors.request.use((config) => {
    const authorization = bearer(getToken());
    if (authorization) config.headers.Authorization = authorization;
    return config;
  });

  client.interceptors.response.use(undefined, async (error) => {
    const config = axios.isAxiosError(error)
      ? (error.config as RetriableConfig | undefined)
      : undefined;
    if (!config || config.retried || error.response?.status !== 401) throw error;

    try {
      await refreshInTurn(config.headers.Authorization?.toString());
    } catch (refreshError) {
      // Só encerra a sessão se a API recusou; falha de rede não desloga
      if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) {
        endSession();
        throw error;
      }
      throw refreshError;
    }

    config.retried = true;
    return client(config);
  });

  return client;
}
