import { useEffect, useMemo, useState } from 'react';
import { FlaskConical, Plus, X } from 'lucide-react';
import type { Culture } from '../../cultures/types/culture';
import type { SoilAnalysis, SoilAnalysisRequest } from '../types/soilAnalysis';

interface SoilAnalysisFormProps {
  culturasAtivas: Culture[];
  analiseEmEdicao: SoilAnalysis | null;
  salvando: boolean;
  errosCampo: Record<string, string>;
  onSubmit: (
    payload: SoilAnalysisRequest,
    editId: number | null
  ) => Promise<boolean>;
  onCancelEdit: () => void;
}

const initialState = {
  culturaId: '',
  produtor: '',
  propriedade: '',
  talhao: '',
  dataColeta: '',
  laboratorio: '',
  observacoes: '',
  phAgua: '',
  indiceSmp: '',
  materiaOrganica: '',
  argila: '',
  fosforoP: '',
  potassioK: '',
  calcioCa: '',
  magnesioMg: '',
  aluminioAl: '',
};

const labFields = [
  { key: 'phAgua', label: 'pH em água', step: '0.01', min: '3.0', max: '10.0', ph: '5.40' },
  { key: 'indiceSmp', label: 'Índice SMP', step: '0.01', min: '3.0', max: '9.0', ph: '5.80' },
  { key: 'materiaOrganica', label: 'M.O. (%)', step: '0.01', min: '0', max: '100', ph: '2.80' },
  { key: 'argila', label: 'Argila (%)', step: '0.1', min: '0', max: '100', ph: '45.0' },
  { key: 'fosforoP', label: 'P (mg/dm³)', step: '0.01', min: '0', ph: '8.50' },
  { key: 'potassioK', label: 'K (mg/dm³)', step: '0.01', min: '0', ph: '110.0' },
  { key: 'calcioCa', label: 'Ca (cmolc/dm³)', step: '0.01', min: '0', ph: '4.20' },
  { key: 'magnesioMg', label: 'Mg (cmolc/dm³)', step: '0.01', min: '0', ph: '1.80' },
  { key: 'aluminioAl', label: 'Al (cmolc/dm³)', step: '0.01', min: '0', ph: '0.40' },
] as const;

export function SoilAnalysisForm({
  culturasAtivas,
  analiseEmEdicao,
  salvando,
  errosCampo,
  onSubmit,
  onCancelEdit,
}: SoilAnalysisFormProps) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (analiseEmEdicao) {
      setForm({
        culturaId: String(analiseEmEdicao.culturaId),
        produtor: analiseEmEdicao.produtor || '',
        propriedade: analiseEmEdicao.propriedade || '',
        talhao: analiseEmEdicao.talhao || '',
        dataColeta: analiseEmEdicao.dataColeta || '',
        laboratorio: analiseEmEdicao.laboratorio || '',
        observacoes: analiseEmEdicao.observacoes || '',
        phAgua: String(analiseEmEdicao.phAgua),
        indiceSmp: String(analiseEmEdicao.indiceSmp),
        materiaOrganica: String(analiseEmEdicao.materiaOrganica),
        argila: String(analiseEmEdicao.argila),
        fosforoP: String(analiseEmEdicao.fosforoP),
        potassioK: String(analiseEmEdicao.potassioK),
        calcioCa: String(analiseEmEdicao.calcioCa),
        magnesioMg: String(analiseEmEdicao.magnesioMg),
        aluminioAl: String(analiseEmEdicao.aluminioAl),
      });
    } else {
      setForm(initialState);
    }
  }, [analiseEmEdicao]);

  const opcoesCultura = useMemo(() => {
    if (
      analiseEmEdicao &&
      !culturasAtivas.some((c) => c.id === analiseEmEdicao.culturaId)
    ) {
      return [
        {
          id: analiseEmEdicao.culturaId,
          nome: `${analiseEmEdicao.culturaNome} (inativa)`,
          grupoCultura: analiseEmEdicao.grupoCultura,
        },
        ...culturasAtivas,
      ];
    }
    return culturasAtivas;
  }, [analiseEmEdicao, culturasAtivas]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: SoilAnalysisRequest = {
      culturaId: Number(form.culturaId),
      produtor: form.produtor.trim() || undefined,
      propriedade: form.propriedade.trim() || undefined,
      talhao: form.talhao.trim() || undefined,
      dataColeta: form.dataColeta || undefined,
      laboratorio: form.laboratorio.trim() || undefined,
      observacoes: form.observacoes.trim() || undefined,
      phAgua: Number(form.phAgua),
      indiceSmp: Number(form.indiceSmp),
      materiaOrganica: Number(form.materiaOrganica),
      argila: Number(form.argila),
      fosforoP: Number(form.fosforoP),
      potassioK: Number(form.potassioK),
      calcioCa: Number(form.calcioCa),
      magnesioMg: Number(form.magnesioMg),
      aluminioAl: Number(form.aluminioAl),
    };

    const ok = await onSubmit(payload, analiseEmEdicao?.id ?? null);
    if (ok) {
      setForm(initialState);
      onCancelEdit();
    }
  };

  const inputClass =
    'w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition';

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-2">
          <FlaskConical size={16} className="text-emerald-600" />
          <h2 className="text-sm font-semibold text-slate-800">
            {analiseEmEdicao
              ? `Editando análise #${analiseEmEdicao.id}`
              : 'Nova Análise de Solo (Mehlich-1 / CQFS-RS/SC)'}
          </h2>
        </div>
        {analiseEmEdicao && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <X size={14} /> Cancelar edição
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Identificação da Amostra
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Cultura <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={form.culturaId}
                onChange={(e) => setForm({ ...form, culturaId: e.target.value })}
                className={inputClass}
              >
                <option value="">Selecione uma cultura...</option>
                {opcoesCultura.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome}
                    {c.grupoCultura ? ` (${c.grupoCultura})` : ''}
                  </option>
                ))}
              </select>
              {errosCampo.culturaId && (
                <p className="text-xs text-red-600 mt-1">{errosCampo.culturaId}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Produtor
              </label>
              <input
                type="text"
                maxLength={120}
                value={form.produtor}
                onChange={(e) => setForm({ ...form, produtor: e.target.value })}
                placeholder="Nome do produtor"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Propriedade
              </label>
              <input
                type="text"
                maxLength={120}
                value={form.propriedade}
                onChange={(e) =>
                  setForm({ ...form, propriedade: e.target.value })
                }
                placeholder="Ex.: Fazenda Boa Vista"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Talhão / Gleba
              </label>
              <input
                type="text"
                maxLength={80}
                value={form.talhao}
                onChange={(e) => setForm({ ...form, talhao: e.target.value })}
                placeholder="Ex.: Talhão 01"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Data da Coleta
              </label>
              <input
                type="date"
                value={form.dataColeta}
                onChange={(e) =>
                  setForm({ ...form, dataColeta: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Laboratório
              </label>
              <input
                type="text"
                maxLength={120}
                value={form.laboratorio}
                onChange={(e) =>
                  setForm({ ...form, laboratorio: e.target.value })
                }
                placeholder="Nome do laboratório"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Resultados do Laudo
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {labFields.map(({ key, label, step, min, max, ph }) => (
              <div key={key}>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {label} <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step={step}
                  min={min}
                  max={max}
                  required
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  placeholder={ph}
                  className={inputClass}
                />
                {errosCampo[key] && (
                  <p className="text-xs text-red-600 mt-1">{errosCampo[key]}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Observações
          </label>
          <textarea
            rows={2}
            maxLength={500}
            value={form.observacoes}
            onChange={(e) => setForm({ ...form, observacoes: e.target.value })}
            placeholder="Notas adicionais sobre a amostra ou área..."
            className={inputClass}
          />
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            type="submit"
            disabled={salvando}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition cursor-pointer disabled:opacity-60"
          >
            <Plus size={16} />
            {salvando
              ? 'Salvando...'
              : analiseEmEdicao
                ? 'Salvar Alterações'
                : 'Cadastrar Análise'}
          </button>
        </div>
      </form>
    </section>
  );
}