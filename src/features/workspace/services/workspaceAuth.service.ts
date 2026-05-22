import type { ApiResponse } from '../../../core/types/api';
import { exchangeWorkspaceTokenRequest } from '../../auth/services/auth.service';

/**
 * Exchanges the preAuthToken for the access JWT of the active workspace.
 * POST /auth/token?workspaceRequest_Id={id} — Bearer preAuthToken
 */
export async function exchangeWorkspaceToken(
  workspaceId: number,
): Promise<ApiResponse<string>> {
  return exchangeWorkspaceTokenRequest(workspaceId);
}
