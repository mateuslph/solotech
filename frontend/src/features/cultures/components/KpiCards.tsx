import { CheckCircle2, Layers, Sprout } from 'lucide-react';

interface KpiCardsProps {
  total: number;
  validadas: number;
  grupos: number;
}

export function KpiCards({ total, validadas, grupos }: KpiCardsProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Culturas Ativas
          </p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{total}</p>
        </div>
        <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
          <Sprout size={22} />
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Validadas no Manual
          </p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{validadas}</p>
        </div>
        <div className="w-11 h-11 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
          <CheckCircle2 size={22} />
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Grupos Cadastrados
          </p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{grupos}</p>
        </div>
        <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
          <Layers size={22} />
        </div>
      </div>
    </section>
  );
}