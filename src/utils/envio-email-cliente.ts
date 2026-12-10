import { formatarDataHora } from 'utils/formatters';

export interface EnvioEmailCliente {
  emailDestino?: string | null;
  emailEnviadoEm?: string | null;
  erroEnvioEmail?: string | null;
}

export function descreverEnvioEmail(envio: EnvioEmailCliente): string {
  if (envio.emailEnviadoEm) {
    return `Enviado para ${envio.emailDestino ?? 'o cliente'} em ${formatarDataHora(envio.emailEnviadoEm)}`;
  }
  if (envio.erroEnvioEmail) {
    return `Não enviado: ${envio.erroEnvioEmail}`;
  }
  return 'Ainda não enviado ao cliente';
}
