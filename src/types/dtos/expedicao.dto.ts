import type { PedidoVendaStatusValor, StatusExpedicaoValor } from 'constants/enums';

export interface ExpedicaoPedidoDto {
  pedidoId: string;
  numero: number;
  clienteId: string;
  clienteNome: string;
  cidade: string | null;
  uf: string | null;
  statusPedido: PedidoVendaStatusValor;
  statusExpedicao: StatusExpedicaoValor;
  aprovadoEm: string | null;
  faturadoEm: string | null;
  separadoEm: string | null;
  expedidoEm: string | null;
  entregueEm: string | null;
  quantidadeItens: number;
}

export interface RomaneioLoteDto {
  loteId: string | null;
  numeroLote: string | null;
  dataValidade: string | null;
  quantidade: number;
}

export interface RomaneioItemDto {
  produtoId: string;
  produtoCodigo: string;
  produtoDescricao: string;
  unidade: string | null;
  quantidade: number;
  lotes: RomaneioLoteDto[];
}

export interface RomaneioDto {
  pedidoId: string;
  numero: number;
  clienteId: string;
  clienteNome: string;
  endereco: string | null;
  cidade: string | null;
  uf: string | null;
  statusExpedicao: StatusExpedicaoValor;
  observacao: string | null;
  itens: RomaneioItemDto[];
}

export interface ListarExpedicaoParams {
  status?: StatusExpedicaoValor;
  incluirEntregues?: boolean;
}

export interface SepararExpedicaoPayload {
  itens: { produtoId: string; quantidade: number }[];
  observacao?: string | null;
}
