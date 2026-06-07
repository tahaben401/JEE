import { api } from '@/lib/api';
import type {
  ApiResponse,
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from '@/types/api';

export async function loginRequest(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await api.post<ApiResponse<AuthResponse>>('/api/auth/login', payload);
  return data.data;
}

export async function registerRequest(payload: RegisterPayload): Promise<AuthResponse> {
  const { data } = await api.post<ApiResponse<AuthResponse>>('/api/auth/register', payload);
  return data.data;
}
