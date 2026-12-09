import {
  ContaReceberStatus,
  ContaReceberStatusOpcoes,
  FormaPagamentoOpcoes,
  PedidoVendaStatus,
  PedidoVendaStatusOpcoes,
  type ContaReceberStatusValor,
  type FormaPagamentoValor,
  type PedidoVendaStatusValor,
} from 'constants/enums';

import { varianteStatus, type AgroBadgeVariant } from 'utils/status-badge';

export type { AgroBadgeVariant };

export function rotuloPedidoVendaStatus(status: PedidoVendaStatusValor): string {
  return PedidoVendaStatusOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function variantePedidoVendaStatus(status: PedidoVendaStatusValor): AgroBadgeVariant {
  return varianteStatus(status);
}

const STATUS_CANCELAVEIS: readonly PedidoVendaStatusValor[] = [
  PedidoVendaStatus.Orcamento,
  PedidoVendaStatus.Aguardando,
  PedidoVendaStatus.PendenteEstoque,
  PedidoVendaStatus.Aprovado,
];

export function pedidoVendaPodeSerCancelado(status: PedidoVendaStatusValor): boolean {
  return STATUS_CANCELAVEIS.includes(status);
}

export function rotuloFormaPagamento(forma: FormaPagamentoValor): string {
  return FormaPagamentoOpcoes.find((item) => item.value === forma)?.label ?? forma;
}

export function rotuloContaReceberStatus(status: ContaReceberStatusValor): string {
  return ContaReceberStatusOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function varianteContaReceberStatus(status: ContaReceberStatusValor): AgroBadgeVariant {
  return varianteStatus(status);
}
