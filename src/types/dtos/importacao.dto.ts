export type ImportacaoTipo = 'produtos' | 'estoque';

export interface ErroImportacaoDto {
  linha: number;
  mensagem: string;
}

export interface ResultadoImportacaoDto {
  totalLinhas: number;
  importados: number;
  sucesso: boolean;
  erros: ErroImportacaoDto[];
}
