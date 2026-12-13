import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

export const relatoriosFiscalRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/fiscal/isencoes-reducoes-icms',
    name: 'relatorio-fiscal-isencoes-reducoes-icms',
    component: () => import('pages/relatorios/fiscal/RelatorioFiscalIsencoesIcmsPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFiscalIsencoesIcms',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/fiscal/difal-st',
    name: 'relatorio-fiscal-difal-st',
    component: () => import('pages/relatorios/fiscal/RelatorioFiscalDifalStPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFiscalDifalSt',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
  {
    path: 'relatorios/fiscal/pis-cofins',
    name: 'relatorio-fiscal-pis-cofins',
    component: () => import('pages/relatorios/fiscal/RelatorioFiscalPisCofinsPage.vue'),
    meta: {
      breadcrumb: 'navegacao.relatorioFiscalPisCofins',
      breadcrumbPais: ['navegacao.relatorios'],
      permissao: Permissoes.Relatorios.Visualizar,
    },
  },
];
