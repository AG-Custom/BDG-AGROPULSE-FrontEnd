import type { ParamsPeriodoRelatorio } from 'utils/relatorios';

export interface AgingPagarFaixaDto {
  chave: string;
  rotulo: string;
  vencida: boolean;
  quantidade: number;
  valor: number;
  percentual: number;
}

export interface AgingPagarFornecedorDto {
  fornecedorId: string | null;
  fornecedor: string;
  quantidade: number;
  total: number;
  valoresPorFaixa: number[];
}

export interface AgingPagarDto {
  dataBase: string;
  faixas: AgingPagarFaixaDto[];
  fornecedores: AgingPagarFornecedorDto[];
  totalQuantidade: number;
  totalValor: number;
  totalAVencer: number;
  totalVencido: number;
}

export interface AgingPagarParams {
  dataBase?: string;
  fornecedorId?: string;
}

export interface CicloFinanceiroDto {
  de: string;
  ate: string;
  diasPeriodo: number;
  quantidadeReceber: number;
  quantidadePagar: number;
  pmrPrevistoDias: number | null;
  pmrRealizadoDias: number | null;
  pmpPrevistoDias: number | null;
  pmpRealizadoDias: number | null;
  estoqueMedioValor: number | null;
  cmvPeriodo: number | null;
  pmeDias: number | null;
  cicloOperacionalDias: number | null;
  cicloFinanceiroDias: number | null;
  descasamentoDias: number | null;
  verCustos: boolean;
}

export type CicloFinanceiroParams = ParamsPeriodoRelatorio;

export interface RecebimentoFormaDto {
  chave: string;
  rotulo: string;
  compensacao: boolean;
  quantidade: number;
  valor: number;
  juros: number;
  multa: number;
  desconto: number;
  percentual: number;
}

export interface RecebimentoMesDto {
  mes: string;
  quantidade: number;
  total: number;
  formas: RecebimentoFormaDto[];
}

export interface RecebimentosPorFormaDto {
  de: string;
  ate: string;
  formas: RecebimentoFormaDto[];
  meses: RecebimentoMesDto[];
  totalQuantidade: number;
  totalValor: number;
  totalJuros: number;
  totalMulta: number;
  totalDesconto: number;
}

export interface RecebimentosPorFormaParams extends ParamsPeriodoRelatorio {
  agruparPorMes?: boolean;
}

export interface CurvaVencimentoMesDto {
  mes: string;
  vencidos: boolean;
  quantidadeReceber: number;
  valorReceber: number;
  percentual: number;
  acumulado: number;
  pico: boolean;
  quantidadePagar: number;
  valorPagar: number;
  descasamento: number;
}

export interface CurvaVencimentosDto {
  dataBase: string;
  meses: number;
  incluiPagar: boolean;
  percentualPico: number;
  itens: CurvaVencimentoMesDto[];
  totalQuantidadeReceber: number;
  totalReceber: number;
  totalPagar: number;
  aposHorizonteQuantidade: number;
  aposHorizonteValor: number;
}

export interface CurvaVencimentosParams {
  meses?: number;
  incluirPagar?: boolean;
}

export interface GarantiaCprItemDto {
  origem: 'Garantia' | 'Cpr';
  id: string;
  tipo: string;
  numero: string | null;
  clienteId: string;
  cliente: string;
  emitente: string | null;
  valor: number;
  saldo: number | null;
  vencimento: string | null;
  situacao: string;
  diasParaVencer: number | null;
  faixa: string;
  faixaRotulo: string;
}

export interface GarantiaCprFaixaDto {
  chave: string;
  rotulo: string;
  quantidade: number;
  valor: number;
}

export interface GarantiasCprsDto {
  dataBase: string;
  itens: GarantiaCprItemDto[];
  faixas: GarantiaCprFaixaDto[];
  totalQuantidade: number;
  totalValor: number;
}

export interface GarantiasCprsParams {
  clienteId?: string;
  tipo?: 'garantia' | 'cpr';
}
