import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FileBarChart2,
  Pencil,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { Culture } from '../../cultures/types/culture';
import type { SortDirection } from '../hooks/useSoilAnalyses';
import type { SoilAnalysis } from '../types/soilAnalysis';

interface SoilAnalysisTableProps {
  analises: SoilAnalysis[];
  culturas: Culture[];
  carregando: boolean;
  culturaFiltroId: number | undefined;
  onCulturaFiltroChange: (id: number | undefined) => void;
  termoBusca: string;
  onTermoBuscaChange: (valor: string) => void;
  buscaAplicada: string;
  pagina: number;
  tamanhoPagina: number;
  totalElementos: number;
  totalPaginas: number;
  sortField: string;
  sortDirection: SortDirection;
  onSortChange: (campo: string) => void;
  onPaginaChange: (novaPagina: number) => void;
  onTamanhoPaginaChange: (novoTamanho: number) => void;
  onInterpretar: (analise: SoilAnalysis) => void;
  onEditar: (analise: SoilAnalysis) => void;
  onExcluir: (analise: SoilAnalysis) => void;
}

const sortableColumns = [
  { label: 'Identificação', field: 'produtor' },
  { label: 'Cultura', field: 'cultura.nome' },
  { label: 'pH / SMP', field: 'phAgua' },
  { label: 'M.O. / Argila', field: 'materiaOrganica' },
  { label: 'P / K (mg/dm³)', field: 'fosforoP' },
] as const;

export function SoilAnalysisTable({
  analises,
  culturas,
  carregando,
  culturaFiltroId,
  onCulturaFiltroChange,
  termoBusca,
  onTermoBuscaChange,
  buscaAplicada,
  pagina,
  tamanhoPagina,
  totalElementos,
  totalPaginas,
  sortField,
  sortDirection,
  onSortChange,
  onPaginaChange,
  onTamanhoPaginaChange,
  onInterpretar,
  onEditar,
  onExcluir,
}: SoilAnalysisTableProps) {
  const inicio = totalElementos === 0 ? 0 : pagina * tamanhoPagina + 1;
  const fim = Math.min((pagina + 1) * tamanhoPagina, totalElementos);

  const renderSortIcon = (field: string) => {
    if (sortField !== field) {
      return <ArrowUpDown size={13} className="text-slate-400" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp size={13} className="text-emerald-600" />
    ) : (
      <ArrowDown size={13} className="text-emerald-600" />
    );
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-800">
          Análises de Solo Cadastradas
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={termoBusca}
              onChange={(e) => onTermoBuscaChange(e.target.value)}
              placeholder="Buscar produtor, propriedade ou talhão..."
              className="pl-9 pr-8 py-1.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 w-72 max-w-full"
            />
            {termoBusca && (
              <button
                type="button"
                onClick={() => onTermoBuscaChange('')}
                title="Limpar busca"
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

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
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {sortableColumns.map(({ label, field }) => {
                const ativo = sortField === field;
                return (
                  <th key={field} className="px-6 py-3">
                    <button
                      type="button"
                      onClick={() => onSortChange(field)}
                      className={`inline-flex items-center gap-1.5 uppercase tracking-wider transition cursor-pointer hover:text-slate-900 ${
                        ativo ? 'text-emerald-700' : ''
                      }`}
                    >
                      {label}
                      {renderSortIcon(field)}
                    </button>
                  </th>
                );
              })}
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
                  {buscaAplicada
                    ? `Nenhuma análise encontrada para "${buscaAplicada}".`
                    : 'Nenhuma análise de solo cadastrada.'}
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

      {/* Rodapé de paginação */}
      <div className="px-6 py-3.5 bg-slate-50/70 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex items-center gap-3">
          <span>
            Mostrando <strong>{inicio}</strong>–<strong>{fim}</strong> de{' '}
            <strong>{totalElementos}</strong>{' '}
            {totalElementos === 1 ? 'análise' : 'análises'}
          </span>

          <select
            value={tamanhoPagina}
            onChange={(e) => onTamanhoPaginaChange(Number(e.target.value))}
            aria-label="Itens por página"
            className="px-2 py-1 rounded-md border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
          >
            <option value={5}>5 / página</option>
            <option value={10}>10 / página</option>
            <option value={20}>20 / página</option>
            <option value={50}>50 / página</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-1">
            Página <strong>{totalPaginas === 0 ? 0 : pagina + 1}</strong> de{' '}
            <strong>{totalPaginas}</strong>
          </span>

          <button
            type="button"
            disabled={carregando || pagina === 0}
            onClick={() => onPaginaChange(pagina - 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={14} /> Anterior
          </button>

          <button
            type="button"
            disabled={carregando || pagina + 1 >= totalPaginas}
            onClick={() => onPaginaChange(pagina + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Próxima <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}