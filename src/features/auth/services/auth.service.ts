import type { ApiResponse } from '../../../core/types/api';
import { api } from '../../../core/api';
import type { LoginCredentials, LoginResponseData } from '../types/auth';

export async function loginRequest(
  credentials: LoginCredentials,
): Promise<ApiResponse<LoginResponseData>> {
  const { data } = await api.post<ApiResponse<LoginResponseData>>(
    '/auth/login',
    credentials,
    { tokenMode: 'none' },
  );
  return data;
}

export async function exchangeWorkspaceTokenRequest(
  workspaceId: number,
): Promise<ApiResponse<string>> {
  const { data } = await api.post<ApiResponse<string>>(
    '/auth/token',
    null,
    {
      params: { workspaceRequest_Id: workspaceId },
      tokenMode: 'preAuth',
    },
  );
  return data;
}
