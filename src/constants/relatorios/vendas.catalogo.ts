import { Permissoes } from 'constants/permissoes';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_VENDAS: RelatorioCatalogoItem[] = [
  {
    id: 'curva-abc',
    titulo: 'Curva ABC de Vendas',
    descricao:
      'Classificação de produtos, clientes e fornecedores por volume de faturamento e margem.',
    icon: 'analytics',
    routeName: 'relatorio-curva-abc',
    categoria: RelatorioCategoria.Vendas,
  },
  {
    id: 'desempenho-rtv',
    titulo: 'Desempenho por RTV',
    descricao:
      'Metas, conversão, volume vendido, ticket médio e comissões por vendedor.',
    icon: 'groups',
    routeName: 'relatorio-desempenho-rtv',
    categoria: RelatorioCategoria.Vendas,
    exigeVerCustos: true,
  },
  {
    id: 'barter',
    titulo: 'Controle de Operações de Barter',
    descricao:
      'Troca de insumos versus grãos/safra a receber, com travas e exposição financeira.',
    icon: 'swap_horiz',
    routeName: 'relatorio-barter',
    categoria: RelatorioCategoria.Vendas,
  },
  {
    id: 'pedidos-venda',
    titulo: 'Pedidos de Venda',
    descricao:
      'Consulta e acompanhamento dos pedidos de venda por status, cliente e período.',
    icon: 'shopping_cart',
    routeName: 'pedidos-venda',
    categoria: RelatorioCategoria.Vendas,
    permissao: Permissoes.PedidosVenda.Visualizar,
  },
  {
    id: 'devolucoes-venda',
    titulo: 'Devoluções de Venda',
    descricao:
      'Devoluções registradas, motivos e valores estornados.',
    icon: 'assignment_return',
    routeName: 'devolucoes-venda',
    categoria: RelatorioCategoria.Vendas,
    permissao: Permissoes.DevolucoesVenda.Visualizar,
  },
  {
    id: 'vendas-por-periodo',
    titulo: 'Vendas por Período',
    descricao:
      'Pedidos faturados e vendas do PDV por dia, mês ou ano-safra, com ticket médio.',
    icon: 'date_range',
    routeName: 'relatorio-vendas-por-periodo',
    categoria: RelatorioCategoria.Vendas,
  },
  {
    id: 'vendas-por-condicao-pagamento',
    titulo: 'Vendas por Condição de Pagamento',
    descricao:
      'Valor, participação e prazo médio por condição e forma de pagamento.',
    icon: 'credit_card',
    routeName: 'relatorio-vendas-por-condicao-pagamento',
    categoria: RelatorioCategoria.Vendas,
  },
  {
    id: 'carteira-pedidos',
    titulo: 'Carteira de Pedidos a Entregar',
    descricao:
      'Pedidos aprovados ou faturados ainda não entregues, por idade, cliente e produto.',
    icon: 'local_shipping',
    routeName: 'relatorio-vendas-carteira-pedidos',
    categoria: RelatorioCategoria.Vendas,
  },
];
