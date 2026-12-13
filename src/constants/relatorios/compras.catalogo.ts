import { Permissoes } from 'constants/permissoes';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_COMPRAS: RelatorioCatalogoItem[] = [
  {
    id: 'historico-compras',
    titulo: 'Histórico de Compras',
    descricao:
      'Compras por fornecedor e produto, com preços praticados ao longo do tempo.',
    icon: 'history',
    routeName: 'historico-compras',
    categoria: RelatorioCategoria.Compras,
    permissao: Permissoes.Compras.Visualizar,
  },
  {
    id: 'pedidos-compra',
    titulo: 'Pedidos de Compra',
    descricao:
      'Pedidos por fornecedor, status e prazo de entrega.',
    icon: 'shopping_basket',
    routeName: 'pedidos-compra',
    categoria: RelatorioCategoria.Compras,
    permissao: Permissoes.Compras.Visualizar,
  },
  {
    id: 'recebimentos-compra',
    titulo: 'Recebimentos de Compra',
    descricao:
      'Recebimentos conferidos, divergências e custos de entrada.',
    icon: 'move_to_inbox',
    routeName: 'recebimentos-compra',
    categoria: RelatorioCategoria.Compras,
    permissao: Permissoes.Compras.Visualizar,
  },
  {
    id: 'compras-lead-time',
    titulo: 'Lead Time de Fornecedores',
    descricao:
      'Prazo médio de entrega, pontualidade e atraso por fornecedor.',
    icon: 'timer',
    routeName: 'relatorio-compras-lead-time',
    categoria: RelatorioCategoria.Compras,
  },
  {
    id: 'compras-historico-preco',
    titulo: 'Histórico de Preço com Dólar',
    descricao:
      'Preço de compra por produto em reais e em dólar (PTAX), com variação no período.',
    icon: 'price_change',
    routeName: 'relatorio-compras-historico-preco',
    categoria: RelatorioCategoria.Compras,
    exigeVerCustos: true,
  },
  {
    id: 'compras-divergencias',
    titulo: 'Divergências de Recebimento',
    descricao:
      'Ocorrências de conferência por fornecedor e tipo, com valor envolvido.',
    icon: 'rule',
    routeName: 'relatorio-compras-divergencias-recebimento',
    categoria: RelatorioCategoria.Compras,
    exigeVerCustos: true,
  },
  {
    id: 'compras-entradas-cfop',
    titulo: 'Entradas por CFOP e Fornecedor',
    descricao:
      'Notas de entrada escrituradas por CFOP e fornecedor, com ICMS e IPI.',
    icon: 'receipt_long',
    routeName: 'relatorio-compras-entradas-cfop-fornecedor',
    categoria: RelatorioCategoria.Compras,
  },
];
