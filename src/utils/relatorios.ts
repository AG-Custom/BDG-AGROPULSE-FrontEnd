export interface FiltroPeriodoRelatorio {
  de?: string;
  ate?: string;
  anoSafra?: string;
}

export interface ParamsPeriodoRelatorio {
  de?: string;
  ate?: string;
  anoSafra?: string;
}

export function filtroPeriodoParaParams(
  filtro: FiltroPeriodoRelatorio,
): ParamsPeriodoRelatorio {
  if (filtro.anoSafra) {
    return { anoSafra: filtro.anoSafra };
  }

  return {
    de: filtro.de || undefined,
    ate: filtro.ate || undefined,
  };
}
