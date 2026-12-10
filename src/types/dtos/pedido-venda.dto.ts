import type { FormaPagamentoValor, OrigemVendaValor, PedidoVendaStatusValor, ExportacaoPedidoFormatoValor } from 'constants/enums';
import type { TravaAprovacaoDto } from 'types/dtos/aprovacao.dto';

export interface PedidoVendaItemDto {
  id: string;
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
  descontoPercentual: number;
  comissaoPercentual: number;
  valorComissao: number;
  subtotal: number;
}

export interface PedidoVendaResumoDto {
  id: string;
  numero: number;
  empresaId: string;
  unidadeId: string;
  clienteId: string;
  vendedorUsuarioId: string;
  condicaoPagamentoId: string | null;
  formaPagamento: FormaPagamentoValor;
  numeroParcelas: number;
  intervaloDias: number;
  valorTotal: number;
  status: PedidoVendaStatusValor;
  dataExpiracao: string | null;
  estoqueBaixado: boolean;
  observacao: string | null;
  tabelaPrecoId?: string | null;
  contratoId?: string | null;
  createdAt: string;
}

export interface PedidoVendaDto extends PedidoVendaResumoDto {
  motivoRecusa: string | null;
  recusadoPorUsuarioId: string | null;
  aprovadoEm: string | null;
  recusadoEm: string | null;
  expiradoEm: string | null;
  faturadoEm: string | null;
  motivoCancelamento: string | null;
  canceladoPorUsuarioId: string | null;
  canceladoEm: string | null;
  itens: PedidoVendaItemDto[];
  travas?: TravaAprovacaoDto[];
}

export interface PedidoVendaItemPayload {
  produtoId: string;
  quantidade: number;
  precoUnitario?: number | null;
  descontoPercentual?: number;
}

export interface CriarPedidoVendaPayload {
  clienteId: string;
  vendedorUsuarioId?: string | null;
  formaPagamento: FormaPagamentoValor;
  numeroParcelas?: number | null;
  observacao?: string | null;
  tabelaPrecoId?: string | null;
  contratoId?: string | null;
  itens: PedidoVendaItemPayload[];
}

export type EditarPedidoVendaPayload = CriarPedidoVendaPayload;

export interface RecusarPedidoVendaPayload {
  motivo?: string | null;
}

export interface CancelarPedidoVendaPayload {
  motivo: string;
}

export interface PedidoVendaItemFormModel {
  chave: string;
  produtoId: string;
  quantidade: string;
  precoUnitario: string;
  descontoPercentual: string;
}

export interface PedidoVendaFormModel {
  clienteId: string;
  vendedorUsuarioId: string;
  formaPagamento: FormaPagamentoValor | '';
  numeroParcelas: string;
  observacao: string;
  tabelaPrecoId: string;
  contratoId: string;
  itens: PedidoVendaItemFormModel[];
}

export interface VendaConsolidadaDto {
  origem: OrigemVendaValor;
  id: string;
  numero: number;
  clienteId: string | null;
  clienteNome: string | null;
  vendedorUsuarioId: string | null;
  valorTotal: number;
  status: string;
  createdAt: string;
  dataExpiracao: string | null;
}

export interface ListarVendasParams {
  de?: string;
  ate?: string;
  clienteId?: string;
  origem?: OrigemVendaValor;
  status?: string;
  vendedorId?: string;
}

export interface ListarPedidosVendaParams {
  de?: string;
  ate?: string;
  clienteId?: string;
  status?: PedidoVendaStatusValor;
  vendedorId?: string;
  exportar?: ExportacaoPedidoFormatoValor;
}

export interface SimularParcelasPedidoVendaPayload {
  formaPagamento: FormaPagamentoValor;
  valorTotal: number;
  numeroParcelas?: number | null;
}

export interface ParcelaPreviaDto {
  numero: number;
  valor: number;
  vencimento: string;
}

export interface PreviaParcelasPedidoVendaDto {
  valorPedido: number;
  acrescimo: number;
  valorTotal: number;
  numeroParcelas: number;
  intervaloDias: number;
  dataBase: string;
  parcelas: ParcelaPreviaDto[];
}
