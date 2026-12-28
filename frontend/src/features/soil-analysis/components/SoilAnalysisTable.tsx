import { FileBarChart2, Pencil, Trash2 } from 'lucide-react';
import type { Culture } from '../../cultures/types/culture';
import type { SoilAnalysis } from '../types/soilAnalysis';

interface SoilAnalysisTableProps {
  analises: SoilAnalysis[];
  culturas: Culture[];
  carregando: boolean;
  culturaFiltroId: number | undefined;
  onCulturaFiltroChange: (id: number | undefined) => void;
  onInterpretar: (analise: SoilAnalysis) => void;
  onEditar: (analise: SoilAnalysis) => void;
  onExcluir: (analise: SoilAnalysis) => void;
}

export function SoilAnalysisTable({
  analises,
  culturas,
  carregando,
  culturaFiltroId,
  onCulturaFiltroChange,
  onInterpretar,
  onEditar,
  onExcluir,
}: SoilAnalysisTableProps) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-800">
          Análises de Solo Cadastradas
        </h2>

        <select
          value={culturaFiltroId ?? ''}
          onChange={(e) =>
            onCulturaFiltroChange(
              e.target.value ? Number(e.target.value) : undefined
            )
          }
          className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
        >
          <option value="">Todas as culturas</option>
          {culturas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3">Identificação</th>
              <th className="px-6 py-3">Cultura</th>
              <th className="px-6 py-3">pH / SMP</th>
              <th className="px-6 py-3">M.O. / Argila</th>
              <th className="px-6 py-3">P / K (mg/dm³)</th>
              <th className="px-6 py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {carregando ? (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-slate-500">
                  Carregando análises...
                </td>
              </tr>
            ) : analises.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-slate-500">
                  Nenhuma análise de solo cadastrada.
                </td>
              </tr>
            ) : (
              analises.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/80 transition">
                  <td className="px-6 py-3.5">
                    <div className="font-medium text-slate-900">
                      {a.produtor || `Análise #${a.id}`}
                    </div>
                    <div className="text-xs text-slate-500">
                      {[a.propriedade, a.talhao].filter(Boolean).join(' • ') ||
                        (a.dataColeta
                          ? `Coleta: ${new Date(`${a.dataColeta}T00:00:00`).toLocaleDateString('pt-BR')}`
                          : 'Sem identificação')}
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="inline-flex px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-medium">
                      {a.culturaNome}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-slate-700 tabular-nums">
                    {a.phAgua} / {a.indiceSmp}
                  </td>
                  <td className="px-6 py-3.5 text-slate-700 tabular-nums">
                    {a.materiaOrganica}% / {a.argila}%
                  </td>
                  <td className="px-6 py-3.5 text-slate-700 tabular-nums">
                    {a.fosforoP} / {a.potassioK}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onInterpretar(a)}
                        title="Ver interpretação e recomendação"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer"
                      >
                        <FileBarChart2 size={14} /> Interpretar
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditar(a)}
                        title="Editar"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onExcluir(a)}
                        title="Excluir"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}