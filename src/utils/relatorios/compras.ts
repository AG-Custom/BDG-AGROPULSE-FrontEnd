import { ExportacaoFormato, type ExportacaoFormatoValor } from 'constants/enums';
import { formatarDecimal } from 'utils/formatters';

export function formatarDias(valor: number | null | undefined): string {
  return valor === null || valor === undefined ? '—' : `${formatarDecimal(valor, 1)} d`;
}

export function formatarPercentual(valor: number | null | undefined): string {
  return valor === null || valor === undefined ? '—' : `${formatarDecimal(valor, 1)}%`;
}

export function formatarVariacao(valor: number | null | undefined): string {
  if (valor === null || valor === undefined) {
    return '—';
  }
  return `${valor > 0 ? '+' : ''}${formatarDecimal(valor, 2)}%`;
}

export function formatarValorOpcional(
  valor: number | null | undefined,
  casas = 2,
  prefixo = '',
): string {
  return valor === null || valor === undefined ? '—' : `${prefixo}${formatarDecimal(valor, casas)}`;
}

export function nomeArquivoCompras(base: string, formato: ExportacaoFormatoValor): string {
  return `${base}.${formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf'}`;
}
