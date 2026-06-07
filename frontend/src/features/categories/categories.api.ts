import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiResponse, Categorie, CategorieInput } from '@/types/api';

async function fetchCategories(): Promise<Categorie[]> {
  const { data } = await api.get<ApiResponse<Categorie[]>>('/api/categories');
  return data.data;
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: 5 * 60_000,
  });
}

function invalidate(qc: ReturnType<typeof useQueryClient>) {
  qc.invalidateQueries({ queryKey: ['categories'] });
  qc.invalidateQueries({ queryKey: ['livres'] });
}

export function useCreateCategorie() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CategorieInput) => {
      const { data } = await api.post<ApiResponse<Categorie>>('/api/categories', input);
      return data.data;
    },
    onSuccess: () => invalidate(qc),
  });
}

export function useUpdateCategorie() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: number; input: CategorieInput }) => {
      const { data } = await api.put<ApiResponse<Categorie>>(`/api/categories/${id}`, input);
      return data.data;
    },
    onSuccess: () => invalidate(qc),
  });
}

export function useDeleteCategorie() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete<ApiResponse<void>>(`/api/categories/${id}`);
    },
    onSuccess: () => invalidate(qc),
  });
}
