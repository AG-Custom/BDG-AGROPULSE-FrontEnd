import { api } from 'services/api';
import type { WhatsAppQrDto, WhatsAppStatusDto } from 'types/dtos/whatsapp.dto';

export const whatsappService = {
  /** Se a empresa ainda não tem sessão, o backend cria uma e ela passa a gerar o QR. */
  obterStatus(): Promise<WhatsAppStatusDto> {
    return api.get<WhatsAppStatusDto>('/whatsapp/status').then((r) => r.data);
  },

  /** `null` quando não há QR pendente (já conectado ou ainda gerando). */
  obterQr(): Promise<WhatsAppQrDto | null> {
    return api.get<WhatsAppQrDto | null>('/whatsapp/qr').then((r) => r.data);
  },

  desconectar(): Promise<void> {
    return api.post('/whatsapp/desconectar').then(() => undefined);
  },
};
