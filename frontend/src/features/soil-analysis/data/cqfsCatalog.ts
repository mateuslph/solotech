export type GrupoCqfs =
  | 'GRAOS'
  | 'PASTAGENS'
  | 'FRUTIFERAS'
  | 'HORTALICAS'
  | 'FLORESTAIS_INDUSTRIAIS';

export type CultivoNumero = 1 | 2;
export type ClasseDisponibilidade =
  | 'Muito Baixo'
  | 'Baixo'
  | 'Médio'
  | 'Alto'
  | 'Muito Alto';

export interface CulturaCqfs {
  id: string;
  nome: string;
  grupo: GrupoCqfs;
  grupoLabel: string;
  phAlvo: number;
  unidadeRendimento: 't/ha' | 'sc/ha' | 'm³/ha';
  rendimentoPadrao: number;
  fbn: boolean; // Fixação biológica de N (ex.: Soja, Feijão)
  arrozIrrigado?: boolean;
  /** kg de P2O5 exportados por tonelada (ou unidade base) de produto colhido */
  exportacaoP2O5PorT: number;
  /** kg de K2O exportados por tonelada (ou unidade base) de produto colhido */
  exportacaoK2O5PorT: number;
  /** Dose de N de referência (kg/ha) para expectativa padrão */
  nBase: number;
  notaTecnica?: string;
}

export const CULTURAS_CQFS: CulturaCqfs[] = [
  // === GRÃOS ===
  {
    id: 'soja',
    nome: 'Soja',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 3.6,
    fbn: true,
    exportacaoP2O5PorT: 15,
    exportacaoK2O5PorT: 25,
    nBase: 0,
    notaTecnica: 'Leguminosa: dispensa N mineral quando há inoculação eficiente (FBN).',
  },
  {
    id: 'milho',
    nome: 'Milho',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 9.0,
    fbn: false,
    exportacaoP2O5PorT: 15,
    exportacaoK2O5PorT: 10,
    nBase: 140,
    notaTecnica: 'Parcelar o N em base + cobertura (V4–V6).',
  },
  {
    id: 'milho-silagem',
    nome: 'Milho Silagem',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 16.0,
    fbn: false,
    exportacaoP2O5PorT: 10,
    exportacaoK2O5PorT: 22,
    nBase: 160,
    notaTecnica: 'Alta exportação de K₂O pela colheita da planta inteira.',
  },
  {
    id: 'arroz-irrigado',
    nome: 'Arroz Irrigado (Alagado)',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 5.5,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 8.5,
    fbn: false,
    arrozIrrigado: true,
    exportacaoP2O5PorT: 12,
    exportacaoK2O5PorT: 15,
    nBase: 130,
    notaTecnica:
      'Tabela específica para solos alagados: pH alvo 5,5 e maior disponibilidade natural de P sob inundação.',
  },
  {
    id: 'arroz-sequeiro',
    nome: 'Arroz de Sequeiro (Terras Altas)',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 4.5,
    fbn: false,
    arrozIrrigado: false,
    exportacaoP2O5PorT: 13,
    exportacaoK2O5PorT: 16,
    nBase: 80,
    notaTecnica:
      'Tabela de terras altas (sequeiro): segue interpretação padrão de argila e pH alvo 6,0.',
  },
  {
    id: 'trigo',
    nome: 'Trigo',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 3.5,
    fbn: false,
    exportacaoP2O5PorT: 15,
    exportacaoK2O5PorT: 10,
    nBase: 80,
  },
  {
    id: 'aveia-branca',
    nome: 'Aveia Branca',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 3.0,
    fbn: false,
    exportacaoP2O5PorT: 12,
    exportacaoK2O5PorT: 10,
    nBase: 60,
  },
  {
    id: 'cevada',
    nome: 'Cevada',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 3.5,
    fbn: false,
    exportacaoP2O5PorT: 14,
    exportacaoK2O5PorT: 10,
    nBase: 70,
  },
  {
    id: 'feijao',
    nome: 'Feijão',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 2.5,
    fbn: true,
    exportacaoP2O5PorT: 15,
    exportacaoK2O5PorT: 20,
    nBase: 40,
    notaTecnica: 'Em solos com baixa M.O. pode responder a dose complementar de N.',
  },
  {
    id: 'girassol',
    nome: 'Girassol',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 2.5,
    fbn: false,
    exportacaoP2O5PorT: 18,
    exportacaoK2O5PorT: 25,
    nBase: 70,
  },
  {
    id: 'sorgo',
    nome: 'Sorgo',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 6.0,
    fbn: false,
    exportacaoP2O5PorT: 14,
    exportacaoK2O5PorT: 10,
    nBase: 100,
  },
  {
    id: 'canola',
    nome: 'Canola',
    grupo: 'GRAOS',
    grupoLabel: 'Grãos',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 2.0,
    fbn: false,
    exportacaoP2O5PorT: 20,
    exportacaoK2O5PorT: 18,
    nBase: 80,
  },

  // === PASTAGENS ===
  {
    id: 'pastagem-perene',
    nome: 'Pastagem Perene',
    grupo: 'PASTAGENS',
    grupoLabel: 'Pastagens',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 8.0,
    fbn: false,
    exportacaoP2O5PorT: 6,
    exportacaoK2O5PorT: 15,
    nBase: 100,
  },
  {
    id: 'alfafa',
    nome: 'Alfafa',
    grupo: 'PASTAGENS',
    grupoLabel: 'Pastagens',
    phAlvo: 6.5,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 10.0,
    fbn: true,
    exportacaoP2O5PorT: 8,
    exportacaoK2O5PorT: 25,
    nBase: 0,
    notaTecnica: 'Exige pH mais elevado (6,5) para máxima nodulação e persistência.',
  },
  {
    id: 'aveia-azevem',
    nome: 'Aveia / Azevém (Forragem)',
    grupo: 'PASTAGENS',
    grupoLabel: 'Pastagens',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 6.0,
    fbn: false,
    exportacaoP2O5PorT: 6,
    exportacaoK2O5PorT: 18,
    nBase: 120,
  },

  // === FRUTÍFERAS (CQFS-RS/SC) ===
  {
    id: 'videira',
    nome: 'Videira (Uva)',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 18.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 4.5,
    nBase: 40,
  },
  {
    id: 'maca',
    nome: 'Maçã',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 35.0,
    fbn: false,
    exportacaoP2O5PorT: 0.8,
    exportacaoK2O5PorT: 2.5,
    nBase: 50,
  },
  {
    id: 'pera',
    nome: 'Pêra',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 25.0,
    fbn: false,
    exportacaoP2O5PorT: 0.8,
    exportacaoK2O5PorT: 2.2,
    nBase: 50,
  },
  {
    id: 'pessego',
    nome: 'Pêssego / Nectarina',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 20.0,
    fbn: false,
    exportacaoP2O5PorT: 1.2,
    exportacaoK2O5PorT: 3.5,
    nBase: 60,
  },
  {
    id: 'ameixa',
    nome: 'Ameixa',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 18.0,
    fbn: false,
    exportacaoP2O5PorT: 1.2,
    exportacaoK2O5PorT: 3.2,
    nBase: 60,
  },
  {
    id: 'citros',
    nome: 'Citros (Laranja / Bergamota / Limão)',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 25.0,
    fbn: false,
    exportacaoP2O5PorT: 1.0,
    exportacaoK2O5PorT: 3.0,
    nBase: 90,
  },
  {
    id: 'caqui',
    nome: 'Caqui',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 20.0,
    fbn: false,
    exportacaoP2O5PorT: 1.0,
    exportacaoK2O5PorT: 3.0,
    nBase: 55,
  },
  {
    id: 'kiwi',
    nome: 'Kiwi',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 20.0,
    fbn: false,
    exportacaoP2O5PorT: 1.4,
    exportacaoK2O5PorT: 4.0,
    nBase: 70,
  },
  {
    id: 'banana',
    nome: 'Banana',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 30.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 6.5,
    nBase: 140,
  },
  {
    id: 'morango',
    nome: 'Morango',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 25.0,
    fbn: false,
    exportacaoP2O5PorT: 2.0,
    exportacaoK2O5PorT: 4.5,
    nBase: 100,
  },
  {
    id: 'mirtilo',
    nome: 'Mirtilo',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 5.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 8.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 3.0,
    nBase: 60,
    notaTecnica: 'Espécie acidófila: manter pH entre 4,5 e 5,2.',
  },
  {
    id: 'oliveira',
    nome: 'Oliveira',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 10.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 5.0,
    nBase: 60,
  },
  {
    id: 'nogueira-peca',
    nome: 'Nogueira-pecã',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 2.0,
    fbn: false,
    exportacaoP2O5PorT: 4.0,
    exportacaoK2O5PorT: 8.0,
    nBase: 80,
  },
  {
    id: 'figueira',
    nome: 'Figueira',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 12.0,
    fbn: false,
    exportacaoP2O5PorT: 1.2,
    exportacaoK2O5PorT: 3.5,
    nBase: 60,
  },
  {
    id: 'abacate',
    nome: 'Abacate',
    grupo: 'FRUTIFERAS',
    grupoLabel: 'Frutíferas',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 15.0,
    fbn: false,
    exportacaoP2O5PorT: 1.2,
    exportacaoK2O5PorT: 4.0,
    nBase: 80,
  },

  // === HORTALIÇAS ===
  {
    id: 'batata',
    nome: 'Batata',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 5.5,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 30.0,
    fbn: false,
    exportacaoP2O5PorT: 2.0,
    exportacaoK2O5PorT: 6.0,
    nBase: 140,
  },
  {
    id: 'tomate',
    nome: 'Tomate',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 60.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 4.0,
    nBase: 160,
  },
  {
    id: 'cebola',
    nome: 'Cebola',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 35.0,
    fbn: false,
    exportacaoP2O5PorT: 2.0,
    exportacaoK2O5PorT: 4.0,
    nBase: 120,
  },
  {
    id: 'alho',
    nome: 'Alho',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 12.0,
    fbn: false,
    exportacaoP2O5PorT: 4.0,
    exportacaoK2O5PorT: 6.0,
    nBase: 130,
  },
  {
    id: 'cenoura',
    nome: 'Cenoura',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 40.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 4.5,
    nBase: 100,
  },
  {
    id: 'brassicas',
    nome: 'Repolho / Brócolis / Couve-flor',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 40.0,
    fbn: false,
    exportacaoP2O5PorT: 1.8,
    exportacaoK2O5PorT: 4.2,
    nBase: 150,
  },
  {
    id: 'alface',
    nome: 'Alface',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 25.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 4.5,
    nBase: 110,
  },
  {
    id: 'melancia-melao',
    nome: 'Melancia / Melão',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 30.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 4.0,
    nBase: 100,
  },
  {
    id: 'abobora-moranga',
    nome: 'Abóbora / Moranga',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 20.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 4.0,
    nBase: 80,
  },
  {
    id: 'pimentao',
    nome: 'Pimentão',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 30.0,
    fbn: false,
    exportacaoP2O5PorT: 1.8,
    exportacaoK2O5PorT: 4.5,
    nBase: 140,
  },
  {
    id: 'beterraba',
    nome: 'Beterraba',
    grupo: 'HORTALICAS',
    grupoLabel: 'Hortaliças',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 35.0,
    fbn: false,
    exportacaoP2O5PorT: 1.6,
    exportacaoK2O5PorT: 5.0,
    nBase: 110,
  },

  // === FLORESTAIS / INDUSTRIAIS ===
  {
    id: 'eucalipto',
    nome: 'Eucalipto',
    grupo: 'FLORESTAIS_INDUSTRIAIS',
    grupoLabel: 'Florestais / Industriais',
    phAlvo: 5.5,
    unidadeRendimento: 'm³/ha',
    rendimentoPadrao: 40.0,
    fbn: false,
    exportacaoP2O5PorT: 0.5,
    exportacaoK2O5PorT: 1.5,
    nBase: 50,
  },
  {
    id: 'pinus',
    nome: 'Pinus',
    grupo: 'FLORESTAIS_INDUSTRIAIS',
    grupoLabel: 'Florestais / Industriais',
    phAlvo: 5.5,
    unidadeRendimento: 'm³/ha',
    rendimentoPadrao: 30.0,
    fbn: false,
    exportacaoP2O5PorT: 0.4,
    exportacaoK2O5PorT: 1.0,
    nBase: 30,
  },
  {
    id: 'erva-mate',
    nome: 'Erva-mate',
    grupo: 'FLORESTAIS_INDUSTRIAIS',
    grupoLabel: 'Florestais / Industriais',
    phAlvo: 5.5,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 12.0,
    fbn: false,
    exportacaoP2O5PorT: 2.0,
    exportacaoK2O5PorT: 7.0,
    nBase: 90,
  },
  {
    id: 'cana-acucar',
    nome: 'Cana-de-açúcar',
    grupo: 'FLORESTAIS_INDUSTRIAIS',
    grupoLabel: 'Florestais / Industriais',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 80.0,
    fbn: false,
    exportacaoP2O5PorT: 0.6,
    exportacaoK2O5PorT: 1.8,
    nBase: 100,
  },
  {
    id: 'fumo',
    nome: 'Fumo (Tabaco)',
    grupo: 'FLORESTAIS_INDUSTRIAIS',
    grupoLabel: 'Florestais / Industriais',
    phAlvo: 5.8,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 2.5,
    fbn: false,
    exportacaoP2O5PorT: 12,
    exportacaoK2O5PorT: 40,
    nBase: 80,
  },
  {
    id: 'mandioca',
    nome: 'Mandioca',
    grupo: 'FLORESTAIS_INDUSTRIAIS',
    grupoLabel: 'Florestais / Industriais',
    phAlvo: 6.0,
    unidadeRendimento: 't/ha',
    rendimentoPadrao: 20.0,
    fbn: false,
    exportacaoP2O5PorT: 1.5,
    exportacaoK2O5PorT: 4.5,
    nBase: 40,
  },
];

export interface ResultadoDecompostoCqfs {
  classeFosforo: ClasseDisponibilidade;
  classePotassio: ClasseDisponibilidade;
  correcaoP: number;
  correcaoK: number;
  reposicaoP: number;
  reposicaoK: number;
  manutencaoP: number;
  manutencaoK: number;
  totalP2O5: number;
  totalK2O: number;
  totalN: number;
}

/**
 * Classifica P (mg/dm³ - Mehlich-1) considerando a diferença entre
 * Arroz Irrigado (alagado) e culturas de sequeiro (4 classes de argila).
 */
export function classificarFosforoCqfs(
  fosforoP: number,
  argila: number,
  arrozIrrigado = false
): ClasseDisponibilidade {
  if (arrozIrrigado) {
    if (fosforoP <= 2.0) return 'Muito Baixo';
    if (fosforoP <= 4.0) return 'Baixo';
    if (fosforoP <= 6.0) return 'Médio';
    if (fosforoP <= 12.0) return 'Alto';
    return 'Muito Alto';
  }

  // Classes de Argila CQFS-RS/SC 2016: C1 (>60%), C2 (41-60%), C3 (21-40%), C4 (<=20%)
  const limites =
    argila > 60
      ? [3.0, 6.0, 9.0, 18.0]
      : argila >= 41
        ? [4.0, 8.0, 12.0, 24.0]
        : argila >= 21
          ? [6.0, 12.0, 18.0, 36.0]
          : [10.0, 20.0, 30.0, 60.0];

  if (fosforoP <= limites[0]) return 'Muito Baixo';
  if (fosforoP <= limites[1]) return 'Baixo';
  if (fosforoP <= limites[2]) return 'Médio';
  if (fosforoP <= limites[3]) return 'Alto';
  return 'Muito Alto';
}

/**
 * Classifica K (mg/dm³ - Mehlich-1) por CTC pH 7,0 (estimada quando ausente)
 * e com faixa específica para Arroz Irrigado.
 */
export function classificarPotassioCqfs(
  potassioK: number,
  ctcEstimada: number,
  arrozIrrigado = false
): ClasseDisponibilidade {
  if (arrozIrrigado) {
    if (potassioK <= 20) return 'Muito Baixo';
    if (potassioK <= 40) return 'Baixo';
    if (potassioK <= 60) return 'Médio';
    if (potassioK <= 120) return 'Alto';
    return 'Muito Alto';
  }

  const limites =
    ctcEstimada <= 7.5
      ? [20, 40, 60, 120]
      : ctcEstimada <= 15
        ? [30, 60, 90, 180]
        : ctcEstimada <= 30
          ? [40, 80, 120, 240]
          : [45, 90, 135, 270];

  if (potassioK <= limites[0]) return 'Muito Baixo';
  if (potassioK <= limites[1]) return 'Baixo';
  if (potassioK <= limites[2]) return 'Médio';
  if (potassioK <= limites[3]) return 'Alto';
  return 'Muito Alto';
}

/**
 * Decompõe a recomendação de P e K em:
 * - Adubação de Correção (1º ou 2º cultivo após a análise)
 * - Adubação de Reposição (exportação × expectativa de rendimento)
 * - Adubação de Manutenção (quando solo já está Alto)
 */
export function calcularAdubacaoDecomposta(
  cultura: CulturaCqfs,
  fosforoP: number,
  potassioK: number,
  argila: number,
  ctcEstimada: number,
  expectativaRendimento: number,
  cultivo: CultivoNumero
): ResultadoDecompostoCqfs {
  const classeFosforo = classificarFosforoCqfs(
    fosforoP,
    argila,
    cultura.arrozIrrigado
  );
  const classePotassio = classificarPotassioCqfs(
    potassioK,
    ctcEstimada,
    cultura.arrozIrrigado
  );

  // Fração da correção: no 1º cultivo aplica-se 100% (ou 60% se muito alta)
  // e no 2º cultivo o restante / manutenção de transição.
  const fatorParcela = cultivo === 1 ? 1.0 : 0.5;

  const correcaoBaseP: Record<ClasseDisponibilidade, number> = {
    'Muito Baixo': 160,
    Baixo: 80,
    Médio: 40,
    Alto: 0,
    'Muito Alto': 0,
  };

  const correcaoBaseK: Record<ClasseDisponibilidade, number> = {
    'Muito Baixo': 120,
    Baixo: 60,
    Médio: 30,
    Alto: 0,
    'Muito Alto': 0,
  };

  const correcaoP =
    classeFosforo === 'Alto' || classeFosforo === 'Muito Alto'
      ? 0
      : Math.round(correcaoBaseP[classeFosforo] * fatorParcela);

  const correcaoK =
    classePotassio === 'Alto' || classePotassio === 'Muito Alto'
      ? 0
      : Math.round(correcaoBaseK[classePotassio] * fatorParcela);

  const reposicaoP = Math.round(
    expectativaRendimento * cultura.exportacaoP2O5PorT
  );
  const reposicaoK = Math.round(
    expectativaRendimento * cultura.exportacaoK2O5PorT
  );

  const manutencaoP =
    classeFosforo === 'Alto'
      ? Math.round(reposicaoP * 0.25)
      : 0;
  const manutencaoK =
    classePotassio === 'Alto'
      ? Math.round(reposicaoK * 0.25)
      : 0;

  // Em solo Muito Alto não há correção nem manutenção, apenas reposição se desejado (ou 0)
  const totalP2O5 =
    classeFosforo === 'Muito Alto'
      ? 0
      : correcaoP + reposicaoP + manutencaoP;
  const totalK2O =
    classePotassio === 'Muito Alto'
      ? 0
      : correcaoK + reposicaoK + manutencaoK;

  // N escalona proporcionalmente à expectativa de rendimento (exceto FBN)
  const fatorRendimento =
    cultura.rendimentoPadrao > 0
      ? expectativaRendimento / cultura.rendimentoPadrao
      : 1;
  const totalN = cultura.fbn
    ? 0
    : Math.max(0, Math.round(cultura.nBase * fatorRendimento));

  return {
    classeFosforo,
    classePotassio,
    correcaoP,
    correcaoK,
    reposicaoP,
    reposicaoK,
    manutencaoP,
    manutencaoK,
    totalP2O5,
    totalK2O,
    totalN,
  };
}