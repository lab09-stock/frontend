import { authProxy } from "./src/middleware/auth";

export const proxy = authProxy;
export const config = { matcher: ["/dashboard/:path*", "/products/:path*", "/categorias/:path*", "/movimentacoes/:path*", "/perfil/:path*"] };
