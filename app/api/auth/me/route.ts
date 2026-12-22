import {
  MOCK_USER,
  isMockEnabled,
  isValidToken,
  notFound,
  readBearerToken,
  unauthorized,
} from "@/src/mocks/auth";

export async function GET(req: Request) {
  if (!isMockEnabled()) return notFound();

  if (!isValidToken(readBearerToken(req), "access")) {
    return unauthorized("Access token inválido ou expirado");
  }
  return Response.json({ name: MOCK_USER.name, role: MOCK_USER.role });
}
