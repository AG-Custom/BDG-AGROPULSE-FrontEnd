import type { MotivoRiscoCliente, NivelRiscoCliente } from 'types/dtos/relatorios/clientes.dto';

export const ROTULO_NIVEL_RISCO: Record<NivelRiscoCliente, string> = {
  Alto: 'Alto',
  Medio: 'Médio',
};

export const VARIANTE_NIVEL_RISCO: Record<NivelRiscoCliente, 'error' | 'warning'> = {
  Alto: 'error',
  Medio: 'warning',
};

export const ROTULO_MOTIVO_RISCO: Record<MotivoRiscoCliente, string> = {
  SemCompraRecente: 'Sem compra recente',
  QuedaDeCompra: 'Queda de compra',
  SemVisitaRecente: 'Sem visita recente',
};

export function formatarVariacao(valor: number | null): string {
  if (valor === null) return '—';
  const sinal = valor > 0 ? '+' : '';
  return `${sinal}${valor.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}%`;
}
