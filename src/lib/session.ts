export const ACCESS_TOKEN_COOKIE = "token";
export const REFRESH_TOKEN_COOKIE = "refreshToken";

// O JWT vence antes e é renovado; o cookie dura o mesmo que o refresh token.
const ACCESS_TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 dias
const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

// A API guarda o refresh token em cookie HttpOnly.
export type AuthTokens = { token: string; refreshToken?: string };

const readCookie = (name: string) => {
  const value = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1];
  return value ? decodeURIComponent(value) : undefined;
};

const writeCookie = (name: string, value: string, maxAge: number) => {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; samesite=lax`;
};

export const getToken = () => readCookie(ACCESS_TOKEN_COOKIE);

export const getRefreshToken = () => readCookie(REFRESH_TOKEN_COOKIE);

export const setSession = ({ token, refreshToken }: AuthTokens) => {
  writeCookie(ACCESS_TOKEN_COOKIE, token, ACCESS_TOKEN_MAX_AGE);
  if (refreshToken) {
    writeCookie(REFRESH_TOKEN_COOKIE, refreshToken, REFRESH_TOKEN_MAX_AGE);
  } else {
    // Evita reaproveitar o refresh token de uma sessão anterior
    writeCookie(REFRESH_TOKEN_COOKIE, "", 0);
  }
};

export const clearSession = () => {
  writeCookie(ACCESS_TOKEN_COOKIE, "", 0);
  writeCookie(REFRESH_TOKEN_COOKIE, "", 0);
};
