import type { CanalVendaValor } from 'constants/enums';

export interface RegraComissaoDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  canal: CanalVendaValor | null;
  percentual: number;
  ativo: boolean;
  produtoId?: string | null;
  categoriaProdutoId?: string | null;
  vendedorUsuarioId?: string | null;
}

export interface CriarRegraComissaoPayload {
  canal?: CanalVendaValor | null;
  percentual: number;
  produtoId?: string | null;
  categoriaProdutoId?: string | null;
  vendedorUsuarioId?: string | null;
}

export type EditarRegraComissaoPayload = CriarRegraComissaoPayload;

export interface ListarRegrasComissaoParams {
  ativo?: boolean;
}

export interface RegraComissaoFormModel {
  canal: CanalVendaValor | '';
  percentual: string;
  produtoId: string | null;
  categoriaProdutoId: string | null;
  vendedorUsuarioId: string | null;
}
