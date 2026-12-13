import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

export const relatoriosFinanceiroRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/fluxo-caixa',
    name: 'relatorio-fluxo-caixa',
    component: () => import('pages/relatorios/RelatorioFluxoCaixaPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFluxoCaixa',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/contas',
    name: 'relatorio-contas',
    component: () => import('pages/relatorios/RelatorioContasPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioContas',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/inadimplencia',
    name: 'relatorio-inadimplencia',
    component: () => import('pages/relatorios/RelatorioInadimplenciaPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioInadimplencia',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/dre',
    name: 'relatorio-dre',
    component: () => import('pages/relatorios/RelatorioDrePage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioDre',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/dre-centro-custo',
    name: 'relatorio-dre-centro-custo',
    component: () => import('pages/relatorios/RelatorioDreCentroCustoPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioDreCentroCusto',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/centro-custo',
    name: 'relatorio-centro-custo',
    component: () => import('pages/relatorios/RelatorioCentroCustoPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioCentroCusto',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/financeiro/aging-contas-pagar',
    name: 'relatorio-financeiro-aging-contas-pagar',
    component: () => import('pages/relatorios/financeiro/RelatorioAgingPagarPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFinanceiroAgingPagar',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/financeiro/ciclo-financeiro',
    name: 'relatorio-financeiro-ciclo-financeiro',
    component: () => import('pages/relatorios/financeiro/RelatorioCicloFinanceiroPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFinanceiroCicloFinanceiro',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/financeiro/recebimentos-forma',
    name: 'relatorio-financeiro-recebimentos-forma',
    component: () => import('pages/relatorios/financeiro/RelatorioRecebimentosFormaPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFinanceiroRecebimentosForma',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/financeiro/curva-vencimentos',
    name: 'relatorio-financeiro-curva-vencimentos',
    component: () => import('pages/relatorios/financeiro/RelatorioCurvaVencimentosPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFinanceiroCurvaVencimentos',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/financeiro/garantias-cprs',
    name: 'relatorio-financeiro-garantias-cprs',
    component: () => import('pages/relatorios/financeiro/RelatorioGarantiasCprsPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFinanceiroGarantiasCprs',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
