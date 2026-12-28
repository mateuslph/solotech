import { api } from '../../../lib/api';
import type { Culture, CultureRequest } from '../types/culture';

export const cultureService = {
  listar: async (grupo?: string, incluirInativas = false): Promise<Culture[]> => {
    const trimmed = grupo?.trim();
    const params: Record<string, string | boolean> = {};
    if (trimmed) params.grupo = trimmed;
    if (incluirInativas) params.incluirInativas = true;

    const { data } = await api.get<Culture[]>('/culturas', { params });
    return data;
  },

  buscarPorId: async (id: number): Promise<Culture> => {
    const { data } = await api.get<Culture>(`/culturas/${id}`);
    return data;
  },

  cadastrar: async (payload: CultureRequest): Promise<Culture> => {
    const { data } = await api.post<Culture>('/culturas', payload);
    return data;
  },

  atualizar: async (id: number, payload: CultureRequest): Promise<Culture> => {
    const { data } = await api.put<Culture>(`/culturas/${id}`, payload);
    return data;
  },

  inativar: async (id: number): Promise<void> => {
    await api.delete(`/culturas/${id}`);
  },

  reativar: async (id: number): Promise<void> => {
    await api.patch(`/culturas/${id}/reativar`);
  },
};