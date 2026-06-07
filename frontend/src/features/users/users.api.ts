import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiResponse, User } from '@/types/api';

async function fetchUsers(): Promise<User[]> {
  const { data } = await api.get<ApiResponse<User[]>>('/api/users');
  return data.data;
}

export function useUsers(enabled = true) {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    enabled,
    staleTime: 5 * 60_000,
  });
}
