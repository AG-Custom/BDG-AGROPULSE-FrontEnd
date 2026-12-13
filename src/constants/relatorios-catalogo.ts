import { RELATORIOS_CLIENTES } from './relatorios/clientes.catalogo';
import { RELATORIOS_COMPRAS } from './relatorios/compras.catalogo';
import { RELATORIOS_ESTOQUE } from './relatorios/estoque.catalogo';
import { RELATORIOS_FINANCEIRO } from './relatorios/financeiro.catalogo';
import { RELATORIOS_FISCAL } from './relatorios/fiscal.catalogo';
import { RELATORIOS_LOGISTICA } from './relatorios/logistica.catalogo';
import { RELATORIOS_MARGEM } from './relatorios/margem.catalogo';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './relatorios/tipos';
import { RELATORIOS_VENDAS } from './relatorios/vendas.catalogo';

export {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
  type RelatorioCategoriaValor,
} from './relatorios/tipos';

export const RELATORIOS_CATALOGO: readonly RelatorioCatalogoItem[] = [
  ...RELATORIOS_VENDAS,
  ...RELATORIOS_MARGEM,
  ...RELATORIOS_CLIENTES,
  ...RELATORIOS_ESTOQUE,
  ...RELATORIOS_LOGISTICA,
  ...RELATORIOS_COMPRAS,
  ...RELATORIOS_FINANCEIRO,
  ...RELATORIOS_FISCAL,
];

export const RelatorioCategoriaOpcoes = [
  { label: 'Vendas', value: RelatorioCategoria.Vendas, icon: 'point_of_sale' },
  { label: 'Margem e Rentabilidade', value: RelatorioCategoria.Margem, icon: 'insights' },
  { label: 'Clientes e CRM', value: RelatorioCategoria.Clientes, icon: 'groups' },
  { label: 'Estoque e Produtos', value: RelatorioCategoria.Estoque, icon: 'inventory_2' },
  { label: 'Logística', value: RelatorioCategoria.Logistica, icon: 'local_shipping' },
  { label: 'Compras', value: RelatorioCategoria.Compras, icon: 'shopping_basket' },
  { label: 'Financeiro', value: RelatorioCategoria.Financeiro, icon: 'account_balance_wallet' },
  { label: 'Fiscal', value: RelatorioCategoria.Fiscal, icon: 'description' },
] as const;

/** Mapa de deep-links antigos `?aba=` → rota nova. Abas removidas vão ao catálogo. */
export const REDIRECT_ABA_RELATORIO: Record<string, string> = {
  abc: 'relatorio-curva-abc',
  giro: 'relatorio-giro-estoque',
  dre: 'relatorio-dre',
  rentabilidade: 'relatorio-rentabilidade',
  inadimplencia: 'relatorio-inadimplencia',
  desempenho: 'relatorio-desempenho-rtv',
  comissoes: 'relatorio-desempenho-rtv',
  margem: 'relatorio-rentabilidade',
  ranking: 'relatorios',
  alertas: 'relatorios',
};
