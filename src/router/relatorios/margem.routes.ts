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
  {
    path: 'relatorios/margem/rentabilidade',
    name: 'relatorio-margem-rentabilidade',
    component: () => import('pages/relatorios/margem/RelatorioMargemRentabilidadePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioMargemRentabilidade',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/margem/preco-medio',
    name: 'relatorio-margem-preco-medio',
    component: () => import('pages/relatorios/margem/RelatorioMargemPrecoMedioPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioMargemPrecoMedio',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
