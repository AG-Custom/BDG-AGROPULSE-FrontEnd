import type {
  FormaPagamentoValor,
  SessaoCaixaStatusValor,
  TipoMovimentoCaixaValor,
} from 'constants/enums';

export interface SessaoCaixaDto {
  id: string;
  unidadeId: string;
  operadorUsuarioId: string;
  status: SessaoCaixaStatusValor;
  saldoInicial: number;
  abertaEm: string;
  fechadaEm: string | null;
  saldoInformado: number | null;
  saldoCalculado: number | null;
  diferenca: number | null;
  observacaoFechamento: string | null;
}

export interface MovimentoCaixaDto {
  id: string;
  tipo: TipoMovimentoCaixaValor;
  valor: number;
  formaPagamento: FormaPagamentoValor | null;
  motivo: string | null;
  pdvVendaId: string | null;
  usuarioId: string;
  createdAt: string;
}

export interface ResumoCaixaFormaDto {
  formaPagamento: FormaPagamentoValor | null;
  valor: number;
}

export interface ResumoCaixaDto {
  sessao: SessaoCaixaDto;
  suprimentos: number;
  sangrias: number;
  vendasDinheiro: number;
  totalVendas: number;
  totalCancelamentos: number;
  quantidadeVendas: number;
  saldoDinheiroEsperado: number;
  vendasPorForma: ResumoCaixaFormaDto[];
  movimentos: MovimentoCaixaDto[];
}

export interface LancamentoCaixaPayload {
  valor: number;
  motivo: string;
}

export interface FecharCaixaPayload {
  saldoInformado: number;
  observacao?: string | null;
}

export interface ListarSessoesCaixaParams {
  de?: string;
  ate?: string;
  operadorUsuarioId?: string;
}
