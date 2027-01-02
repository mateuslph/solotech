import { useEffect, useMemo, useState } from 'react';
import { FlaskConical, Printer, X } from 'lucide-react';
import { toast } from 'sonner';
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

type ModoConversao = 'NPK' | 'SIMPLES';
type BaseCalculo = 'P' | 'K';

const FORMULAS_NPK = [
  { label: '05-20-20', n: 5, p: 20, k: 20 },
  { label: '02-20-20', n: 2, p: 20, k: 20 },
  { label: '04-14-08', n: 4, p: 14, k: 8 },
  { label: '05-25-25', n: 5, p: 25, k: 25 },
  { label: '08-20-20', n: 8, p: 20, k: 20 },
  { label: '00-20-20', n: 0, p: 20, k: 20 },
] as const;

const FONTES_N = [
  { label: 'Ureia (45% N)', conc: 45 },
  { label: 'Sulfato de Amônio (21% N)', conc: 21 },
] as const;

const FONTES_P = [
  { label: 'MAP (11-52-00)', concP: 52, concN: 11 },
  { label: 'Superfosfato Simples (18% P₂O₅)', concP: 18, concN: 0 },
  { label: 'Superfosfato Triplo (41% P₂O₅)', concP: 41, concN: 0 },
] as const;

const FONTES_K = [
  { label: 'Cloreto de Potássio (60%)', conc: 60 },
  { label: 'Sulfato de Potássio (50%)', conc: 50 },
] as const;

export function SoilInterpretationModal({
  analise,
  interpretacao,
  carregando,
  onRecalcularPrnt,
  onClose,
}: SoilInterpretationModalProps) {
  const [prnt, setPrnt] = useState('80');
  const [areaHa, setAreaHa] = useState('1');
  const [modo, setModo] = useState<ModoConversao>('NPK');
  const [formulaIdx, setFormulaIdx] = useState(0);
  const [baseCalculo, setBaseCalculo] = useState<BaseCalculo>('P');
  const [fonteNIdx, setFonteNIdx] = useState(0);
  const [fontePIdx, setFontePIdx] = useState(0);
  const [fonteKIdx, setFonteKIdx] = useState(0);

  useEffect(() => {
    if (analise) {
      setPrnt('80');
      setAreaHa('1');
    }
  }, [analise]);

  useEffect(() => {
    if (!analise) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [analise, onClose]);

  const area = Math.max(0.01, Number(areaHa) || 1);
  const fmt = (n: number, dec = 1) =>
    n.toLocaleString('pt-BR', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    });

  const linhasConversao = useMemo(() => {
    if (!interpretacao) return [];

    const reqN = interpretacao.recomendacaoN;
    const reqP = interpretacao.recomendacaoP2O5;
    const reqK = interpretacao.recomendacaoK2O;

    const fN = FONTES_N[fonteNIdx];
    const fP = FONTES_P[fontePIdx];
    const fK = FONTES_K[fonteKIdx];

    if (modo === 'SIMPLES') {
      const pKgHa = reqP > 0 ? (reqP / fP.concP) * 100 : 0;
      const nPeloP = (pKgHa * fP.concN) / 100;
      const nRestante = Math.max(0, reqN - nPeloP);
      const nKgHa = nRestante > 0 ? (nRestante / fN.conc) * 100 : 0;
      const kKgHa = reqK > 0 ? (reqK / fK.conc) * 100 : 0;

      return [
        { produto: fP.label, funcao: 'Fósforo (P₂O₅)', kgHa: pKgHa },
        { produto: fK.label, funcao: 'Potássio (K₂O)', kgHa: kKgHa },
        { produto: fN.label, funcao: 'Nitrogênio (N)', kgHa: nKgHa },
      ];
    }

    const formula = FORMULAS_NPK[formulaIdx];
    let npkKgHa = 0;

    if (baseCalculo === 'P' && formula.p > 0) {
      npkKgHa = (reqP / formula.p) * 100;
    } else if (baseCalculo === 'K' && formula.k > 0) {
      npkKgHa = (reqK / formula.k) * 100;
    }

    const nFornecido = (npkKgHa * formula.n) / 100;
    const pFornecido = (npkKgHa * formula.p) / 100;
    const kFornecido = (npkKgHa * formula.k) / 100;

    const pFaltante = Math.max(0, reqP - pFornecido);
    const kFaltante = Math.max(0, reqK - kFornecido);
    const complPKgHa = pFaltante > 0 ? (pFaltante / fP.concP) * 100 : 0;
    const nDoComplP = (complPKgHa * fP.concN) / 100;
    const nFaltante = Math.max(0, reqN - nFornecido - nDoComplP);

    return [
      {
        produto: `Fórmula NPK ${formula.label}`,
        funcao: 'Adubação de Base',
        kgHa: npkKgHa,
      },
      {
        produto: fN.label,
        funcao: 'Complementação N',
        kgHa: nFaltante > 0 ? (nFaltante / fN.conc) * 100 : 0,
      },
      {
        produto: fP.label,
        funcao: 'Complementação P₂O₅',
        kgHa: complPKgHa,
      },
      {
        produto: fK.label,
        funcao: 'Complementação K₂O',
        kgHa: kFaltante > 0 ? (kFaltante / fK.conc) * 100 : 0,
      },
    ];
  }, [
    interpretacao,
    modo,
    formulaIdx,
    baseCalculo,
    fonteNIdx,
    fontePIdx,
    fonteKIdx,
  ]);

  if (!analise) return null;

  const handleRecalcular = () => {
    const valor = Number(prnt);
    if (!Number.isFinite(valor) || valor <= 0 || valor > 100) {
      toast.error('Informe um PRNT entre 1% e 100%.');
      return;
    }
    onRecalcularPrnt(analise.id, valor);
  };

  const selectClass =
    'w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4 print:static print:inset-auto print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl rounded-2xl bg-slate-50 border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col print:max-w-none print:max-h-none print:shadow-none print:border-0 print:bg-white">
        {/* Cabeçalho */}
        <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FlaskConical size={20} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                Analisador de Solo ROLAS / Mehlich-1 — {analise.culturaNome}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {[analise.produtor, analise.propriedade, analise.talhao]
                  .filter(Boolean)
                  .join(' • ') || `Análise #${analise.id}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="text-slate-400 hover:text-slate-700 cursor-pointer print:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Corpo */}
        <div className="p-6 overflow-y-auto space-y-5 print:overflow-visible">
          {/* Ajuste rápido de PRNT */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 print:hidden">
            <div>
              <p className="text-xs font-semibold text-slate-700">
                PRNT do Calcário (%)
              </p>
              <p className="text-[11px] text-slate-500">
                Recalcula a dose recomendada para pH alvo{' '}
                {interpretacao?.phReferencia || '6,0'}.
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
                onKeyDown={(e) => e.key === 'Enter' && handleRecalcular()}
                className="w-20 px-2.5 py-1.5 text-sm rounded-lg border border-slate-300 bg-white text-center"
              />
              <button
                type="button"
                disabled={carregando}
                onClick={handleRecalcular}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-emerald-900 text-white hover:bg-emerald-800 cursor-pointer disabled:opacity-50"
              >
                {carregando ? 'Calculando...' : 'Recalcular'}
              </button>
            </div>
          </div>

          {!interpretacao || carregando ? (
            <div className="py-12 text-center text-sm text-slate-500 bg-white rounded-xl border border-slate-200">
              Calculando interpretação agronômica...
            </div>
          ) : (
            <>
              {/* 1. Grade 2x2 de Recomendações (igual ao protótipo) */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Calcário */}
                <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-4 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
                        1. Calcário Ajustado
                      </p>
                      <p className="text-[11px] text-amber-700/80 mt-0.5">
                        PRNT {interpretacao.prntUtilizado}% • pH alvo{' '}
                        {interpretacao.phReferencia}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800">
                      Ca/Mg
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
                    {fmt(interpretacao.calcarioRecomendado, 1)}
                    <span className="text-xs font-semibold text-amber-800 ml-1.5">
                      t/ha
                    </span>
                  </p>
                </div>

                {/* Nitrogênio */}
                <div className="rounded-xl border border-sky-200 bg-sky-50/30 p-4 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-sky-800">
                        2. Nitrogênio (N)
                      </p>
                      <p className="text-[11px] text-sky-700/80 mt-0.5">
                        {interpretacao.recomendacaoN === 0
                          ? 'Dispensado (FBN)'
                          : 'Adubação mineral'}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 text-sky-800">
                      N
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
                    {fmt(interpretacao.recomendacaoN, 0)}
                    <span className="text-xs font-semibold text-sky-800 ml-1.5">
                      kg/ha
                    </span>
                  </p>
                </div>

                {/* Fósforo */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-4 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                        3. Fósforo (P₂O₅)
                      </p>
                      <p className="text-[11px] text-emerald-700/80 mt-0.5">
                        Classe {interpretacao.classeFosforo}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      P
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
                    {fmt(interpretacao.recomendacaoP2O5, 0)}
                    <span className="text-xs font-semibold text-emerald-800 ml-1.5">
                      kg/ha
                    </span>
                  </p>
                </div>

                {/* Potássio */}
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/30 p-4 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-indigo-800">
                        4. Potássio (K₂O)
                      </p>
                      <p className="text-[11px] text-indigo-700/80 mt-0.5">
                        Classe {interpretacao.classePotassio}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-100 text-indigo-800">
                      K
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
                    {fmt(interpretacao.recomendacaoK2O, 0)}
                    <span className="text-xs font-semibold text-indigo-800 ml-1.5">
                      kg/ha
                    </span>
                  </p>
                </div>
              </div>

              {/* 2. Interpretação do Solo (Conferência Técnica ROLAS) */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Interpretação do Solo (Conferência Técnica ROLAS)
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">
                      Classe de Argila
                    </span>
                    <strong className="text-xs text-slate-900 mt-0.5 block">
                      {interpretacao.classeArgila}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">
                      Teor de MO
                    </span>
                    <strong className="text-xs text-slate-900 mt-0.5 block">
                      {interpretacao.classeMateriaOrganica}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">
                      Classe de P
                    </span>
                    <strong className="text-xs text-slate-900 mt-0.5 block">
                      {interpretacao.classeFosforo}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-500 block">
                      Classe de K
                    </span>
                    <strong className="text-xs text-slate-900 mt-0.5 block">
                      {interpretacao.classePotassio}
                    </strong>
                  </div>
                </div>

                {interpretacao.observacoesTecnicas.length > 0 && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600 space-y-1">
                    {interpretacao.observacoesTecnicas.map((nota, idx) => (
                      <p key={idx}>{nota}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Etapa 2 • Planejamento Prático */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Etapa 2 • Planejamento Prático
                    </p>
                    <h4 className="text-base font-bold text-slate-900">
                      Conversão para Fórmulas Comerciais
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-xs font-medium text-slate-600">
                      Área total (ha):
                    </label>
                    <input
                      type="number"
                      min={0.1}
                      step="0.1"
                      value={areaHa}
                      onChange={(e) => setAreaHa(e.target.value)}
                      className="w-20 px-2.5 py-1.5 text-sm rounded-lg border border-slate-300 bg-white text-center font-semibold"
                    />
                  </div>
                </div>

                {/* Abas de Modo */}
                <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setModo('NPK')}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg transition cursor-pointer ${
                      modo === 'NPK'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Modo 1: Fórmula NPK + Complementação
                  </button>
                  <button
                    type="button"
                    onClick={() => setModo('SIMPLES')}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg transition cursor-pointer ${
                      modo === 'SIMPLES'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Modo 2: Fontes Simples (Isoladas)
                  </button>
                </div>

                {/* Seletores */}
                {modo === 'NPK' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">
                        Fórmula Comercial NPK
                      </label>
                      <select
                        value={formulaIdx}
                        onChange={(e) => setFormulaIdx(Number(e.target.value))}
                        className={selectClass}
                      >
                        {FORMULAS_NPK.map((f, idx) => (
                          <option key={f.label} value={idx}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">
                        Base de cálculo da fórmula
                      </label>
                      <select
                        value={baseCalculo}
                        onChange={(e) =>
                          setBaseCalculo(e.target.value as BaseCalculo)
                        }
                        className={selectClass}
                      >
                        <option value="P">Atender 100% do Fósforo (P₂O₅)</option>
                        <option value="K">Atender 100% do Potássio (K₂O)</option>
                      </select>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Compl. Nitrogênio (N)
                    </label>
                    <select
                      value={fonteNIdx}
                      onChange={(e) => setFonteNIdx(Number(e.target.value))}
                      className={selectClass}
                    >
                      {FONTES_N.map((f, idx) => (
                        <option key={f.label} value={idx}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Compl. Fósforo (P₂O₅)
                    </label>
                    <select
                      value={fontePIdx}
                      onChange={(e) => setFontePIdx(Number(e.target.value))}
                      className={selectClass}
                    >
                      {FONTES_P.map((f, idx) => (
                        <option key={f.label} value={idx}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Compl. Potássio (K₂O)
                    </label>
                    <select
                      value={fonteKIdx}
                      onChange={(e) => setFonteKIdx(Number(e.target.value))}
                      className={selectClass}
                    >
                      {FONTES_K.map((f, idx) => (
                        <option key={f.label} value={idx}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Tabela final de aplicação */}
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        <th className="px-4 py-2.5">Produto</th>
                        <th className="px-4 py-2.5">Função</th>
                        <th className="px-4 py-2.5 text-right">kg/ha</th>
                        <th className="px-4 py-2.5 text-right">
                          Total ({fmt(area, 1)} ha)
                        </th>
                        <th className="px-4 py-2.5 text-right">Sacos (50 kg)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {linhasConversao.map((linha) => {
                        const totalKg = linha.kgHa * area;
                        const sacos = Math.ceil(totalKg / 50);
                        return (
                          <tr key={linha.funcao} className="hover:bg-slate-50/70">
                            <td className="px-4 py-2.5 font-semibold text-slate-900">
                              {linha.produto}
                            </td>
                            <td className="px-4 py-2.5 text-slate-600">
                              {linha.funcao}
                            </td>
                            <td className="px-4 py-2.5 text-right tabular-nums text-slate-800">
                              {fmt(linha.kgHa, 1)}
                            </td>
                            <td className="px-4 py-2.5 text-right tabular-nums font-medium text-slate-900">
                              {fmt(totalKg, 1)} kg
                            </td>
                            <td className="px-4 py-2.5 text-right tabular-nums font-semibold text-emerald-700">
                              {sacos} sc
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Rodapé */}
        <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex items-center justify-end gap-2 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Printer size={15} /> Imprimir Laudo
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