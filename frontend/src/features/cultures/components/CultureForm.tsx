import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { Culture, CultureRequest } from '../types/culture';

const initialForm: CultureRequest = {
  nome: '',
  grupoCultura: '',
  validadaNoManual: false,
  referenciaManual: '',
};

interface CultureFormProps {
  culturaEmEdicao: Culture | null;
  salvando: boolean;
  errosCampo: Record<string, string>;
  onSubmit: (payload: CultureRequest, editId: number | null) => Promise<boolean>;
  onCancelEdit: () => void;
}

export function CultureForm({
  culturaEmEdicao,
  salvando,
  errosCampo,
  onSubmit,
  onCancelEdit,
}: CultureFormProps) {
  const [form, setForm] = useState<CultureRequest>(initialForm);

  useEffect(() => {
    if (culturaEmEdicao) {
      setForm({
        nome: culturaEmEdicao.nome,
        grupoCultura: culturaEmEdicao.grupoCultura || '',
        validadaNoManual: culturaEmEdicao.validadaNoManual,
        referenciaManual: culturaEmEdicao.referenciaManual || '',
      });
    } else {
      setForm(initialForm);
    }
  }, [culturaEmEdicao]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payloadNormalizado: CultureRequest = {
      nome: form.nome.trim(),
      grupoCultura: form.grupoCultura?.trim() || undefined,
      validadaNoManual: form.validadaNoManual,
      referenciaManual: form.referenciaManual?.trim() || undefined,
    };

    const ok = await onSubmit(payloadNormalizado, culturaEmEdicao?.id ?? null);
    if (ok) {
      setForm(initialForm);
      onCancelEdit();
    }
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <h2 className="text-sm font-semibold text-slate-800">
          {culturaEmEdicao
            ? `Editando cultura #${culturaEmEdicao.id}`
            : 'Cadastrar Nova Cultura'}
        </h2>
        {culturaEmEdicao && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <X size={14} /> Cancelar edição
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nome da Cultura <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex.: Soja"
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
            />
            {errosCampo.nome && (
              <p className="text-xs text-red-600 mt-1">{errosCampo.nome}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Grupo da Cultura
            </label>
            <input
              type="text"
              maxLength={100}
              value={form.grupoCultura}
              onChange={(e) => setForm({ ...form, grupoCultura: e.target.value })}
              placeholder="Ex.: Grãos"
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
            />
            {errosCampo.grupoCultura && (
              <p className="text-xs text-red-600 mt-1">{errosCampo.grupoCultura}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Referência do Manual
            </label>
            <input
              type="text"
              maxLength={120}
              value={form.referenciaManual}
              onChange={(e) => setForm({ ...form, referenciaManual: e.target.value })}
              placeholder="Ex.: CQFS-RS/SC 2016"
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
            />
            {errosCampo.referenciaManual && (
              <p className="text-xs text-red-600 mt-1">{errosCampo.referenciaManual}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <label className="inline-flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.validadaNoManual}
              onChange={(e) =>
                setForm({ ...form, validadaNoManual: e.target.checked })
              }
              className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span>Validada no manual técnico</span>
          </label>

          <button
            type="submit"
            disabled={salvando}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition cursor-pointer disabled:opacity-60"
          >
            <Plus size={16} />
            {salvando
              ? 'Salvando...'
              : culturaEmEdicao
                ? 'Salvar Alterações'
                : 'Cadastrar Cultura'}
          </button>
        </div>
      </form>
    </section>
  );
}