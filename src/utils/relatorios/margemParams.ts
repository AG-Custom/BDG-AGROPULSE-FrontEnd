import type { MargemFiltroBaseParams } from 'types/dtos/relatorios/margem.dto';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';

export interface FiltrosMargem {
  periodo: FiltroPeriodoRelatorio;
  vendedorUsuarioId: string | null;
  clienteId: string | null;
  produtoId: string | null;
}

export function filtrosMargemParaParams(filtros: FiltrosMargem): MargemFiltroBaseParams {
  return {
    ...filtroPeriodoParaParams(filtros.periodo),
    vendedorUsuarioId: filtros.vendedorUsuarioId || undefined,
    clienteId: filtros.clienteId || undefined,
    produtoId: filtros.produtoId || undefined,
  };
}

export function textoMargem(valor: number | null, casas = 2): string {
  return valor == null ? '—' : `${valor.toFixed(casas).replace('.', ',')}%`;
}
