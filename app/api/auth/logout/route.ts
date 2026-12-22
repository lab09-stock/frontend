import { isMockEnabled, notFound, readBearerToken, revokeToken } from "@/src/mocks/auth";

export async function POST(req: Request) {
  if (!isMockEnabled()) return notFound();

  const { refreshToken } = await req.json().catch(() => ({}));
  if (typeof refreshToken === "string") revokeToken(refreshToken);

  const accessToken = readBearerToken(req);
  if (accessToken) revokeToken(accessToken);

  return new Response(null, { status: 204 });
}
