import type { MargemDimensaoValor, MargemVisaoValor } from 'types/dtos/relatorios/margem.dto';

export const MargemDimensaoOpcoes: { label: string; value: MargemDimensaoValor }[] = [
  { label: 'Produto', value: 'Produto' },
  { label: 'Categoria', value: 'Categoria' },
  { label: 'Cliente', value: 'Cliente' },
  { label: 'Vendedor', value: 'Vendedor' },
  { label: 'Unidade', value: 'Unidade' },
  { label: 'Ano-safra', value: 'AnoSafra' },
];

export const MargemVisaoOpcoes: { label: string; value: MargemVisaoValor }[] = [
  { label: 'Unidade atual', value: 'Unidade' },
  { label: 'CNPJ da unidade', value: 'Cnpj' },
  { label: 'Todas as unidades', value: 'Grupo' },
];

export function rotuloDimensaoMargem(dimensao: MargemDimensaoValor): string {
  return MargemDimensaoOpcoes.find((o) => o.value === dimensao)?.label ?? dimensao;
}
