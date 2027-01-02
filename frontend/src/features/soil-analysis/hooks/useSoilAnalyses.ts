import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { parseApiError } from '../../../lib/apiError';
import { soilAnalysisService } from '../services/soilAnalysisService';
import type {
  SoilAnalysis,
  SoilAnalysisRequest,
  SoilInterpretationResponse,
} from '../types/soilAnalysis';

export type SortDirection = 'asc' | 'desc';

export function useSoilAnalyses() {
  const [analises, setAnalises] = useState<SoilAnalysis[]>([]);
  const [culturaFiltroId, setCulturaFiltroId] = useState<number | undefined>(
    undefined
  );
  const [termoBusca, setTermoBusca] = useState('');
  const [buscaAplicada, setBuscaAplicada] = useState('');
  const [pagina, setPagina] = useState(0);
  const [tamanhoPagina, setTamanhoPagina] = useState(10);
  const [totalElementos, setTotalElementos] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);

  const [sortField, setSortField] = useState<string>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [errosCampo, setErrosCampo] = useState<Record<string, string>>({});

  const [interpretacao, setInterpretacao] =
    useState<SoilInterpretationResponse | null>(null);
  const [interpretando, setInterpretando] = useState(false);

  // Debounce da busca para evitar excesso de requisições enquanto digita
  useEffect(() => {
    const timer = setTimeout(() => {
      setBuscaAplicada(termoBusca.trim());
      setPagina(0);
    }, 350);
    return () => clearTimeout(timer);
  }, [termoBusca]);

  const carregarAnalises = useCallback(async () => {
    setCarregando(true);
    setErroGeral(null);
    try {
      const pageData = await soilAnalysisService.listar({
        culturaId: culturaFiltroId,
        busca: buscaAplicada,
        page: pagina,
        size: tamanhoPagina,
        sort: `${sortField},${sortDirection}`,
      });

      if (Array.isArray(pageData)) {
        setAnalises(pageData);
        setTotalElementos(pageData.length);
        setTotalPaginas(1);
      } else {
        setAnalises(pageData?.content ?? []);
        setTotalElementos(pageData?.totalElements ?? 0);
        setTotalPaginas(pageData?.totalPages ?? 0);
      }
    } catch {
      const msg = 'Não foi possível carregar as análises de solo.';
      setErroGeral(msg);
      toast.error(msg);
    } finally {
      setCarregando(false);
    }
  }, [
    culturaFiltroId,
    buscaAplicada,
    pagina,
    tamanhoPagina,
    sortField,
    sortDirection,
  ]);

  useEffect(() => {
    carregarAnalises();
  }, [carregarAnalises]);

  const alternarOrdenacao = useCallback(
    (campo: string) => {
      if (sortField === campo) {
        setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortField(campo);
        setSortDirection('asc');
      }
      setPagina(0);
    },
    [sortField]
  );

  const alterarCulturaFiltro = useCallback((id: number | undefined) => {
    setCulturaFiltroId(id);
    setPagina(0);
  }, []);

  const alterarTamanhoPagina = useCallback((novoTamanho: number) => {
    setTamanhoPagina(novoTamanho);
    setPagina(0);
  }, []);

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
        await carregarAnalises();
        return true;
      } catch (err) {
        const parsed = parseApiError(
          err,
          'Erro inesperado ao salvar análise de solo.'
        );
        setErroGeral(parsed.message);
        setErrosCampo(parsed.fieldErrors);
        toast.error(parsed.message);
        return false;
      } finally {
        setSalvando(false);
      }
    },
    [carregarAnalises, limparErros]
  );

  const excluirAnalise = useCallback(
    async (analise: SoilAnalysis): Promise<boolean> => {
      setExcluindo(true);
      try {
        await soilAnalysisService.excluir(analise.id);
        toast.success(`Análise #${analise.id} excluída.`);

        if ((analises?.length ?? 0) === 1 && pagina > 0) {
          setPagina((prev) => prev - 1);
        } else {
          await carregarAnalises();
        }
        return true;
      } catch {
        toast.error('Erro ao excluir análise de solo.');
        return false;
      } finally {
        setExcluindo(false);
      }
    },
    [analises, pagina, carregarAnalises]
  );

  const gerarInterpretacao = useCallback(
    async (analiseId: number, prnt = 80) => {
      setInterpretando(true);
      try {
        const resultado = await soilAnalysisService.interpretar(analiseId, prnt);
        setInterpretacao(resultado);
      } catch (err) {
        const parsed = parseApiError(
          err,
          'Não foi possível calcular a interpretação agronômica.'
        );
        toast.error(parsed.message);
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
    setCulturaFiltroId: alterarCulturaFiltro,
    termoBusca,
    setTermoBusca,
    buscaAplicada,
    pagina,
    setPagina,
    tamanhoPagina,
    setTamanhoPagina: alterarTamanhoPagina,
    totalElementos,
    totalPaginas,
    sortField,
    sortDirection,
    alternarOrdenacao,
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