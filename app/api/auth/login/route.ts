import { MOCK_USER, createTokens, isMockEnabled, notFound, unauthorized } from "@/src/mocks/auth";

export async function POST(req: Request) {
  if (!isMockEnabled()) return notFound();

  const { email, password } = await req.json().catch(() => ({}));
  if (email !== MOCK_USER.email || password !== MOCK_USER.password) {
    return unauthorized("Credenciais inválidas");
  }
  return Response.json(createTokens());
}
