import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { ConfirmModal } from '../../shared/components/ConfirmModal';
import { KpiCards } from './components/KpiCards';
import { CultureForm } from './components/CultureForm';
import { CultureTable } from './components/CultureTable';
import { useCultures } from './hooks/useCultures';
import type { Culture } from './types/culture';

export function CulturesPage() {
  const {
    culturasFiltradas,
    kpis,
    grupoFiltro,
    setGrupoFiltro,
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
    carregarCulturas,
    salvarCultura,
    inativarCultura,
    reativarCultura,
  } = useCultures();

  const [culturaEmEdicao, setCulturaEmEdicao] = useState<Culture | null>(null);
  const [culturaParaInativar, setCulturaParaInativar] = useState<Culture | null>(null);

  const handleEditar = (cultura: Culture) => {
    setCulturaEmEdicao(cultura);
    limparErros();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelarEdicao = () => {
    setCulturaEmEdicao(null);
    limparErros();
  };

  const handleConfirmarInativacao = async () => {
    if (!culturaParaInativar) return;
    const ok = await inativarCultura(culturaParaInativar);
    if (ok) {
      if (culturaEmEdicao?.id === culturaParaInativar.id) {
        setCulturaEmEdicao(null);
        limparErros();
      }
      setCulturaParaInativar(null);
    }
  };

  return (
    <div className="space-y-6">
      <ConfirmModal
        open={culturaParaInativar !== null}
        title="Inativar cultura"
        description={`Tem certeza que deseja inativar "${culturaParaInativar?.nome}"? Ela deixará de aparecer na listagem de culturas ativas.`}
        confirmLabel="Sim, inativar"
        loadingLabel="Inativando..."
        loading={inativando}
        onConfirm={handleConfirmarInativacao}
        onCancel={() => setCulturaParaInativar(null)}
      />

      {erroGeral && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
          <AlertCircle size={18} className="shrink-0 text-red-600" />
          <span>{erroGeral}</span>
        </div>
      )}

      <KpiCards
        total={kpis.total}
        validadas={kpis.validadas}
        grupos={kpis.grupos}
      />

      <CultureForm
        culturaEmEdicao={culturaEmEdicao}
        salvando={salvando}
        errosCampo={errosCampo}
        onSubmit={salvarCultura}
        onCancelEdit={handleCancelarEdicao}
      />

      <CultureTable
        culturas={culturasFiltradas}
        carregando={carregando}
        total={kpis.total}
        validadas={kpis.validadas}
        pendentes={kpis.pendentes}
        statusFiltro={statusFiltro}
        onStatusChange={setStatusFiltro}
        grupoFiltro={grupoFiltro}
        onGrupoChange={setGrupoFiltro}
        onBuscarGrupo={(grupo) => carregarCulturas(grupo ?? grupoFiltro)}
        incluirInativas={incluirInativas}
        onToggleInativas={setIncluirInativas}
        onEditar={handleEditar}
        onInativar={setCulturaParaInativar}
        onReativar={reativarCultura}
      />
    </div>
  );
}