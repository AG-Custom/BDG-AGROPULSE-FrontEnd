export const OPCOES_MES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
].map((label, indice) => ({ label, value: indice + 1 }));

export type ModoAniversariantes = 'mes' | 'dias';

export const OPCOES_MODO_ANIVERSARIANTES: { label: string; value: ModoAniversariantes }[] = [
  { label: 'Por mês', value: 'mes' },
  { label: 'Próximos dias', value: 'dias' },
];
