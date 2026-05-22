import type { AccessTokenClaims } from '../types/auth';
import { ROLES } from '../../workspace/types/workspace';
import type { Role } from '../../workspace/types/workspace';

function isRole(value: unknown): value is Role {
  return typeof value === 'string' && (ROLES as readonly string[]).includes(value);
}

export function decodeAccessTokenClaims(token: string): AccessTokenClaims | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;

    const decoded = JSON.parse(
      atob(payload.replace(/-/g, '+').replace(/_/g, '/')),
    ) as Record<string, unknown>;

    const workspaceId = decoded.workspaceId;
    const role = decoded.role;

    if (typeof workspaceId !== 'number' || !isRole(role)) return null;

    return {
      sub: String(decoded.sub ?? ''),
      workspaceId,
      role,
      iat: Number(decoded.iat ?? 0),
      exp: Number(decoded.exp ?? 0),
    };
  } catch {
    return null;
  }
}
