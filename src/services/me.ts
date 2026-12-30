import axios from "axios";
import api from "./api";
import { withAuth } from "./authClient";

export interface User {
  name: string;
  email: string;
  role: string;
}

const sessionApi = withAuth(
  axios.create({ baseURL: api.defaults.baseURL, timeout: api.defaults.timeout }),
);

export async function getMe() {
  const response = await sessionApi.get<User>("/auth/me");

  return response.data;
}
