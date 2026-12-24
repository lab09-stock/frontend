import api from "./api";

export interface RegisterCredentials {
  name: string;
  email: string;
  cpf: string;
  phone: string;
  password: string;
}

export interface RegisterResponse {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  role: "MANAGER" | "OPERATOR";
}


export async function ExecuteRegister(data: RegisterCredentials) {
  const response = await api.post<RegisterResponse>("/auth/register", data);

  return response.data;
}
