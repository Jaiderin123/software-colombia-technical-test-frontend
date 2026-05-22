const ACCESS_TOKEN_KEY = 'pm_access_token';

export function persistAccessToken(token: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function getPersistedAccessToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function clearPersistedAccessToken(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
}
