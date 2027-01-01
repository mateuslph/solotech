import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { parseApiError } from '../../../lib/apiError';
import { cultureService } from '../services/cultureService';
import type { Culture, CultureRequest, StatusFiltro } from '../types/culture';

export function useCultures() {
  const [culturas, setCulturas] = useState<Culture[]>([]);
  const [grupoFiltro, setGrupoFiltro] = useState('');
  const [grupoAplicado, setGrupoAplicado] = useState('');
  const [statusFiltro, setStatusFiltro] = useState<StatusFiltro>('TODAS');
  const [incluirInativas, setIncluirInativas] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [inativando, setInativando] = useState(false);
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [errosCampo, setErrosCampo] = useState<Record<string, string>>({});

  const carregarCulturas = useCallback(
    async (grupo = grupoAplicado, mostrarInativas = incluirInativas) => {
      setCarregando(true);
      setErroGeral(null);
      try {
        const dados = await cultureService.listar(grupo, mostrarInativas);
        setCulturas(dados);
      } catch {
        const msg = 'Não foi possível conectar à API do SoloTech (porta 8080).';
        setErroGeral(msg);
        toast.error(msg);
      } finally {
        setCarregando(false);
      }
    },
    [grupoAplicado, incluirInativas]
  );

  useEffect(() => {
    carregarCulturas(grupoAplicado, incluirInativas);
  }, [carregarCulturas, grupoAplicado, incluirInativas]);

  const buscarPorGrupo = useCallback((grupo: string) => {
    setGrupoAplicado(grupo.trim());
  }, []);

  const kpis = useMemo(() => {
    const ativas = culturas.filter((c) => c.ativa);
    const total = ativas.length;
    const validadas = ativas.filter((c) => c.validadaNoManual).length;
    const pendentes = total - validadas;
    const grupos = new Set(ativas.map((c) => c.grupoCultura).filter(Boolean)).size;
    return { total, validadas, pendentes, grupos };
  }, [culturas]);

  const culturasFiltradas = useMemo(() => {
    return culturas.filter((c) => {
      if (statusFiltro === 'VALIDADAS') return c.validadaNoManual;
      if (statusFiltro === 'PENDENTES') return !c.validadaNoManual;
      return true;
    });
  }, [culturas, statusFiltro]);

  const limparErros = useCallback(() => {
    setErroGeral(null);
    setErrosCampo({});
  }, []);

  const salvarCultura = useCallback(
    async (payload: CultureRequest, editId: number | null): Promise<boolean> => {
      setSalvando(true);
      limparErros();

      try {
        if (editId !== null) {
          await cultureService.atualizar(editId, payload);
          toast.success(`Cultura "${payload.nome}" atualizada com sucesso!`);
        } else {
          await cultureService.cadastrar(payload);
          toast.success(`Cultura "${payload.nome}" cadastrada com sucesso!`);
        }
        await carregarCulturas();
        return true;
      } catch (err) {
        const parsed = parseApiError(err, 'Erro inesperado ao salvar cultura.');
        setErroGeral(parsed.message);
        setErrosCampo(parsed.fieldErrors);
        toast.error(parsed.message);
        return false;
      } finally {
        setSalvando(false);
      }
    },
    [carregarCulturas, limparErros]
  );

  const reativarCultura = useCallback(
    async (cultura: Culture): Promise<boolean> => {
      try {
        await cultureService.reativar(cultura.id);
        await carregarCulturas();
        toast.success(`Cultura "${cultura.nome}" reativada!`);
        return true;
      } catch {
        toast.error(`Não foi possível reativar "${cultura.nome}".`);
        return false;
      }
    },
    [carregarCulturas]
  );

  const inativarCultura = useCallback(
    async (cultura: Culture): Promise<boolean> => {
      const { id, nome } = cultura;
      setInativando(true);
      try {
        await cultureService.inativar(id);
        await carregarCulturas();

        toast.success(`Cultura "${nome}" inativada.`, {
          duration: 6000,
          action: {
            label: 'Desfazer',
            onClick: async () => {
              await reativarCultura(cultura);
            },
          },
        });
        return true;
      } catch {
        toast.error('Erro ao inativar cultura.');
        return false;
      } finally {
        setInativando(false);
      }
    },
    [carregarCulturas, reativarCultura]
  );

  return {
    culturasFiltradas,
    kpis,
    grupoFiltro,
    setGrupoFiltro,
    buscarPorGrupo,
    statusFiltro,
    setStatusFiltro,
    incluirInativas,
    setIncluirInativas,
    carregando,
    salvando,
    inativando,
    erroGeral,
    errosCampo,
    limparErros,
    salvarCultura,
    inativarCultura,
    reativarCultura,
  };
}