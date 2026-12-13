import { formatarDecimal } from 'utils/formatters';

export function formatarDias(valor: number | null | undefined): string {
  return valor === null || valor === undefined ? '-' : `${formatarDecimal(valor, 1)} dias`;
}

export function formatarPercentual(valor: number): string {
  return `${formatarDecimal(valor)}%`;
}

export function formatarMesCompetencia(mes: string): string {
  const [ano, numero] = mes.split('-');
  if (!ano || !numero) {
    return mes;
  }
  return `${numero}/${ano}`;
}

export type VarianteFaixa = 'success' | 'warning' | 'error' | 'info' | 'default';

export function varianteFaixaVencimento(faixa: string): VarianteFaixa {
  switch (faixa) {
    case 'Vencida':
      return 'error';
    case 'Ate30Dias':
      return 'warning';
    case 'Ate90Dias':
      return 'info';
    case 'Acima90Dias':
      return 'success';
    default:
      return 'default';
  }
}
