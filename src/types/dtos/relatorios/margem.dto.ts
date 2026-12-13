export type MargemDimensaoValor =
  | 'Produto'
  | 'Cliente'
  | 'Vendedor'
  | 'Unidade'
  | 'Categoria'
  | 'AnoSafra';

export type MargemVisaoValor = 'Unidade' | 'Cnpj' | 'Grupo';

export type MargemOrigemPrecoTabelaValor = 'TabelaPadrao' | 'CadastroProduto';

export interface MargemFiltroBaseParams {
  de?: string;
  ate?: string;
  anoSafra?: string;
  vendedorUsuarioId?: string;
  clienteId?: string;
  produtoId?: string;
}

export interface RentabilidadeMargemParams extends MargemFiltroBaseParams {
  dimensao: MargemDimensaoValor;
  visao: MargemVisaoValor;
}

export type PrecoMedioMargemParams = MargemFiltroBaseParams;

export interface RentabilidadeMargemItemDto {
  chave: string;
  nome: string;
  quantidade: number;
  receita: number;
  custo: number | null;
  lucro: number | null;
  margemPercentual: number | null;
  participacaoReceitaPercentual: number;
}

export interface RentabilidadeMargemDto {
  dimensao: MargemDimensaoValor;
  visao: MargemVisaoValor;
  de: string;
  ate: string;
  receitaTotal: number;
  custoTotal: number | null;
  lucroTotal: number | null;
  margemPercentual: number | null;
  quantidadeTotal: number;
  verCustos: boolean;
  itens: RentabilidadeMargemItemDto[];
}

export interface PrecoMedioMargemItemDto {
  produtoId: string;
  codigo: string | null;
  descricao: string;
  quantidadeVendida: number;
  receita: number;
  precoMedioPraticado: number;
  precoTabela: number;
  origemPrecoTabela: MargemOrigemPrecoTabelaValor;
  descontoMedioPercentual: number;
  custoReposicao: number | null;
  dataCustoReposicao: string | null;
  custoMedioPonderado: number | null;
  margemSobreReposicaoPercentual: number | null;
  margemSobreCmpPercentual: number | null;
}

export interface PrecoMedioMargemDto {
  de: string;
  ate: string;
  verCustos: boolean;
  itens: PrecoMedioMargemItemDto[];
}
