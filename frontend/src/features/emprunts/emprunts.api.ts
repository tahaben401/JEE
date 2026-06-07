import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiResponse, Emprunt, EmpruntInput } from '@/types/api';

async function fetchEmprunts(): Promise<Emprunt[]> {
  const { data } = await api.get<ApiResponse<Emprunt[]>>('/api/emprunts');
  return data.data;
}

export function useEmprunts() {
  return useQuery({
    queryKey: ['emprunts'],
    queryFn: fetchEmprunts,
  });
}

function invalidate(qc: ReturnType<typeof useQueryClient>) {
  qc.invalidateQueries({ queryKey: ['emprunts'] });
  qc.invalidateQueries({ queryKey: ['livres'] });
  qc.invalidateQueries({ queryKey: ['dashboard'] });
}

export function useCreateEmprunt() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: EmpruntInput) => {
      const { data } = await api.post<ApiResponse<Emprunt>>('/api/emprunts', input);
      return data.data;
    },
    onSuccess: () => invalidate(qc),
  });
}

export function useReturnEmprunt() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, etatRetour }: { id: number; etatRetour?: string }) => {
      const { data } = await api.put<ApiResponse<Emprunt>>(
        `/api/emprunts/${id}/retour`,
        null,
        { params: { etatRetour: etatRetour || undefined } },
      );
      return data.data;
    },
    onSuccess: () => invalidate(qc),
  });
}
