/** Estado do WhatsApp da empresa atual (`GET /api/whatsapp/status`). */
export interface WhatsAppStatusDto {
  /** Falso: a API não tem o serviço configurado e os documentos vão só por e-mail. */
  configurado: boolean;
  servicoDisponivel: boolean;
  conectado: boolean;
  aguardandoQr: boolean;
  /** Só dígitos, com 55. */
  numero: string | null;
}

export interface WhatsAppQrDto {
  /** `data:image/png;base64,...` */
  qr: string;
}
