import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

export const relatoriosVendasRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/curva-abc',
    name: 'relatorio-curva-abc',
    component: () => import('pages/relatorios/RelatorioCurvaAbcPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioCurvaAbc',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/desempenho-rtv',
    name: 'relatorio-desempenho-rtv',
    component: () => import('pages/relatorios/RelatorioDesempenhoRtvPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioDesempenhoRtv',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/barter',
    name: 'relatorio-barter',
    component: () => import('pages/relatorios/RelatorioBarterPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioBarter',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/vendas/vendas-por-periodo',
    name: 'relatorio-vendas-por-periodo',
    component: () => import('pages/relatorios/vendas/RelatorioVendasPorPeriodoPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioVendasPorPeriodo',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/vendas/vendas-por-condicao-pagamento',
    name: 'relatorio-vendas-por-condicao-pagamento',
    component: () => import('pages/relatorios/vendas/RelatorioVendasPorCondicaoPagamentoPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioVendasPorCondicaoPagamento',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/vendas/carteira-pedidos',
    name: 'relatorio-vendas-carteira-pedidos',
    component: () => import('pages/relatorios/vendas/RelatorioCarteiraPedidosPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioVendasCarteiraPedidos',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
