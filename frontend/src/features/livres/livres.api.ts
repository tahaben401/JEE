import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiResponse, Livre, LivreInput, LivreQuery, Page } from '@/types/api';

const livresKey = (query: LivreQuery) => ['livres', query] as const;

async function fetchLivres(query: LivreQuery): Promise<Page<Livre>> {
  const { data } = await api.get<ApiResponse<Page<Livre>>>('/api/livres', {
    params: {
      page: query.page,
      size: query.size,
      search: query.search || undefined,
      year: query.year || undefined,
      available: query.available ?? undefined,
    },
  });
  return data.data;
}

export function useLivres(query: LivreQuery) {
  return useQuery({
    queryKey: livresKey(query),
    queryFn: () => fetchLivres(query),
    placeholderData: keepPreviousData,
  });
}

export function useCreateLivre() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: LivreInput) => {
      const { data } = await api.post<ApiResponse<Livre>>('/api/livres', input);
      return data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['livres'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useUpdateLivre() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: number; input: LivreInput }) => {
      const { data } = await api.put<ApiResponse<Livre>>(`/api/livres/${id}`, input);
      return data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['livres'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useDeleteLivre() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete<ApiResponse<void>>(`/api/livres/${id}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['livres'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}
