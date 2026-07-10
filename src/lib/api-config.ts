/** Shared API URL resolution for browser, server, and build-time config. */

export const DEFAULT_API_URL = 'http://localhost:8000/api';
export const DEFAULT_BACKEND = 'http://103.179.45.111:8000';

export function configuredApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL;
}

export function backendOrigin(): string {
  const raw = process.env.BACKEND_URL || DEFAULT_BACKEND;
  return raw.replace(/\/$/, '');
}

/**
 * Browser-safe API base URL.
 * On HTTPS (Vercel), never call an HTTP backend directly — use same-origin /api proxy.
 */
export function resolveApiUrl(): string {
  const configured = configuredApiUrl();
  if (configured.startsWith('/')) {
    return configured.replace(/\/$/, '') || '/api';
  }
  if (typeof window !== 'undefined') {
    if (window.location.protocol === 'https:' && configured.startsWith('http://')) {
      return '/api';
    }
  }
  return configured;
}

/** Full backend API URL for server-side fetches (Route Handlers, SSR). */
export function resolveServerApiUrl(): string {
  const configured = configuredApiUrl();
  if (configured.startsWith('/')) {
    return `${backendOrigin()}${configured}`;
  }
  return configured;
}

export function resolveMediaOrigin(): string {
  const apiUrl = resolveApiUrl();
  if (apiUrl.startsWith('/')) {
    return backendOrigin();
  }
  return apiUrl.replace(/\/api\/?$/, '');
}
