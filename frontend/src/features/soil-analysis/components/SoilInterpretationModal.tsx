import { useEffect, useState } from 'react';
import { FlaskConical, Printer, X } from 'lucide-react';
import type {
  SoilAnalysis,
  SoilInterpretationResponse,
} from '../types/soilAnalysis';

interface SoilInterpretationModalProps {
  analise: SoilAnalysis | null;
  interpretacao: SoilInterpretationResponse | null;
  carregando: boolean;
  onRecalcularPrnt: (analiseId: number, prnt: number) => void;
  onClose: () => void;
}

export function SoilInterpretationModal({
  analise,
  interpretacao,
  carregando,
  onRecalcularPrnt,
  onClose,
}: SoilInterpretationModalProps) {
  const [prnt, setPrnt] = useState('80');

  useEffect(() => {
    if (analise) {
      setPrnt('80');
    }
  }, [analise]);

  if (!analise) return null;

  const badgeClass = (valor: string) => {
    const v = valor.toLowerCase();
    if (v.includes('muito baixo') || v === 'baixo')
      return 'bg-red-50 text-red-700 border-red-200';
    if (v.includes('médio'))
      return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-2xl rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Cabeçalho */}
        <div className="px-6 py-4 bg-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FlaskConical size={22} />
            <div>
              <h3 className="text-base font-semibold leading-tight">
                Interpretação Agronômica — {analise.culturaNome}
              </h3>
              <p className="text-xs text-emerald-100 mt-0.5">
                {[analise.produtor, analise.propriedade, analise.talhao]
                  .filter(Boolean)
                  .join(' • ') || `Análise #${analise.id}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-emerald-100 hover:text-white cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Ajuste de PRNT */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div>
              <p className="text-xs font-semibold text-slate-700">
                PRNT do Calcário (%)
              </p>
              <p className="text-xs text-slate-500">
                Recalcula a dose recomendada para pH de referência 6,0.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={100}
                step="0.5"
                value={prnt}
                onChange={(e) => setPrnt(e.target.value)}
                className="w-20 px-2.5 py-1.5 text-sm rounded-lg border border-slate-300 bg-white text-center"
              />
              <button
                type="button"
                disabled={carregando}
                onClick={() => onRecalcularPrnt(analise.id, Number(prnt) || 80)}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer disabled:opacity-50"
              >
                {carregando ? 'Calculando...' : 'Recalcular'}
              </button>
            </div>
          </div>

          {!interpretacao || carregando ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Calculando interpretação agronômica...
            </div>
          ) : (
            <>
              {/* Recomendações principais */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                    Calcário (PRNT {interpretacao.prntUtilizado}%)
                  </p>
                  <p className="text-2xl font-bold text-emerald-900 mt-1">
                    {interpretacao.calcarioRecomendado}
                    <span className="text-xs font-normal ml-1">t/ha</span>
                  </p>
                  <p className="text-[11px] text-emerald-700/80 mt-0.5">
                    PRNT 100%: {interpretacao.necessidadeCalcarioPrnt100} t/ha
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Nitrogênio (N)
                  </p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {interpretacao.recomendacaoN}
                    <span className="text-xs font-normal ml-1">kg/ha</span>
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Fósforo (P₂O₅)
                  </p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {interpretacao.recomendacaoP2O5}
                    <span className="text-xs font-normal ml-1">kg/ha</span>
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Potássio (K₂O)
                  </p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {interpretacao.recomendacaoK2O}
                    <span className="text-xs font-normal ml-1">kg/ha</span>
                  </p>
                </div>
              </div>

              {/* Classificações */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">Argila</span>
                  <span className="font-semibold text-slate-800">
                    {interpretacao.classeArgila}
                  </span>
                </div>
                <div className="p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">Mat. Orgânica</span>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full border font-medium ${badgeClass(interpretacao.classeMateriaOrganica)}`}
                  >
                    {interpretacao.classeMateriaOrganica}
                  </span>
                </div>
                <div className="p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">Fósforo (P)</span>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full border font-medium ${badgeClass(interpretacao.classeFosforo)}`}
                  >
                    {interpretacao.classeFosforo}
                  </span>
                </div>
                <div className="p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block mb-1">Potássio (K)</span>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full border font-medium ${badgeClass(interpretacao.classePotassio)}`}
                  >
                    {interpretacao.classePotassio}
                  </span>
                </div>
              </div>

              {/* Índices */}
              <div className="flex flex-wrap gap-6 text-sm px-4 py-3 rounded-lg bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-slate-500">Soma de Bases (SB): </span>
                  <strong className="text-slate-900">
                    {interpretacao.somaBases} cmolc/dm³
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500">CTC Efetiva: </span>
                  <strong className="text-slate-900">
                    {interpretacao.ctcEfetiva} cmolc/dm³
                  </strong>
                </div>
              </div>

              {/* Notas técnicas */}
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside bg-amber-50/60 border border-amber-200/70 rounded-lg p-3.5">
                {interpretacao.observacoesTecnicas.map((nota, idx) => (
                  <li key={idx}>{nota}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Rodapé */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Printer size={15} /> Imprimir
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}