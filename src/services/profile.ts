import { renewToken } from "./authClient";
import { sessionApi } from "./me";

export interface ProfileInput {
  name: string;
  email: string;
}

/** Avisa o cabeçalho que os dados do usuário mudaram. */
export const PROFILE_UPDATED_EVENT = "profile-updated";

export async function updateProfile(data: ProfileInput) {
  await sessionApi.patch("/users/me", data);

  try {
    // /auth/me lê nome e e-mail do token: sem renovar, viriam os antigos
    await renewToken();
  } catch {
    // Os dados já foram salvos; o token novo vem na próxima renovação
  }
  window.dispatchEvent(new Event(PROFILE_UPDATED_EVENT));
}

/** Etapa 1: guarda a nova senha e envia o código por e-mail. */
export async function requestPasswordCode(newPassword: string, confirmNewPassword: string) {
  await sessionApi.post("/users/me/password/code", { newPassword, confirmNewPassword });
}

/** Etapa 2: confirma o código. A API encerra todas as sessões do usuário. */
export async function confirmPasswordChange(code: string) {
  await sessionApi.patch("/users/me/password", { code });
}
