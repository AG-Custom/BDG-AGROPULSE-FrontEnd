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
];
