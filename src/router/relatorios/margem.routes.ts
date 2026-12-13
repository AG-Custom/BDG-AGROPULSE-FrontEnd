import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

export const relatoriosMargemRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/rentabilidade',
    name: 'relatorio-rentabilidade',
    component: () => import('pages/relatorios/RelatorioRentabilidadePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioRentabilidade',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
