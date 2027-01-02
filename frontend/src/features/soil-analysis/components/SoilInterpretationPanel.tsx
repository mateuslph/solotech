import { useEffect, useMemo, useState } from 'react';
import { FlaskConical, Layers, Printer } from 'lucide-react';
import {
  CULTURAS_CQFS,
  calcularAdubacaoDecomposta,
  type CultivoNumero,
  type CulturaCqfs,
} from '../data/cqfsCatalog';
import type {
  SoilAnalysis,
  SoilInterpretationResponse,
} from '../types/soilAnalysis';

interface SoilInterpretationPanelProps {
  analise: SoilAnalysis | null;
  interpretacao: SoilInterpretationResponse | null;
  carregando: boolean;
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

function encontrarCulturaCqfs(nomeAnalise?: string): CulturaCqfs {
  if (!nomeAnalise) return CULTURAS_CQFS[0];
  const n = nomeAnalise.toLowerCase();
  return (
    CULTURAS_CQFS.find((c) => c.nome.toLowerCase() === n) ||
    CULTURAS_CQFS.find((c) => c.nome.toLowerCase().includes(n)) ||
    CULTURAS_CQFS.find((c) => n.includes(c.id.replace('-', ' '))) ||
    CULTURAS_CQFS[0]
  );
}

export function SoilInterpretationPanel({
  analise,
  interpretacao,
  carregando,
}: SoilInterpretationPanelProps) {
  // Controles CQFS-RS/SC (Página 79)
  const [culturaId, setCulturaId] = useState<string>('soja');
  const [cultivo, setCultivo] = useState<CultivoNumero>(1);
  const [expectativa, setExpectativa] = useState<string>('3.6');

  // Controles de Conversão Comercial
  const [areaHa, setAreaHa] = useState('1');
  const [modo, setModo] = useState<ModoConversao>('NPK');
  const [formulaIdx, setFormulaIdx] = useState(0);
  const [baseCalculo, setBaseCalculo] = useState<BaseCalculo>('P');
  const [fonteNIdx, setFonteNIdx] = useState(0);
  const [fontePIdx, setFontePIdx] = useState(0);
  const [fonteKIdx, setFonteKIdx] = useState(0);

  // Sincroniza a cultura selecionada quando o usuário abre uma análise
  useEffect(() => {
    if (!analise) return;
    const encontrada = encontrarCulturaCqfs(analise.culturaNome);
    setCulturaId(encontrada.id);
    setExpectativa(String(encontrada.rendimentoPadrao));
    setCultivo(1);
  }, [analise]);

  const culturaSelecionada = useMemo(
    () =>
      CULTURAS_CQFS.find((c) => c.id === culturaId) || CULTURAS_CQFS[0],
    [culturaId]
  );

  // Agrupamento das culturas para o <optgroup>
  const culturasPorGrupo = useMemo(() => {
    const mapa = new Map<string, CulturaCqfs[]>();
    for (const c of CULTURAS_CQFS) {
      const lista = mapa.get(c.grupoLabel) ?? [];
      lista.push(c);
      mapa.set(c.grupoLabel, lista);
    }
    return Array.from(mapa.entries());
  }, []);

  const rendimentoNum = Math.max(
    0.1,
    Number(expectativa) || culturaSelecionada.rendimentoPadrao
  );

  // Calcula Correção + Reposição + Manutenção (CQFS-RS/SC)
  const decomposto = useMemo(() => {
    if (!analise || !interpretacao) return null;

    // Estima CTC efetiva/pH 7,0 quando disponível na interpretação
    const ctcEstimada = Math.max(interpretacao.ctcEfetiva || 0, 10);

    return calcularAdubacaoDecomposta(
      culturaSelecionada,
      analise.fosforoP,
      analise.potassioK,
      analise.argila,
      ctcEstimada,
      rendimentoNum,
      cultivo
    );
  }, [analise, interpretacao, culturaSelecionada, rendimentoNum, cultivo]);

  // Calcário ajustado para pH alvo da cultura selecionada (ex.: 5,5 no Arroz Irrigado)
  const calcarioExibido = useMemo(() => {
    if (!interpretacao || !analise) return 0;
    if (analise.phAgua >= culturaSelecionada.phAlvo) return 0;
    return interpretacao.calcarioRecomendado;
  }, [analise, interpretacao, culturaSelecionada]);

  const area = Math.max(0.01, Number(areaHa) || 1);
  const fmt = (n: number, dec = 1) =>
    n.toLocaleString('pt-BR', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    });

  // Conversão para fertilizantes comerciais usando os totais decompostos
  const linhasConversao = useMemo(() => {
    if (!decomposto) return [];

    const reqN = decomposto.totalN;
    const reqP = decomposto.totalP2O5;
    const reqK = decomposto.totalK2O;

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
  }, [decomposto, modo, formulaIdx, baseCalculo, fonteNIdx, fontePIdx, fonteKIdx]);

  const handleTrocarCultura = (novoId: string) => {
    setCulturaId(novoId);
    const nova = CULTURAS_CQFS.find((c) => c.id === novoId);
    if (nova) {
      setExpectativa(String(nova.rendimentoPadrao));
    }
  };

  const selectClass =
    'w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600';

  if (carregando) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-sm text-slate-500 shadow-xs">
        Calculando recomendação agronômica...
      </div>
    );
  }

  if (!interpretacao || !analise || !decomposto) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <FlaskConical size={22} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Aguardando cálculo ou seleção de análise
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Cadastre uma análise acima ou clique em <strong>Interpretar</strong>{' '}
            em qualquer linha da tabela para abrir a recomendação CQFS-RS/SC
            (Mehlich-1) com correção, reposição e manutenção.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Cabeçalho + Parâmetros CQFS-RS/SC (Cultura, Expectativa e 1º/2º Cultivo) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Recomendação Agronômica — {culturaSelecionada.nome}
            </h3>
            <p className="text-xs text-slate-500">
              {[analise.produtor, analise.propriedade, analise.talhao]
                .filter(Boolean)
                .join(' • ') || `Análise #${analise.id}`}{' '}
              • CQFS-RS/SC 2016 (Mehlich-1)
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer print:hidden"
          >
            <Printer size={14} /> Imprimir Laudo
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Cultura (Tabela do Manual RS/SC)
            </label>
            <select
              value={culturaId}
              onChange={(e) => handleTrocarCultura(e.target.value)}
              className={selectClass}
            >
              {culturasPorGrupo.map(([grupo, lista]) => (
                <optgroup key={grupo} label={grupo}>
                  {lista.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Expectativa de Rendimento ({culturaSelecionada.unidadeRendimento})
            </label>
            <input
              type="number"
              min={0.1}
              step="0.1"
              value={expectativa}
              onChange={(e) => setExpectativa(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-semibold"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Cultivo após a Análise
            </label>
            <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-0.5 border border-slate-200">
              <button
                type="button"
                onClick={() => setCultivo(1)}
                className={`py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                  cultivo === 1
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1º Cultivo
              </button>
              <button
                type="button"
                onClick={() => setCultivo(2)}
                className={`py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                  cultivo === 2
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2º Cultivo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Grade 2x2 de Recomendações (igual ao protótipo) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 shadow-xs">
        {/* Calcário */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-4 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
                1. Calcário Ajustado
              </p>
              <p className="text-[11px] text-amber-700/80 mt-0.5">
                PRNT {interpretacao.prntUtilizado}% • pH alvo{' '}
                {fmt(culturaSelecionada.phAlvo, 1)}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800">
              Ca/Mg
            </span>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
            {fmt(calcarioExibido, 1)}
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
                {culturaSelecionada.fbn
                  ? 'Dispensado (FBN)'
                  : `Ajustado p/ ${fmt(rendimentoNum, 1)} ${culturaSelecionada.unidadeRendimento}`}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 text-sky-800">
              N
            </span>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
            {fmt(decomposto.totalN, 0)}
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
                Classe {decomposto.classeFosforo} • {cultivo}º Cultivo
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800">
              P
            </span>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
            {fmt(decomposto.totalP2O5, 0)}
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
                Classe {decomposto.classePotassio} • {cultivo}º Cultivo
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-100 text-indigo-800">
              K
            </span>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-4 tabular-nums">
            {fmt(decomposto.totalK2O, 0)}
            <span className="text-xs font-semibold text-indigo-800 ml-1.5">
              kg/ha
            </span>
          </p>
        </div>
      </div>

      {/* 2. Decomposição Técnica (Página 79 CQFS-RS/SC) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
        <div className="flex items-center gap-2">
          <Layers size={15} className="text-emerald-700" />
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Decomposição da Recomendação (Manual RS/SC — pág. 79)
          </h4>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-2.5">Nutriente</th>
                <th className="px-4 py-2.5">Classe (Mehlich-1)</th>
                <th className="px-4 py-2.5 text-right">Correção</th>
                <th className="px-4 py-2.5 text-right">Reposição</th>
                <th className="px-4 py-2.5 text-right">Manutenção</th>
                <th className="px-4 py-2.5 text-right">Total (kg/ha)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-slate-900">
                  Fósforo (P₂O₅)
                </td>
                <td className="px-4 py-2.5 text-slate-600">
                  {decomposto.classeFosforo}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">
                  {fmt(decomposto.correcaoP, 0)}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">
                  {fmt(decomposto.reposicaoP, 0)}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">
                  {fmt(decomposto.manutencaoP, 0)}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums font-bold text-emerald-700">
                  {fmt(decomposto.totalP2O5, 0)} kg/ha
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-slate-900">
                  Potássio (K₂O)
                </td>
                <td className="px-4 py-2.5 text-slate-600">
                  {decomposto.classePotassio}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">
                  {fmt(decomposto.correcaoK, 0)}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">
                  {fmt(decomposto.reposicaoK, 0)}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">
                  {fmt(decomposto.manutencaoK, 0)}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums font-bold text-indigo-700">
                  {fmt(decomposto.totalK2O, 0)} kg/ha
                </td>
              </tr>
            </tbody>
          </table>
        </div>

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
            <span className="text-[10px] text-slate-500 block">Teor de MO</span>
            <strong className="text-xs text-slate-900 mt-0.5 block">
              {interpretacao.classeMateriaOrganica}
            </strong>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-[10px] text-slate-500 block">
              pH Alvo ({culturaSelecionada.arrozIrrigado ? 'Alagado' : 'Sequeiro'})
            </span>
            <strong className="text-xs text-slate-900 mt-0.5 block">
              {fmt(culturaSelecionada.phAlvo, 1)}
            </strong>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-[10px] text-slate-500 block">
              Exportação / {culturaSelecionada.unidadeRendimento.replace('/ha', '')}
            </span>
            <strong className="text-xs text-slate-900 mt-0.5 block">
              {culturaSelecionada.exportacaoP2O5PorT} P /{' '}
              {culturaSelecionada.exportacaoK2O5PorT} K
            </strong>
          </div>
        </div>

        {(culturaSelecionada.notaTecnica ||
          interpretacao.observacoesTecnicas.length > 0) && (
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600 space-y-1">
            {culturaSelecionada.notaTecnica && (
              <p>
                <strong>Nota técnica ({culturaSelecionada.nome}):</strong>{' '}
                {culturaSelecionada.notaTecnica}
              </p>
            )}
            {interpretacao.observacoesTecnicas.map((nota, idx) => (
              <p key={idx}>{nota}</p>
            ))}
          </div>
        )}
      </div>

      {/* 3. Etapa 2 • Planejamento Prático */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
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
    </div>
  );
}