import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type {
  CarteiraPedidosDto,
  CarteiraPedidosParams,
  VendasPorCondicaoPagamentoDto,
  VendasPorCondicaoPagamentoParams,
  VendasPorPeriodoDto,
  VendasPorPeriodoParams,
} from 'types/dtos/relatorios/vendas.dto';

const BASE = '/relatorios/vendas';

export const relatorioVendasService = {
  vendasPorPeriodo(params?: VendasPorPeriodoParams): Promise<VendasPorPeriodoDto> {
    return api
      .get<VendasPorPeriodoDto>(`${BASE}/vendas-por-periodo`, { params })
      .then((r) => r.data);
  },

  exportarVendasPorPeriodo(
    formato: ExportacaoFormatoValor,
    params?: VendasPorPeriodoParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/vendas-por-periodo`, formato, { ...params });
  },

  vendasPorCondicaoPagamento(
    params?: VendasPorCondicaoPagamentoParams,
  ): Promise<VendasPorCondicaoPagamentoDto> {
    return api
      .get<VendasPorCondicaoPagamentoDto>(`${BASE}/vendas-por-condicao-pagamento`, { params })
      .then((r) => r.data);
  },

  exportarVendasPorCondicaoPagamento(
    formato: ExportacaoFormatoValor,
    params?: VendasPorCondicaoPagamentoParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/vendas-por-condicao-pagamento`, formato, { ...params });
  },

  carteiraPedidos(params?: CarteiraPedidosParams): Promise<CarteiraPedidosDto> {
    return api
      .get<CarteiraPedidosDto>(`${BASE}/carteira-pedidos`, { params })
      .then((r) => r.data);
  },

  exportarCarteiraPedidos(
    formato: ExportacaoFormatoValor,
    params?: CarteiraPedidosParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/carteira-pedidos`, formato, { ...params });
  },
};
