export type DirecaoFiscal = 'Entrada' | 'Saida';

export type DimensaoIsencaoIcms = 'Cst' | 'Cfop' | 'Ncm';

export type CategoriaBeneficioIcms =
  | 'Isencao'
  | 'NaoTributada'
  | 'Suspensao'
  | 'Diferimento'
  | 'ReducaoBase'
  | 'IsentaComSubstituicao'
  | 'Outras';

export type RelatorioFiscalCompetenciaParams = {
  competenciaInicio?: string;
  competenciaFim?: string;
};

export type IsencoesReducoesIcmsParams = RelatorioFiscalCompetenciaParams & {
  direcao?: DirecaoFiscal;
  dimensao?: DimensaoIsencaoIcms;
};

export interface IsencaoReducaoIcmsItemDto {
  chave: string;
  descricao: string;
  categoria: CategoriaBeneficioIcms | null;
  quantidadeItens: number;
  quantidadeDocumentos: number;
  valorContabil: number;
  baseTributada: number;
  baseIsentaOuReduzida: number;
  baseCheiaEstimada: number;
  icmsDesoneradoInformado: number;
  icmsDesoneradoEstimado: number;
  icmsDesoneradoTotal: number;
  estimado: boolean;
}

export interface IsencoesReducoesIcmsDto {
  competenciaInicio: string;
  competenciaFim: string;
  dimensao: DimensaoIsencaoIcms;
  direcao: DirecaoFiscal | null;
  quantidadeItens: number;
  quantidadeDocumentos: number;
  valorContabil: number;
  baseIsentaOuReduzida: number;
  icmsDesoneradoInformado: number;
  icmsDesoneradoEstimado: number;
  itens: IsencaoReducaoIcmsItemDto[];
}

export interface DifalStItemDto {
  competencia: string;
  uf: string;
  difalEntradasBase: number;
  difalEntradasValor: number;
  difalSaidasBase: number;
  difalSaidasValor: number;
  stSaidasBase: number;
  stSaidasValor: number;
  stEntradasBase: number;
  stEntradasValor: number;
  quantidadeDocumentos: number;
}

export interface DifalStDto {
  competenciaInicio: string;
  competenciaFim: string;
  difalEntradasValor: number;
  difalSaidasValor: number;
  stSaidasValor: number;
  stEntradasValor: number;
  quantidadeDocumentos: number;
  itens: DifalStItemDto[];
}

export type TributoContribuicao = 'Pis' | 'Cofins';

export interface PisCofinsItemDto {
  competencia: string;
  tributo: TributoContribuicao;
  tipo: 'Debito' | 'Credito';
  cst: string;
  base: number;
  aliquota: number;
  valor: number;
  quantidadeItens: number;
  quantidadeDocumentos: number;
  estimado: boolean;
}

export interface PisCofinsSaldoDto {
  competencia: string;
  tributo: TributoContribuicao;
  debitos: number;
  creditos: number;
  saldoEstimado: number;
  saldoARecolher: number;
  saldoCredor: number;
}

export interface PisCofinsPeriodoDto {
  competenciaInicio: string;
  competenciaFim: string;
  regime: 'NaoCumulativo' | 'Cumulativo';
  perfilConfigurado: boolean;
  avisos: string[];
  saldos: PisCofinsSaldoDto[];
  itens: PisCofinsItemDto[];
}
