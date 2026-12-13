import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

export const relatoriosEstoqueRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/giro-estoque',
    name: 'relatorio-giro-estoque',
    component: () => import('pages/relatorios/RelatorioGiroEstoquePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioGiroEstoque',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
