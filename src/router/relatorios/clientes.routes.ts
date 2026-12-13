import { Permissoes } from 'constants/permissoes';
import type { RouteRecordRaw } from 'vue-router';

function meta(breadcrumb: string): RouteRecordRaw['meta'] {
  return {
    breadcrumb: `navegacao.${breadcrumb}`,
    breadcrumbPais: ['navegacao.relatorios'],
    permissao: Permissoes.Relatorios.Visualizar,
  };
}

export const relatoriosClientesRoutes: RouteRecordRaw[] = [
  {
    path: 'relatorios/clientes/visitas-rtv',
    name: 'relatorio-clientes-visitas-rtv',
    component: () => import('pages/relatorios/clientes/RelatorioVisitasRtvPage.vue'),
    meta: meta('relatorioClientesVisitasRtv'),
  },
  {
    path: 'relatorios/clientes/aniversariantes',
    name: 'relatorio-clientes-aniversariantes',
    component: () => import('pages/relatorios/clientes/RelatorioAniversariantesPage.vue'),
    meta: meta('relatorioClientesAniversariantes'),
  },
  {
    path: 'relatorios/clientes/em-risco',
    name: 'relatorio-clientes-em-risco',
    component: () => import('pages/relatorios/clientes/RelatorioClientesRiscoPage.vue'),
    meta: meta('relatorioClientesEmRisco'),
  },
  {
    path: 'relatorios/clientes/campanha-tabela',
    name: 'relatorio-clientes-campanha-tabela',
    component: () => import('pages/relatorios/clientes/RelatorioCampanhaTabelaPage.vue'),
    meta: meta('relatorioClientesCampanhaTabela'),
  },
];
