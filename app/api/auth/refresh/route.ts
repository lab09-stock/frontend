import {
  createTokens,
  isMockEnabled,
  isValidToken,
  notFound,
  revokeToken,
  unauthorized,
} from "@/src/mocks/auth";

export async function POST(req: Request) {
  if (!isMockEnabled()) return notFound();

  const { refreshToken } = await req.json().catch(() => ({}));
  if (!isValidToken(refreshToken, "refresh")) {
    return unauthorized("Refresh token inválido ou expirado");
  }

  // Rotação: o refresh token usado deixa de valer.
  revokeToken(refreshToken);
  return Response.json(createTokens());
}
