import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { ConfirmModal } from '../../shared/components/ConfirmModal';
import { cultureService } from '../cultures/services/cultureService';
import type { Culture } from '../cultures/types/culture';
import { SoilAnalysisForm } from './components/SoilAnalysisForm';
import { SoilAnalysisTable } from './components/SoilAnalysisTable';
import { SoilInterpretationModal } from './components/SoilInterpretationModal';
import { useSoilAnalyses } from './hooks/useSoilAnalyses';
import type { SoilAnalysis } from './types/soilAnalysis';

export function SoilAnalysesPage() {
  const {
    analises,
    culturaFiltroId,
    setCulturaFiltroId,
    termoBusca,
    setTermoBusca,
    buscaAplicada,
    pagina,
    setPagina,
    tamanhoPagina,
    setTamanhoPagina,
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
    salvarAnalise,
    excluirAnalise,
    interpretacao,
    interpretando,
    gerarInterpretacao,
    fecharInterpretacao,
  } = useSoilAnalyses();

  const [culturasAtivas, setCulturasAtivas] = useState<Culture[]>([]);
  const [analiseEmEdicao, setAnaliseEmEdicao] = useState<SoilAnalysis | null>(null);
  const [analiseParaExcluir, setAnaliseParaExcluir] = useState<SoilAnalysis | null>(null);
  const [analiseInterpretada, setAnaliseInterpretada] = useState<SoilAnalysis | null>(null);

  useEffect(() => {
    cultureService.listar(undefined, false).then(setCulturasAtivas).catch(() => {});
  }, []);

  const handleConfirmarExclusao = async () => {
    if (!analiseParaExcluir) return;
    const ok = await excluirAnalise(analiseParaExcluir);
    if (ok) {
      if (analiseEmEdicao?.id === analiseParaExcluir.id) {
        setAnaliseEmEdicao(null);
        limparErros();
      }
      setAnaliseParaExcluir(null);
    }
  };

  const handleAbrirInterpretacao = (analise: SoilAnalysis) => {
    setAnaliseInterpretada(analise);
    gerarInterpretacao(analise.id, 80);
  };

  return (
    <div className="space-y-6">
      <div className="print:hidden space-y-6">
        <ConfirmModal
          open={analiseParaExcluir !== null}
          title="Excluir análise de solo"
          description={`Tem certeza que deseja excluir permanentemente a análise #${analiseParaExcluir?.id}?`}
          confirmLabel="Sim, excluir"
          loadingLabel="Excluindo..."
          loading={excluindo}
          onConfirm={handleConfirmarExclusao}
          onCancel={() => setAnaliseParaExcluir(null)}
        />

        {erroGeral && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
            <AlertCircle size={18} className="shrink-0 text-red-600" />
            <span>{erroGeral}</span>
          </div>
        )}

        <SoilAnalysisForm
          culturasAtivas={culturasAtivas}
          analiseEmEdicao={analiseEmEdicao}
          salvando={salvando}
          errosCampo={errosCampo}
          onSubmit={salvarAnalise}
          onCancelEdit={() => {
            setAnaliseEmEdicao(null);
            limparErros();
          }}
        />

        <SoilAnalysisTable
          analises={analises}
          culturas={culturasAtivas}
          carregando={carregando}
          culturaFiltroId={culturaFiltroId}
          onCulturaFiltroChange={setCulturaFiltroId}
          termoBusca={termoBusca}
          onTermoBuscaChange={setTermoBusca}
          buscaAplicada={buscaAplicada}
          pagina={pagina}
          tamanhoPagina={tamanhoPagina}
          totalElementos={totalElementos}
          totalPaginas={totalPaginas}
          sortField={sortField}
          sortDirection={sortDirection}
          onSortChange={alternarOrdenacao}
          onPaginaChange={setPagina}
          onTamanhoPaginaChange={setTamanhoPagina}
          onInterpretar={handleAbrirInterpretacao}
          onEditar={(a) => {
            setAnaliseEmEdicao(a);
            limparErros();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onExcluir={setAnaliseParaExcluir}
        />
      </div>

      <SoilInterpretationModal
        analise={analiseInterpretada}
        interpretacao={interpretacao}
        carregando={interpretando}
        onRecalcularPrnt={gerarInterpretacao}
        onClose={() => {
          setAnaliseInterpretada(null);
          fecharInterpretacao();
        }}
      />
    </div>
  );
}