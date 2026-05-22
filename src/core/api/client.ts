import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import { API_BASE_URL } from '../config/constants';

type TokenMode = NonNullable<AxiosRequestConfig['tokenMode']>;

let unauthorizedListener: (() => void) | null = null;

const tokenStore = {
  preAuthToken: null as string | null,
  accessToken: null as string | null,

  setPreAuthToken(token: string | null) {
    this.preAuthToken = token;
  },

  setAccessToken(token: string | null) {
    this.accessToken = token;
  },

  clear() {
    this.preAuthToken = null;
    this.accessToken = null;
  },

  resolveBearerToken(mode: TokenMode = 'auto'): string | null {
    if (mode === 'none') return null;
    if (mode === 'access') return this.accessToken;
    if (mode === 'preAuth') return this.preAuthToken;
    return this.accessToken ?? this.preAuthToken;
  },
};

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const tokenMode = config.tokenMode ?? 'auto';
  const bearerToken = tokenStore.resolveBearerToken(tokenMode);

  if (bearerToken) {
    config.headers.Authorization = `Bearer ${bearerToken}`;
  }

  return config;
});

export class ApiRequestError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
  }
}

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const responseData = error.response?.data;

      const apiMessage =
        typeof responseData === 'object' &&
        responseData !== null &&
        'message' in responseData &&
        typeof (responseData as { message: unknown }).message === 'string'
          ? (responseData as { message: string }).message
          : error.message;

      if (status === 401 || (typeof apiMessage === 'string' && apiMessage.toLowerCase().includes('expired'))) {
        unauthorizedListener?.();
      }

      return Promise.reject(new ApiRequestError(apiMessage, status));
    }

    return Promise.reject(
      error instanceof Error ? error : new ApiRequestError('Unexpected API error'),
    );
  },
);

export function setPreAuthToken(token: string | null): void {
  tokenStore.setPreAuthToken(token);
}

export function setAccessToken(token: string | null): void {
  tokenStore.setAccessToken(token);
}

export function clearAuthTokens(): void {
  tokenStore.clear();
}

export function setUnauthorizedListener(callback: () => void): void {
  unauthorizedListener = callback;
}
