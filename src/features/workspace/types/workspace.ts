export const ROLES = ['ADMIN', 'EDITOR', 'LECTOR'] as const;

export type Role = (typeof ROLES)[number];

export interface WorkspaceWithRole {
  workspaceId: number;
  workspaceName: string;
  role: Role;
}
