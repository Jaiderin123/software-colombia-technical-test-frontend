import type { Role } from '../types/workspace';

const ROLE_LABELS: Record<Role, string> = {
  ADMIN: 'Administrador',
  EDITOR: 'Editor',
  LECTOR: 'Lector',
};

const ROLE_BADGE_CLASSES = 'cp-badge-role';

export function getRoleLabel(role: Role): string {
  return ROLE_LABELS[role];
}

export function getRoleBadgeClasses(_role: Role): string {
  return ROLE_BADGE_CLASSES;
}
