import type { AuthData } from './types';

const STORAGE_KEY = 'auth-data';

export function saveAuthData(data: AuthData, remember: boolean): void {
  const serialized = JSON.stringify(data);

  if (remember) {
    localStorage.setItem(STORAGE_KEY, serialized);
    sessionStorage.removeItem(STORAGE_KEY);
  } else {
    sessionStorage.setItem(STORAGE_KEY, serialized);
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function loadAuthData(): AuthData | null {
  const saved = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
  if (!saved) return null;

  try {
    const parsed: unknown = JSON.parse(saved);

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'login' in parsed &&
      'password' in parsed
    ) {
      const data = parsed as Record<string, unknown>;

      if (typeof data.login === 'string' && typeof data.password === 'string') {
        return { login: data.login, password: data.password };
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function isSessionRemembered(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}

export function clearAuthData(): void {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
}
