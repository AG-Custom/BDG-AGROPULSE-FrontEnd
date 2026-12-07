import { StatusCobrancaPix, type StatusCobrancaPixValor } from 'constants/enums';
import { apenasDigitos, formatarCnpj, formatarCpf } from 'utils/formatters';

const ROTULOS: Record<StatusCobrancaPixValor, string> = {
  Ativa: 'Aguardando pagamento',
  Paga: 'Pago',
  Expirada: 'Expirado',
  Cancelada: 'Cancelado',
};

export function rotuloStatusPix(status: StatusCobrancaPixValor): string {
  return ROTULOS[status] ?? status;
}

export function mascararDocumentoPagador(documento: string | null | undefined): string {
  const digitos = apenasDigitos(documento ?? '');
  if (digitos.length === 14) return formatarCnpj(digitos);
  if (digitos.length !== 11) return '—';
  return formatarCpf(digitos).replace(/^\d{3}/, '•••').replace(/\d{2}$/, '••');
}

export function varianteStatusPix(status: StatusCobrancaPixValor): 'success' | 'warning' | 'error' | 'default' {
  if (status === StatusCobrancaPix.Paga) return 'success';
  if (status === StatusCobrancaPix.Ativa) return 'warning';
  if (status === StatusCobrancaPix.Cancelada) return 'error';
  return 'default';
}
