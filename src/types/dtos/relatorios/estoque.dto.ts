export type SituacaoCoberturaEstoque = 'Ruptura' | 'Critica' | 'Adequada' | 'Excesso' | 'SemGiro';

export type FaixaProdutoParado = 'Ate180Dias' | 'De181a365Dias' | 'Acima365Dias';

export interface EstoqueValorizadoParams {
  categoriaProdutoId?: string;
  produtoId?: string;
  galpaoId?: string;
  porLote?: boolean;
}

export interface EstoqueValorizadoItemDto {
  produtoId: string;
  produtoCodigo: string | null;
  produtoDescricao: string | null;
  categoriaNome: string | null;
  galpaoNome: string | null;
  loteId: string | null;
  numeroLote: string | null;
  saldo: number;
  cmp: number | null;
  valorCmp: number | null;
  custoReposicao: number | null;
  dataCustoReposicao: string | null;
  valorReposicao: number | null;
  custoLote: number | null;
  precoVenda: number;
  valorPrecoVenda: number;
}

export interface EstoqueValorizadoDto {
  verCustos: boolean;
  porLote: boolean;
  totalValorCmp: number | null;
  totalValorReposicao: number | null;
  totalValorPrecoVenda: number;
  itens: EstoqueValorizadoItemDto[];
}

export interface CoberturaEstoqueItemDto {
  produtoId: string;
  produtoCodigo: string | null;
  produtoDescricao: string | null;
  saidasPeriodo: number;
  consumoMedioDiario: number;
  saldo: number;
  coberturaDias: number | null;
  giro: number;
  situacao: SituacaoCoberturaEstoque;
}

export interface CoberturaEstoqueDto {
  de: string;
  ate: string;
  diasPeriodo: number;
  coberturaCriticaDias: number;
  coberturaExcessoDias: number;
  itens: CoberturaEstoqueItemDto[];
}

export interface ProdutosParadosParams {
  diasSemSaida?: number;
}

export interface ProdutoParadoItemDto {
  produtoId: string;
  produtoCodigo: string | null;
  produtoDescricao: string | null;
  ultimaSaida: string | null;
  nuncaSaiu: boolean;
  diasParado: number;
  saldo: number;
  cmp: number | null;
  capitalEmpatado: number | null;
  faixa: FaixaProdutoParado;
}

export interface ProdutosParadosDto {
  verCustos: boolean;
  diasSemSaida: number;
  totalCapitalEmpatado: number | null;
  itens: ProdutoParadoItemDto[];
}

export interface InventarioDivergenciaItemDto {
  produtoId: string;
  produtoCodigo: string | null;
  produtoDescricao: string | null;
  numeroLote: string | null;
  quantidadeSistema: number;
  quantidadeContada: number;
  diferenca: number;
  custo: number | null;
  valorDivergencia: number | null;
}

export interface AcuracidadeInventarioItemDto {
  inventarioId: string;
  categoriaNome: string | null;
  iniciadoEm: string;
  concluidoEm: string;
  itensContados: number;
  itensDivergentes: number;
  acuracidadePercentual: number | null;
  valorDivergenciaPositiva: number | null;
  valorDivergenciaNegativa: number | null;
  valorDivergenciaLiquida: number | null;
  divergencias: InventarioDivergenciaItemDto[];
}

export interface AcuracidadeInventarioDto {
  verCustos: boolean;
  quantidadeInventarios: number;
  itensContados: number;
  itensDivergentes: number;
  acuracidadePercentual: number | null;
  valorDivergenciaPositiva: number | null;
  valorDivergenciaNegativa: number | null;
  valorDivergenciaLiquida: number | null;
  inventarios: AcuracidadeInventarioItemDto[];
}
