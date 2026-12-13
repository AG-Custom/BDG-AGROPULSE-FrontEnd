import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

export const relatoriosLogisticaRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/logistica/pontualidade-entregas',
    name: 'relatorio-logistica-pontualidade-entregas',
    component: () => import('pages/relatorios/logistica/RelatorioLogisticaPontualidadePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioLogisticaPontualidade',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/logistica/custo-frete',
    name: 'relatorio-logistica-custo-frete',
    component: () => import('pages/relatorios/logistica/RelatorioLogisticaCustoFretePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioLogisticaCustoFrete',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
