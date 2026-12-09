import { PdvVendaStatus, PdvVendaStatusOpcoes, type PdvVendaStatusValor } from 'constants/enums';
import { varianteStatus, type AgroBadgeVariant } from 'utils/status-badge';

export function rotuloPdvVendaStatus(status: PdvVendaStatusValor): string {
  return PdvVendaStatusOpcoes.find((item) => item.value === status)?.label ?? status;
}

export function variantePdvVendaStatus(status: PdvVendaStatusValor): AgroBadgeVariant {
  return varianteStatus(status);
}
