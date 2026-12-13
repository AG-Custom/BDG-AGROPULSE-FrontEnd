export type SituacaoPontualidadeEntrega =
  | 'NoPrazo'
  | 'EntregueComAtraso'
  | 'EmAtraso'
  | 'AVencer'
  | 'Devolvida';

export type DimensaoFreteLogistica = 'Rota' | 'Cliente' | 'Veiculo';

export interface PontualidadeEntregaItemDto {
  romaneioId: string;
  numero: string;
  clienteNome: string;
  cidade: string;
  uf: string;
  cargaNumero: string | null;
  dataPrevista: string;
  dataEntrega: string | null;
  diasAtraso: number;
  situacao: SituacaoPontualidadeEntrega;
}

export interface PontualidadeEntregasDto {
  de: string;
  ate: string;
  previstas: number;
  entreguesNoPrazo: number;
  entreguesComAtraso: number;
  emAtraso: number;
  aVencer: number;
  devolvidas: number;
  percentualNoPrazo: number | null;
  atrasoMedioDias: number | null;
  pedidosExpedidos: number;
  pedidosEntregues: number;
  itens: PontualidadeEntregaItemDto[];
}

export interface CustoFreteParams {
  dimensao?: DimensaoFreteLogistica;
}

export interface CustoFreteItemDto {
  chave: string;
  nome: string;
  cargas: number;
  entregas: number;
  custoAbastecimento: number;
  pedagio: number;
  custoMotorista: number;
  valorFrete: number;
  freteMedioPorEntrega: number | null;
  valorVendido: number | null;
  percentualSobreVendido: number | null;
}

export interface CustoFreteDto {
  de: string;
  ate: string;
  dimensao: DimensaoFreteLogistica;
  valorFreteTotal: number;
  entregas: number;
  freteMedioPorEntrega: number | null;
  valorVendido: number | null;
  percentualSobreVendido: number | null;
  custoNaoAlocado: number;
  itens: CustoFreteItemDto[];
}
