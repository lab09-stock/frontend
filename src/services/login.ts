import api from "./api";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds?: number;
}

// Os erros são tratados por quem chama, com getApiError
export async function ExecuteLogin(data: LoginCredentials) {
  const response = await api.post<LoginResponse>("/auth/login", data);

  return response.data;
}
