import { FlaskConical, Sprout } from 'lucide-react';

export type ActiveTab = 'CULTURAS' | 'ANALISES';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-sm">
            <Sprout size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-none">
              SoloTech
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Gestão de Culturas e Análise de Solo
            </p>
          </div>
        </div>

        <nav className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => onTabChange('CULTURAS')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium rounded-lg transition cursor-pointer ${
              activeTab === 'CULTURAS'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sprout size={16} /> Culturas
          </button>
          <button
            type="button"
            onClick={() => onTabChange('ANALISES')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium rounded-lg transition cursor-pointer ${
              activeTab === 'ANALISES'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FlaskConical size={16} /> Análises de Solo
          </button>
        </nav>

        <span className="hidden sm:inline-flex text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          API v1 conectada
        </span>
      </div>
    </header>
  );
}