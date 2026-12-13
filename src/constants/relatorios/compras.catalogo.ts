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
];
