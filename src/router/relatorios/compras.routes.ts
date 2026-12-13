import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

export const relatoriosComprasRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/compras/lead-time',
    name: 'relatorio-compras-lead-time',
    component: () => import('pages/relatorios/compras/RelatorioComprasLeadTimePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioComprasLeadTime',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/compras/historico-preco',
    name: 'relatorio-compras-historico-preco',
    component: () => import('pages/relatorios/compras/RelatorioComprasHistoricoPrecoPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioComprasHistoricoPreco',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/compras/divergencias-recebimento',
    name: 'relatorio-compras-divergencias-recebimento',
    component: () => import('pages/relatorios/compras/RelatorioComprasDivergenciasPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioComprasDivergencias',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/compras/entradas-cfop-fornecedor',
    name: 'relatorio-compras-entradas-cfop-fornecedor',
    component: () => import('pages/relatorios/compras/RelatorioComprasEntradasPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioComprasEntradas',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
