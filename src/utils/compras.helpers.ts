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
import { varianteStatus, type AgroBadgeVariant } from 'utils/status-badge';

export function rotuloSolicitacaoCompraStatus(status: SolicitacaoCompraStatusValor): string {
  return SolicitacaoCompraStatusOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function varianteSolicitacaoCompraStatus(status: SolicitacaoCompraStatusValor): AgroBadgeVariant {
  return varianteStatus(status);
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
  return varianteStatus(status);
}
