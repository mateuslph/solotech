import {
  CheckCircle2,
  Clock,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { Culture, StatusFiltro } from '../types/culture';

interface CultureTableProps {
  culturas: Culture[];
  carregando: boolean;
  total: number;
  validadas: number;
  pendentes: number;
  statusFiltro: StatusFiltro;
  onStatusChange: (status: StatusFiltro) => void;
  grupoFiltro: string;
  onGrupoChange: (grupo: string) => void;
  onBuscarGrupo: (grupo?: string) => void;
  incluirInativas: boolean;
  onToggleInativas: (incluir: boolean) => void;
  onEditar: (cultura: Culture) => void;
  onInativar: (cultura: Culture) => void;
  onReativar: (cultura: Culture) => void;
}

export function CultureTable({
  culturas,
  carregando,
  total,
  validadas,
  pendentes,
  statusFiltro,
  onStatusChange,
  grupoFiltro,
  onGrupoChange,
  onBuscarGrupo,
  incluirInativas,
  onToggleInativas,
  onEditar,
  onInativar,
  onReativar,
}: CultureTableProps) {
  const tabs: { key: StatusFiltro; label: string; count: number }[] = [
    { key: 'TODAS', label: 'Todas', count: total },
    { key: 'VALIDADAS', label: 'Validadas', count: validadas },
    { key: 'PENDENTES', label: 'Pendentes', count: pendentes },
  ];

  const handleLimparGrupo = () => {
    onGrupoChange('');
    onBuscarGrupo('');
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-800">Culturas Cadastradas</h2>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
              {tabs.map(({ key, label, count }) => {
                const ativo = statusFiltro === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onStatusChange(key)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition cursor-pointer inline-flex items-center gap-1.5 ${
                      ativo
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                        ativo
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-200/70 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={grupoFiltro}
                  onChange={(e) => onGrupoChange(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && onBuscarGrupo(grupoFiltro)}
                  placeholder="Filtrar por grupo..."
                  className="pl-9 pr-8 py-1.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 w-52"
                />
                {grupoFiltro && (
                  <button
                    type="button"
                    onClick={handleLimparGrupo}
                    title="Limpar filtro"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => onBuscarGrupo(grupoFiltro)}
                className="px-3.5 py-1.5 text-sm font-medium rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition cursor-pointer"
              >
                Buscar
              </button>
            </div>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none w-fit">
          <input
            type="checkbox"
            checked={incluirInativas}
            onChange={(e) => onToggleInativas(e.target.checked)}
            className="w-3.5 h-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          Mostrar culturas inativas
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3">Cultura</th>
              <th className="px-6 py-3">Grupo</th>
              <th className="px-6 py-3">Referência do Manual</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {carregando ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                  Carregando culturas...
                </td>
              </tr>
            ) : culturas.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                  Nenhuma cultura encontrada para o filtro selecionado.
                </td>
              </tr>
            ) : (
              culturas.map((c) => (
                <tr
                  key={c.id}
                  className={`transition ${
                    c.ativa ? 'hover:bg-slate-50/80' : 'bg-slate-50/60 opacity-70'
                  }`}
                >
                  <td className="px-6 py-3.5 font-medium text-slate-900">
                    <div className="flex items-center gap-2">
                      <span className={c.ativa ? '' : 'line-through text-slate-500'}>
                        {c.nome}
                      </span>
                      {!c.ativa && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-200 text-slate-600 uppercase">
                          Inativa
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-slate-600">
                    {c.grupoCultura ? (
                      <span className="inline-flex px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                        {c.grupoCultura}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-slate-600">
                    {c.referenciaManual || '—'}
                  </td>
                  <td className="px-6 py-3.5">
                    {c.validadaNoManual ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 size={13} /> Validada
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                        <Clock size={13} /> Pendente
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      {c.ativa ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onEditar(c)}
                            title="Editar"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onInativar(c)}
                            title="Inativar"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onReativar(c)}
                          title="Reativar cultura"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer"
                        >
                          <RotateCcw size={13} /> Reativar
                        </button>
                      )}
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