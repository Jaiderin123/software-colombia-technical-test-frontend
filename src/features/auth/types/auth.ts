import type { Role, WorkspaceWithRole } from '../../workspace/types/workspace';

export type { Role, WorkspaceWithRole };

export interface AppUser {
  id: number;
  email: string;
  fullName: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

/** Payload of the POST /auth/login endpoint (ApiResponse `data` field). */
export interface LoginResponseData {
  appUserResponseDTO: AppUser;
  workspaceWithRoleDTO: WorkspaceWithRole[];
  preAuthToken: string;
}

/** Relevant claims of the accessToken JWT issued by POST /auth/token. */
export interface AccessTokenClaims {
  sub: string;
  workspaceId: number;
  role: Role;
  iat: number;
  exp: number;
}

export type AuthPhase = 'unauthenticated' | 'pre_authenticated' | 'authenticated';

export interface AuthState {
  phase: AuthPhase;
  user: AppUser | null;
  workspaces: WorkspaceWithRole[];
  activeWorkspace: WorkspaceWithRole | null;
  activeRole: Role | null;
  accessToken: string | null;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextValue extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  selectWorkspace: (workspaceId: number) => Promise<void>;
  backToWorkspaceSelector: () => void;
  logout: () => void;
  clearError: () => void;
}
