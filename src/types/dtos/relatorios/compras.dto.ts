import type { ParamsPeriodoRelatorio } from 'utils/relatorios';

export const DimensaoEntradaCompras = {
  Cfop: 'Cfop',
  Fornecedor: 'Fornecedor',
  CfopFornecedor: 'CfopFornecedor',
} as const;

export type DimensaoEntradaComprasValor =
  (typeof DimensaoEntradaCompras)[keyof typeof DimensaoEntradaCompras];

export interface LeadTimeParams extends ParamsPeriodoRelatorio {
  fornecedorId?: string;
  produtoId?: string;
  detalhe?: boolean;
}

export interface HistoricoPrecoParams extends ParamsPeriodoRelatorio {
  produtoId?: string;
  fornecedorId?: string;
}

export interface DivergenciasParams extends ParamsPeriodoRelatorio {
  fornecedorId?: string;
  tipo?: string;
}

export interface EntradasParams extends ParamsPeriodoRelatorio {
  dimensao?: DimensaoEntradaComprasValor;
}

export interface LeadTimePedidoDto {
  pedidoId: string;
  numero: number;
  dataPedido: string;
  previsaoEntrega: string | null;
  dataRecebimento: string;
  leadTimeDias: number;
  diasAtraso: number | null;
  noPrazo: boolean | null;
}

export interface LeadTimeFornecedorDto {
  fornecedorId: string;
  fornecedorNome: string;
  pedidosRecebidos: number;
  leadTimeMedioDias: number;
  leadTimeMinimoDias: number;
  leadTimeMaximoDias: number;
  pedidosComPrevisao: number;
  pedidosNoPrazo: number;
  percentualNoPrazo: number | null;
  atrasoMedioDias: number | null;
  pedidos: LeadTimePedidoDto[] | null;
}

export interface CompraPrecoDto {
  recebimentoId: string;
  data: string;
  fornecedorId: string;
  fornecedorNome: string;
  quantidade: number;
  precoUnitarioBrl: number | null;
  ptax: number | null;
  ptaxData: string | null;
  precoUnitarioUsd: number | null;
  semPtax: boolean;
}

export interface HistoricoPrecoResumoDto {
  compras: number;
  quantidadeTotal: number;
  precoMedioBrl: number | null;
  precoMedioUsd: number | null;
  variacaoBrlPercentual: number | null;
  variacaoUsdPercentual: number | null;
  comprasSemPtax: number;
}

export interface HistoricoPrecoCompraDto {
  produtoId: string;
  produtoCodigo: string;
  produtoDescricao: string;
  itens: CompraPrecoDto[];
  resumo: HistoricoPrecoResumoDto;
  verCustos: boolean;
}

export interface DivergenciaDetalheDto {
  divergenciaId: string;
  recebimentoId: string;
  numeroNota: string | null;
  serie: string | null;
  fornecedorId: string;
  fornecedorNome: string;
  dataRegistro: string;
  statusRecebimento: string;
  tipo: string;
  descricao: string;
  produtoId: string | null;
  produtoDescricao: string | null;
  quantidadeEsperada: number | null;
  quantidadeInformada: number | null;
  valorEnvolvido: number | null;
}

export interface DivergenciaAgrupadaDto {
  chave: string;
  rotulo: string;
  ocorrencias: number;
  recebimentos: number;
  valorEnvolvido: number | null;
}

export interface DivergenciasRecebimentoDto {
  totalOcorrencias: number;
  totalValorEnvolvido: number | null;
  porFornecedor: DivergenciaAgrupadaDto[];
  porTipo: DivergenciaAgrupadaDto[];
  detalhe: DivergenciaDetalheDto[];
  verCustos: boolean;
}

export interface EntradaAgrupadaDto {
  cfop: string | null;
  fornecedorDocumento: string | null;
  fornecedorNome: string | null;
  notas: number;
  valorTotal: number;
  valorIcms: number | null;
  valorIpi: number | null;
}

export interface EntradasComprasDto {
  dimensao: DimensaoEntradaComprasValor;
  totalNotas: number;
  totalValor: number;
  totalIcms: number | null;
  totalIpi: number | null;
  itens: EntradaAgrupadaDto[];
}
