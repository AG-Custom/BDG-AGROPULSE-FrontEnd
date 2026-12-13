export type AgrupamentoVendasPeriodo = 'Dia' | 'Mes' | 'AnoSafra';

export type VisaoCarteiraPedidos = 'Pedido' | 'Cliente' | 'Produto';

export interface VendasPorPeriodoParams {
  de?: string;
  ate?: string;
  anoSafra?: string;
  agrupamento?: AgrupamentoVendasPeriodo;
  vendedorUsuarioId?: string;
  clienteId?: string;
  produtoId?: string;
  categoriaProdutoId?: string;
}

export interface VendasPorCondicaoPagamentoParams {
  de?: string;
  ate?: string;
  anoSafra?: string;
}

export interface CarteiraPedidosParams {
  de?: string;
  ate?: string;
  anoSafra?: string;
  visao?: VisaoCarteiraPedidos;
  clienteId?: string;
  vendedorUsuarioId?: string;
}

export interface VendaPeriodoLinhaDto {
  periodo: string;
  quantidadeVendas: number;
  valor: number;
  ticketMedio: number;
  quantidadeItens: number;
  quantidadePedidos: number;
  quantidadePdv: number;
  valorPedidos: number;
  valorPdv: number;
}

export interface VendasPorPeriodoDto {
  agrupamento: AgrupamentoVendasPeriodo;
  linhas: VendaPeriodoLinhaDto[];
  totais: VendaPeriodoLinhaDto;
}

export interface VendaCondicaoPagamentoLinhaDto {
  condicao: string;
  formaPagamento: string;
  quantidade: number;
  valor: number;
  percentualTotal: number;
  prazoMedioDias: number | null;
}

export interface VendasPorCondicaoPagamentoDto {
  linhas: VendaCondicaoPagamentoLinhaDto[];
  quantidadeTotal: number;
  valorTotal: number;
  prazoMedioDias: number | null;
}

export interface CarteiraPedidoLinhaDto {
  pedidoId: string;
  numero: number;
  clienteId: string;
  clienteNome: string | null;
  vendedorUsuarioId: string;
  vendedorNome: string | null;
  statusPedido: string;
  aprovadoEm: string | null;
  faturadoEm: string | null;
  diasEmCarteira: number;
  faixaIdade: string;
  statusExpedicao: string;
  valor: number;
}

export interface CarteiraClienteLinhaDto {
  clienteId: string;
  clienteNome: string | null;
  quantidadePedidos: number;
  valor: number;
  maiorIdadeDias: number;
}

export interface CarteiraProdutoLinhaDto {
  produtoId: string;
  produtoCodigo: string | null;
  produtoDescricao: string | null;
  quantidadePedidos: number;
  quantidade: number;
  valor: number;
}

export interface CarteiraFaixaIdadeDto {
  faixa: string;
  quantidadePedidos: number;
  valor: number;
}

export interface CarteiraPedidosDto {
  visao: VisaoCarteiraPedidos;
  pedidos: CarteiraPedidoLinhaDto[];
  clientes: CarteiraClienteLinhaDto[];
  produtos: CarteiraProdutoLinhaDto[];
  faixas: CarteiraFaixaIdadeDto[];
  quantidadePedidos: number;
  valorTotal: number;
  idadeMediaDias: number;
}
