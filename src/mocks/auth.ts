// Backend falso de autenticação, usado enquanto a API Spring Boot não está disponível.
// Tokens com vida curta para facilitar o teste da renovação automática.

export const MOCK_USER = {
  email: "admin@stockflow.com",
  password: "123456",
  name: "Admin StockFlow",
  role: "Gerente",
};

const ACCESS_TOKEN_TTL_MS = 30 * 1000; // 30 segundos
const REFRESH_TOKEN_TTL_MS = 10 * 60 * 1000; // 10 minutos

type TokenKind = "access" | "refresh";

// globalThis mantém o estado entre os route handlers no modo dev.
const store = globalThis as typeof globalThis & {
  __mockRevokedTokens?: Set<string>;
};
const revokedTokens = (store.__mockRevokedTokens ??= new Set<string>());

export const isMockEnabled = () =>
  process.env.NODE_ENV !== "production" || process.env.MOCK_AUTH_API === "true";

const createToken = (kind: TokenKind, ttlMs: number) =>
  `mock-${kind}.${Date.now() + ttlMs}.${crypto.randomUUID()}`;

export const createTokens = () => ({
  token: createToken("access", ACCESS_TOKEN_TTL_MS),
  refreshToken: createToken("refresh", REFRESH_TOKEN_TTL_MS),
});

export const isValidToken = (value: unknown, kind: TokenKind) => {
  if (typeof value !== "string" || revokedTokens.has(value)) return false;
  const [prefix, expiresAt] = value.split(".");
  return prefix === `mock-${kind}` && Number(expiresAt) > Date.now();
};

export const revokeToken = (value: string) => {
  revokedTokens.add(value);
};

export const readBearerToken = (req: Request) =>
  req.headers.get("authorization")?.replace(/^Bearer /, "");

export const notFound = () => new Response(null, { status: 404 });

export const unauthorized = (message = "Não autorizado") =>
  Response.json({ message }, { status: 401 });
