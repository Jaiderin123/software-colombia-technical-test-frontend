import { useAuth } from '../../auth/hooks/useAuth';
import type { Role, WorkspaceWithRole } from '../types/workspace';

export interface UseWorkspaceResult {
  activeWorkspace: WorkspaceWithRole | null;
  activeRole: Role | null;
  availableWorkspaces: WorkspaceWithRole[];
  isWorkspaceActive: boolean;
  selectWorkspace: (workspaceId: number) => Promise<void>;
}

export function useWorkspace(): UseWorkspaceResult {
  const {
    activeWorkspace,
    activeRole,
    workspaces,
    phase,
    selectWorkspace,
  } = useAuth();

  return {
    activeWorkspace,
    activeRole,
    availableWorkspaces: workspaces,
    isWorkspaceActive: phase === 'authenticated',
    selectWorkspace,
  };
}
