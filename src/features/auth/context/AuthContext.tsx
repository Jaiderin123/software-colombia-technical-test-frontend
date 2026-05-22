/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  clearAuthTokens,
  setAccessToken,
  setUnauthorizedListener,
  setPreAuthToken,
} from '../../../core/api/client';
import { clearPersistedAccessToken, persistAccessToken } from '../../../core/storage/authStorage';
import type {
  AuthContextValue,
  AuthState,
  LoginCredentials,
  Role,
  WorkspaceWithRole,
} from '../types/auth';
import {
  exchangeWorkspaceTokenRequest,
  loginRequest,
} from '../services/auth.service';
import { decodeAccessTokenClaims } from '../utils/jwt';

const initialState: AuthState = {
  phase: 'unauthenticated',
  user: null,
  workspaces: [],
  activeWorkspace: null,
  activeRole: null,
  accessToken: null,
  isLoading: false,
  error: null,
};

/** Authentication context to be consumed by the useAuth hook */
export const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>(initialState);
  const [sessionCountdown, setSessionCountdown] = useState<number | null>(null);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  const logout = useCallback(() => {
    clearAuthTokens();
    clearPersistedAccessToken();
    setSessionCountdown(null);
    setState(initialState);
  }, []);

  const backToWorkspaceSelector = useCallback(() => {
    setAccessToken(null);
    clearPersistedAccessToken();
    setState((prev) => ({
      ...prev,
      phase: 'pre_authenticated',
      activeWorkspace: null,
      activeRole: null,
      accessToken: null,
      isLoading: false,
      error: null,
    }));
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await loginRequest(credentials);
      const { appUserResponseDTO, workspaceWithRoleDTO, preAuthToken } =
        response.data;

      clearPersistedAccessToken();
      setPreAuthToken(preAuthToken);
      setAccessToken(null);

      setState({
        phase: 'pre_authenticated',
        user: appUserResponseDTO,
        workspaces: workspaceWithRoleDTO,
        activeWorkspace: null,
        activeRole: null,
        accessToken: null,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      clearAuthTokens();
      clearPersistedAccessToken();
      setState({
        ...initialState,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      });
      throw error;
    }
  }, []);

  const selectWorkspace = useCallback(async (workspaceId: number) => {
    const selectedWorkspace = await new Promise<WorkspaceWithRole | null>(
      (resolve) => {
        setState((prev) => {
          if (prev.phase !== 'pre_authenticated') {
            resolve(null);
            return {
              ...prev,
              error: 'Debes iniciar sesión antes de seleccionar un workspace',
            };
          }

          const selected = prev.workspaces.find(
            (item) => item.workspaceId === workspaceId,
          );

          if (!selected) {
            resolve(null);
            return {
              ...prev,
              error: 'Workspace no disponible para este usuario',
            };
          }

          resolve(selected);
          return { ...prev, isLoading: true, error: null };
        });
      },
    );

    if (!selectedWorkspace) return;

    try {
      const response = await exchangeWorkspaceTokenRequest(workspaceId);
      const accessToken = response.data;

      setAccessToken(accessToken);
      persistAccessToken(accessToken);

      const claims = decodeAccessTokenClaims(accessToken);
      const activeRole: Role = claims?.role ?? selectedWorkspace.role;

      setState((prev) => ({
        ...prev,
        phase: 'authenticated',
        activeWorkspace: selectedWorkspace,
        activeRole,
        accessToken,
        isLoading: false,
        error: null,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : 'No se pudo obtener el token de acceso',
      }));
      throw error;
    }
  }, []);

  // Subscription to the API interceptor
  useEffect(() => {
    setUnauthorizedListener(() => {
      if (state.phase === 'authenticated' && sessionCountdown === null) {
        setSessionCountdown(5);
      }
    });
  }, [state.phase, sessionCountdown]);

  // Counter management
  useEffect(() => {
    if (sessionCountdown === null) return;

    if (sessionCountdown <= 0) {
      logout();
      return;
    }

    const timer = setTimeout(() => setSessionCountdown(prev => prev! - 1), 1000);
    return () => clearTimeout(timer);
  }, [sessionCountdown, logout]);

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      login,
      selectWorkspace,
      backToWorkspaceSelector,
      logout,
      clearError,
    }),
    [state, login, selectWorkspace, backToWorkspaceSelector, logout, clearError],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      
      {/* Expired Session Overlay - SaaS Dark Style */}
      {sessionCountdown !== null && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0f1117]/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm bg-[#1a1d27] border border-[#2a2d3e] rounded-xl p-8 shadow-2xl text-center">
            <div className="mx-auto size-12 rounded-full bg-[#ef4444]/10 flex items-center justify-center mb-4">
              <span className="text-[#ef4444] text-2xl font-bold">!</span>
            </div>
            <h2 className="text-xl font-bold text-[#f0f2f8]">Sesión expirada</h2>
            <p className="mt-2 text-sm text-[#8b92a5]">
              Por seguridad, tu sesión ha finalizado. Serás redirigido en:
            </p>
            <div className="mt-6 text-5xl font-black text-[#4f6ef7]">
              {sessionCountdown}
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}