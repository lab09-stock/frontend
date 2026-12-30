import api from "./api";
import { clearSession } from "../lib/session";

export async function executeLogout() {
  try {
    await api.post("/auth/logout");
  } catch {
    // A sessão local é encerrada mesmo se a API falhar
  } finally {
    clearSession();
  }
}
