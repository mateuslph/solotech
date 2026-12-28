import { api } from '../../../lib/api';
import type {
  SoilAnalysis,
  SoilAnalysisRequest,
  SoilInterpretationResponse,
} from '../types/soilAnalysis';

export const soilAnalysisService = {
  listar: async (culturaId?: number): Promise<SoilAnalysis[]> => {
    const params = culturaId ? { culturaId } : undefined;
    const { data } = await api.get<SoilAnalysis[]>('/analises-solo', { params });
    return data;
  },

  buscarPorId: async (id: number): Promise<SoilAnalysis> => {
    const { data } = await api.get<SoilAnalysis>(`/analises-solo/${id}`);
    return data;
  },

  cadastrar: async (payload: SoilAnalysisRequest): Promise<SoilAnalysis> => {
    const { data } = await api.post<SoilAnalysis>('/analises-solo', payload);
    return data;
  },

  atualizar: async (
    id: number,
    payload: SoilAnalysisRequest
  ): Promise<SoilAnalysis> => {
    const { data } = await api.put<SoilAnalysis>(`/analises-solo/${id}`, payload);
    return data;
  },

  excluir: async (id: number): Promise<void> => {
    await api.delete(`/analises-solo/${id}`);
  },

  interpretar: async (
    id: number,
    prnt = 80
  ): Promise<SoilInterpretationResponse> => {
    const { data } = await api.get<SoilInterpretationResponse>(
      `/analises-solo/${id}/interpretacao`,
      { params: { prnt } }
    );
    return data;
  },
};