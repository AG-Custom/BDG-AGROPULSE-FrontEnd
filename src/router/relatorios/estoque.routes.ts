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
  {
    path: 'relatorios/estoque/valorizado',
    name: 'relatorio-estoque-valorizado',
    component: () => import('pages/relatorios/estoque/RelatorioEstoqueValorizadoPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioEstoqueValorizado',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/estoque/cobertura',
    name: 'relatorio-estoque-cobertura',
    component: () => import('pages/relatorios/estoque/RelatorioEstoqueCoberturaPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioEstoqueCobertura',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/estoque/parados',
    name: 'relatorio-estoque-parados',
    component: () => import('pages/relatorios/estoque/RelatorioEstoqueParadosPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioEstoqueParados',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/estoque/acuracidade-inventario',
    name: 'relatorio-estoque-acuracidade-inventario',
    component: () => import('pages/relatorios/estoque/RelatorioEstoqueAcuracidadePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioEstoqueAcuracidade',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
