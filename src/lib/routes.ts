const DEFAULT_ADMIN_ROUTE = '/dashboard';

export function getAdminRedirectRoute(): string {
  const configuredRoute = process.env.NEXT_PUBLIC_ADMIN_REDIRECT_URL?.trim();

  if (!configuredRoute) {
    return DEFAULT_ADMIN_ROUTE;
  }

  if (configuredRoute.startsWith('http://') || configuredRoute.startsWith('https://')) {
    return DEFAULT_ADMIN_ROUTE;
  }

  return configuredRoute.startsWith('/') ? configuredRoute : `/${configuredRoute}`;
}