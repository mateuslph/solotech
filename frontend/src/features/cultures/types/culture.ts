export interface Culture {
  id: number;
  nome: string;
  grupoCultura: string | null;
  ativa: boolean;
  validadaNoManual: boolean;
  referenciaManual: string | null;
}

export interface CultureRequest {
  nome: string;
  grupoCultura?: string;
  validadaNoManual: boolean;
  referenciaManual?: string;
}

export type StatusFiltro = 'TODAS' | 'VALIDADAS' | 'PENDENTES';
