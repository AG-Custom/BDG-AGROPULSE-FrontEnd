export function rotuloParcelamento(numeroParcelas: number, intervaloDias: number): string {
  if (intervaloDias <= 0) {
    return numeroParcelas > 1 ? `${numeroParcelas}x` : 'À vista';
  }

  return numeroParcelas === 1
    ? `1x em ${intervaloDias} dias`
    : `${numeroParcelas}x, a cada ${intervaloDias} dias`;
}
