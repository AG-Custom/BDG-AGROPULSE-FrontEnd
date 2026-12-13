import { Permissoes } from 'constants/permissoes';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_ESTOQUE: RelatorioCatalogoItem[] = [
  {
    id: 'giro-estoque',
    titulo: 'Giro de Estoque',
    descricao:
      'Tempo médio até a venda por produto, para reduzir capital imobilizado.',
    icon: 'inventory_2',
    routeName: 'relatorio-giro-estoque',
    categoria: RelatorioCategoria.Estoque,
  },
  {
    id: 'estoque-saldos',
    titulo: 'Saldos de Estoque',
    descricao:
      'Saldo atual por produto, lote e unidade.',
    icon: 'warehouse',
    routeName: 'estoque-saldos',
    categoria: RelatorioCategoria.Estoque,
    permissao: Permissoes.Estoque.Visualizar,
  },
  {
    id: 'estoque-movimentacoes',
    titulo: 'Movimentações e Kardex',
    descricao:
      'Entradas, saídas e ajustes por produto, lote e período.',
    icon: 'swap_vert',
    routeName: 'estoque-movimentacoes',
    categoria: RelatorioCategoria.Estoque,
    permissao: Permissoes.Estoque.Visualizar,
  },
  {
    id: 'estoque-alertas',
    titulo: 'Alertas de Validade e Estoque',
    descricao:
      'Lotes próximos do vencimento e produtos abaixo do mínimo.',
    icon: 'event_busy',
    routeName: 'estoque-alertas',
    categoria: RelatorioCategoria.Estoque,
    permissao: Permissoes.Estoque.Visualizar,
  },
  {
    id: 'estoque-valorizado',
    titulo: 'Estoque Valorizado',
    descricao:
      'Saldo valorizado a CMP, custo de reposição e preço de venda, por produto ou lote.',
    icon: 'price_check',
    routeName: 'relatorio-estoque-valorizado',
    categoria: RelatorioCategoria.Estoque,
    exigeVerCustos: true,
  },
  {
    id: 'estoque-cobertura',
    titulo: 'Cobertura de Estoque',
    descricao:
      'Dias de cobertura, giro e situação (ruptura, crítica, excesso) por produto.',
    icon: 'timelapse',
    routeName: 'relatorio-estoque-cobertura',
    categoria: RelatorioCategoria.Estoque,
  },
  {
    id: 'estoque-parados',
    titulo: 'Produtos Parados',
    descricao:
      'Produtos sem saída há meses e o capital empatado em cada faixa.',
    icon: 'pause_circle',
    routeName: 'relatorio-estoque-parados',
    categoria: RelatorioCategoria.Estoque,
    exigeVerCustos: true,
  },
  {
    id: 'estoque-acuracidade-inventario',
    titulo: 'Acuracidade de Inventário',
    descricao:
      'Divergências entre contagem e sistema nos inventários concluídos.',
    icon: 'fact_check',
    routeName: 'relatorio-estoque-acuracidade-inventario',
    categoria: RelatorioCategoria.Estoque,
  },
];
