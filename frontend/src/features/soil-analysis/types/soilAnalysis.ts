export interface SoilAnalysis {
  id: number;
  culturaId: number;
  culturaNome: string;
  grupoCultura: string | null;
  produtor: string | null;
  propriedade: string | null;
  talhao: string | null;
  dataColeta: string | null;
  laboratorio: string | null;
  observacoes: string | null;
  phAgua: number;
  indiceSmp: number;
  materiaOrganica: number;
  argila: number;
  fosforoP: number;
  potassioK: number;
  calcioCa: number;
  magnesioMg: number;
  aluminioAl: number;
  createdAt: string;
  updatedAt: string;
}

export interface SoilAnalysisRequest {
  culturaId: number;
  produtor?: string;
  propriedade?: string;
  talhao?: string;
  dataColeta?: string;
  laboratorio?: string;
  observacoes?: string;
  phAgua: number;
  indiceSmp: number;
  materiaOrganica: number;
  argila: number;
  fosforoP: number;
  potassioK: number;
  calcioCa: number;
  magnesioMg: number;
  aluminioAl: number;
}

export interface CommercialFertilizersResponse {
  ureiaKgHa: number;
  mapKgHa: number;
  nFornecidoPeloMap: number;
  ureiaDescontandoMap: number;
  sfsKgHa: number;
  kclKgHa: number;
}

export interface SoilInterpretationResponse {
  analiseId: number;
  culturaNome: string;
  prntUtilizado: number;
  phReferencia: string;
  classeArgila: string;
  classeMateriaOrganica: string;
  classeFosforo: string;
  classePotassio: string;
  somaBases: number;
  ctcEfetiva: number;
  necessidadeCalcarioPrnt100: number;
  calcarioRecomendado: number;
  recomendacaoN: number;
  recomendacaoP2O5: number;
  recomendacaoK2O: number;
  fertilizantesComerciais: CommercialFertilizersResponse;
  observacoesTecnicas: string[];
}