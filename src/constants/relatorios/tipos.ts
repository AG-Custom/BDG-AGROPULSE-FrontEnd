export const RelatorioCategoria = {
  Vendas: 'vendas',
  Margem: 'margem',
  Clientes: 'clientes',
  Estoque: 'estoque',
  Logistica: 'logistica',
  Compras: 'compras',
  Financeiro: 'financeiro',
  Fiscal: 'fiscal',
} as const;

export type RelatorioCategoriaValor =
  (typeof RelatorioCategoria)[keyof typeof RelatorioCategoria];

export interface RelatorioCatalogoItem {
  id: string;
  titulo: string;
  descricao: string;
  icon: string;
  routeName: string;
  categoria: RelatorioCategoriaValor;
  exigeVerCustos?: boolean;
  permissao?: string;
}
