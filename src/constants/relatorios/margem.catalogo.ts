import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_MARGEM: RelatorioCatalogoItem[] = [
  {
    id: 'rentabilidade',
    titulo: 'Rentabilidade por Linha de Produto',
    descricao:
      'Análise de margem por categoria, produto, cliente e demais dimensões.',
    icon: 'insights',
    routeName: 'relatorio-rentabilidade',
    categoria: RelatorioCategoria.Margem,
    exigeVerCustos: true,
  },
];
