import {
  OrigemVenda,
  OrigemVendaOpcoes,
  PedidoVendaStatus,
  PedidoVendaStatusOpcoes,
  PdvVendaStatusVenda,
  type OrigemVendaValor,
  type PedidoVendaStatusValor,
} from 'constants/enums';
import { varianteStatus, type AgroBadgeVariant } from 'utils/status-badge';

export const VendaStatusOpcoes = [
  ...PedidoVendaStatusOpcoes,
  { label: 'PDV concluída', value: PdvVendaStatusVenda.Concluida },
  { label: 'PDV cancelada', value: PdvVendaStatusVenda.Cancelada },
];

export function rotuloOrigemVenda(origem: OrigemVendaValor): string {
  return OrigemVendaOpcoes.find((item) => item.value === origem)?.label ?? origem;
}

export function varianteOrigemVenda(origem: OrigemVendaValor): AgroBadgeVariant {
  if (origem === OrigemVenda.Pdv) return 'accent';
  if (origem === OrigemVenda.Contrato) return 'info';
  return 'default';
}

export function rotuloVendaStatus(status: string): string {
  return VendaStatusOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function varianteVendaStatus(status: string): AgroBadgeVariant {
  return varianteStatus(status);
}
