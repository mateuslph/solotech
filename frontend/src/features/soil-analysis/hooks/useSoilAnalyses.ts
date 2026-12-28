import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { soilAnalysisService } from '../services/soilAnalysisService';
import type { ApiErrorResponse } from '../../../types/api';
import type {
  SoilAnalysis,
  SoilAnalysisRequest,
  SoilInterpretationResponse,
} from '../types/soilAnalysis';

export function useSoilAnalyses() {
  const [analises, setAnalises] = useState<SoilAnalysis[]>([]);
  const [culturaFiltroId, setCulturaFiltroId] = useState<number | undefined>(
    undefined
  );
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [errosCampo, setErrosCampo] = useState<Record<string, string>>({});

  // Interpretação agronômica
  const [interpretacao, setInterpretacao] =
    useState<SoilInterpretationResponse | null>(null);
  const [interpretando, setInterpretando] = useState(false);

  const carregarAnalises = useCallback(async (culturaId?: number) => {
    setCarregando(true);
    setErroGeral(null);
    try {
      const dados = await soilAnalysisService.listar(culturaId);
      setAnalises(dados);
    } catch {
      const msg = 'Não foi possível carregar as análises de solo.';
      setErroGeral(msg);
      toast.error(msg);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarAnalises(culturaFiltroId);
  }, [carregarAnalises, culturaFiltroId]);

  const limparErros = useCallback(() => {
    setErroGeral(null);
    setErrosCampo({});
  }, []);

  const salvarAnalise = useCallback(
    async (
      payload: SoilAnalysisRequest,
      editId: number | null
    ): Promise<boolean> => {
      setSalvando(true);
      limparErros();

      try {
        if (editId !== null) {
          await soilAnalysisService.atualizar(editId, payload);
          toast.success(`Análise #${editId} atualizada com sucesso!`);
        } else {
          await soilAnalysisService.cadastrar(payload);
          toast.success('Análise de solo cadastrada com sucesso!');
        }
        await carregarAnalises(culturaFiltroId);
        return true;
      } catch (err) {
        if (axios.isAxiosError<ApiErrorResponse>(err) && err.response?.data) {
          setErroGeral(err.response.data.message);
          setErrosCampo(err.response.data.fieldErrors || {});
          toast.error(err.response.data.message);
        } else {
          const msg = 'Erro inesperado ao salvar análise de solo.';
          setErroGeral(msg);
          toast.error(msg);
        }
        return false;
      } finally {
        setSalvando(false);
      }
    },
    [carregarAnalises, culturaFiltroId, limparErros]
  );

  const excluirAnalise = useCallback(
    async (analise: SoilAnalysis): Promise<boolean> => {
      setExcluindo(true);
      try {
        await soilAnalysisService.excluir(analise.id);
        toast.success(`Análise #${analise.id} excluída.`);
        await carregarAnalises(culturaFiltroId);
        return true;
      } catch {
        toast.error('Erro ao excluir análise de solo.');
        return false;
      } finally {
        setExcluindo(false);
      }
    },
    [carregarAnalises, culturaFiltroId]
  );

  const gerarInterpretacao = useCallback(
    async (analiseId: number, prnt = 80) => {
      setInterpretando(true);
      try {
        const resultado = await soilAnalysisService.interpretar(
          analiseId,
          prnt
        );
        setInterpretacao(resultado);
      } catch {
        toast.error('Não foi possível calcular a interpretação agronômica.');
      } finally {
        setInterpretando(false);
      }
    },
    []
  );

  const fecharInterpretacao = useCallback(() => {
    setInterpretacao(null);
  }, []);

  return {
    analises,
    culturaFiltroId,
    setCulturaFiltroId,
    carregando,
    salvando,
    excluindo,
    erroGeral,
    errosCampo,
    limparErros,
    carregarAnalises,
    salvarAnalise,
    excluirAnalise,
    interpretacao,
    interpretando,
    gerarInterpretacao,
    fecharInterpretacao,
  };
}