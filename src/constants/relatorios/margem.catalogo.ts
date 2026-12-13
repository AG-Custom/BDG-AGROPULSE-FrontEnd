import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_MARGEM: RelatorioCatalogoItem[] = [
  {
    id: 'margem-rentabilidade',
    titulo: 'Rentabilidade por Dimensão',
    descricao:
      'Receita, CMV, lucro bruto e margem por produto, cliente, vendedor, unidade, categoria ou ano-safra.',
    icon: 'insights',
    routeName: 'relatorio-margem-rentabilidade',
    categoria: RelatorioCategoria.Margem,
    exigeVerCustos: true,
  },
  {
    id: 'margem-preco-medio',
    titulo: 'Preço Médio × Tabela × Reposição',
    descricao:
      'Preço praticado, desconto sobre a tabela padrão e margem sobre o custo de reposição por produto.',
    icon: 'sell',
    routeName: 'relatorio-margem-preco-medio',
    categoria: RelatorioCategoria.Margem,
  },
];
