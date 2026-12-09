import {
  PedidoCompraStatusOpcoes,
  SolicitacaoCompraStatus,
  SolicitacaoCompraStatusOpcoes,
  StatusExpedicao,
  StatusExpedicaoOpcoes,
  TipoFretePedidoCompraOpcoes,
  type StatusExpedicaoValor,
} from 'constants/enums';
import type {
  CotacaoCompraStatusValor,
  PedidoCompraStatusValor,
  SolicitacaoCompraStatusValor,
  TipoFretePedidoCompraValor,
} from 'types/dtos/compras.dto';
import type { AgroBadgeVariant } from 'utils/pedido-venda.helpers';

export function rotuloSolicitacaoCompraStatus(status: SolicitacaoCompraStatusValor): string {
  return SolicitacaoCompraStatusOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function varianteSolicitacaoCompraStatus(status: SolicitacaoCompraStatusValor): AgroBadgeVariant {
  switch (status) {
    case SolicitacaoCompraStatus.Aprovada:
    case SolicitacaoCompraStatus.Atendida:
      return 'success';
    case SolicitacaoCompraStatus.Recusada:
    case SolicitacaoCompraStatus.Cancelada:
      return 'error';
    case SolicitacaoCompraStatus.EmCotacao:
      return 'info';
    default:
      return 'warning';
  }
}

const ROTULOS_COTACAO: Record<CotacaoCompraStatusValor, string> = {
  Aberta: 'Aberta',
  Enviada: 'Enviada',
  EmResposta: 'Em resposta',
  Encerrada: 'Encerrada',
  Cancelada: 'Cancelada',
};

export function rotuloCotacaoCompraStatus(status: CotacaoCompraStatusValor): string {
  return ROTULOS_COTACAO[status] ?? status;
}

export function rotuloPedidoCompraStatus(status: PedidoCompraStatusValor): string {
  return PedidoCompraStatusOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function rotuloTipoFrete(tipo: TipoFretePedidoCompraValor | null): string {
  if (!tipo) return '—';
  return TipoFretePedidoCompraOpcoes.find((item) => item.value === tipo)?.label ?? tipo;
}

export function rotuloStatusExpedicao(status: StatusExpedicaoValor): string {
  return StatusExpedicaoOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function varianteStatusExpedicao(status: StatusExpedicaoValor): AgroBadgeVariant {
  switch (status) {
    case StatusExpedicao.Separado:
      return 'info';
    case StatusExpedicao.Expedido:
      return 'accent';
    case StatusExpedicao.Entregue:
      return 'success';
    default:
      return 'warning';
  }
}
