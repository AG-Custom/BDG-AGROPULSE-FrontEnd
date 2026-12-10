import type {
  ContaPagarStatusValor,
  ContaReceberStatusValor,
  EscopoFinanceiroValor,
  FormaPagamentoValor,
  OrigemVendaReceberValor,
} from 'constants/enums';
import type { BoletoDto } from 'types/dtos/financeiro-gestao.dto';

export interface CondicaoPagamentoDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  codigo: string;
  nome: string;
  numeroParcelas: number;
  intervaloDias: number;
  ativo: boolean;
}

export interface CriarCondicaoPagamentoPayload {
  nome: string;
  numeroParcelas: number;
  intervaloDias: number;
}

export interface EditarCondicaoPagamentoPayload {
  nome: string;
  numeroParcelas: number;
  intervaloDias: number;
}

export interface CondicaoPagamentoFormModel {
  nome: string;
  numeroParcelas: string;
  intervaloDias: string;
}

export interface FiltroEscopoFinanceiro {
  escopo?: EscopoFinanceiroValor;
  cnpjId?: string;
  unidadeId?: string;
  centroCustoId?: string;
}

export interface ContaReceberDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  cnpjId?: string | null;
  clienteId: string;
  pedidoVendaId: string | null;
  pdvVendaId?: string | null;
  parcela: number;
  valor: number;
  valorPago?: number | null;
  saldo: number;
  vencimento: string;
  status: ContaReceberStatusValor;
  formaPagamento: FormaPagamentoValor;
  centroCustoId?: string | null;
  descricao?: string | null;
  /** Total abatido por devolução de venda (já descontado de `valor`; não é recebimento). */
  valorAbatido?: number;
  juros?: number;
  multa?: number;
  desconto?: number;
  clienteNome?: string | null;
}

export interface FiltroVencimento {
  vencimentoDe?: string;
  vencimentoAte?: string;
}

export interface ListarContasReceberParams extends FiltroEscopoFinanceiro, FiltroVencimento {
  clienteId?: string;
  pedidoId?: string;
  status?: ContaReceberStatusValor;
}

export interface ContaReceberGrupoDto {
  origem: OrigemVendaReceberValor | null;
  vendaId: string | null;
  numeroVenda: number | null;
  clienteId: string;
  clienteNome: string | null;
  formaPagamento: FormaPagamentoValor | null;
  status: ContaReceberStatusValor;
  quantidadeParcelas: number;
  parcelasAbertas: number;
  parcelasPagas: number;
  parcelasCanceladas: number;
  parcelasVencidas: number;
  valorTotal: number;
  valorPago: number;
  saldo: number;
  proximoVencimento: string | null;
  podeCancelarParcelas: boolean;
  parcelas: ContaReceberDto[];
  boletos: BoletoDto[] | null;
}

export interface ParcelaNaoCanceladaDto {
  contaReceberId: string;
  parcela: number;
  motivo: string;
}

export interface CancelamentoParcelasVendaDto {
  canceladas: number;
  boletosBaixados: number;
  naoCanceladas: ParcelaNaoCanceladaDto[];
}

export interface BaixaTituloDto {
  id: string;
  valor: number;
  juros: number;
  multa: number;
  desconto: number;
  dataPagamento: string;
  formaPagamento: FormaPagamentoValor | null;
  contaBancariaId: string | null;
  observacao: string | null;
  estornada: boolean;
  estornadaEm: string | null;
  motivoEstorno: string | null;
  registradaPor: string | null;
  registradaEm: string;
}

export interface EncargosAtrasoDto {
  dataPagamento: string;
  diasAtraso: number;
  juros: number;
  multa: number;
  saldoComEncargos: number;
}

export interface FormaBaixaReceberPayload {
  formaPagamento: FormaPagamentoValor;
  valor: number;
  contaBancariaId?: string | null;
}

export interface BaixarContaReceberPayload {
  valor?: number;
  formas?: FormaBaixaReceberPayload[];
  contaBancariaId?: string | null;
  dataPagamento?: string | null;
  juros?: number | null;
  multa?: number | null;
  desconto?: number | null;
  observacao?: string | null;
}

export interface ContaPagarDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  cnpjId?: string | null;
  fornecedorId: string | null;
  recebimentoCompraId: string | null;
  notaFiscalId: string | null;
  parcela: number;
  valor: number;
  valorPago?: number | null;
  vencimento: string;
  status: ContaPagarStatusValor;
  descricao: string | null;
  formaPagamento?: FormaPagamentoValor | null;
  centroCustoId?: string | null;
  saldo?: number;
  desconto?: number;
  fornecedorNome?: string | null;
  lancamentoRecorrenteId?: string | null;
  competencia?: string | null;
}

export interface ListarContasPagarParams extends FiltroEscopoFinanceiro, FiltroVencimento {
  fornecedorId?: string;
  recebimentoId?: string;
  status?: ContaPagarStatusValor;
}

export interface NovoTituloPayload {
  pessoaId: string | null;
  descricao: string | null;
  valor: number;
  vencimento: string;
  formaPagamento: FormaPagamentoValor | null;
  centroCustoId: string | null;
}

export interface CriarContaPagarPayload {
  fornecedorId: string | null;
  parcela: number;
  valor: number;
  vencimento: string;
  descricao: string | null;
  centroCustoId: string | null;
  formaPagamento: FormaPagamentoValor | null;
}

export interface CriarContaReceberPayload {
  clienteId: string;
  parcela: number;
  valor: number;
  vencimento: string;
  formaPagamento: FormaPagamentoValor;
  descricao: string | null;
  centroCustoId: string | null;
}

export interface EstornarBaixaTituloPayload {
  motivo: string;
}

export interface BaixarContaPagarPayload {
  valor?: number;
  formaPagamento?: FormaPagamentoValor | null;
  contaBancariaId?: string | null;
  dataPagamento?: string | null;
  juros?: number | null;
  multa?: number | null;
  desconto?: number | null;
  observacao?: string | null;
}

export interface BaixaContaPagarFormModel {
  valor: string;
  formaPagamento: FormaPagamentoValor | '';
  contaBancariaId: string;
  dataPagamento: string;
  juros: string;
  multa: string;
  desconto: string;
  observacao: string;
}

export interface FormaBaixaReceberFormModel {
  formaPagamento: FormaPagamentoValor | '';
  valor: string;
  contaBancariaId: string;
}

export interface BaixaContaReceberFormModel {
  valor: string;
  dataPagamento: string;
  juros: string;
  multa: string;
  desconto: string;
  observacao: string;
  formas: FormaBaixaReceberFormModel[];
}

export interface TaxaFormaPagamentoDto {
  id: string;
  parcelas: number;
  taxaPercentual: number;
  taxaFixa: number;
}

export interface ConfigFormaPagamentoDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  formaPagamento: FormaPagamentoValor;
  repassarTaxaCliente: boolean;
  ativo: boolean;
  taxas: TaxaFormaPagamentoDto[];
}

export interface CriarConfigFormaPagamentoPayload {
  formaPagamento: FormaPagamentoValor;
  repassarTaxaCliente: boolean;
}

export interface EditarConfigFormaPagamentoPayload {
  repassarTaxaCliente: boolean;
}

export interface UpsertTaxaFormaPagamentoPayload {
  parcelas: number;
  taxaPercentual: number;
  taxaFixa: number;
}

export interface ConfigFormaPagamentoFormModel {
  formaPagamento: FormaPagamentoValor | '';
  repassarTaxaCliente: boolean;
}

export interface TaxaFormaPagamentoFormModel {
  parcelas: string;
  taxaPercentual: string;
  taxaFixa: string;
}

export interface LancamentoRecorrenteDto {
  id: string;
  descricao: string;
  valor: number;
  diaVencimento: number;
  vigenciaInicio: string;
  vigenciaFim: string | null;
  fornecedorId: string | null;
  centroCustoId: string | null;
  formaPagamento: FormaPagamentoValor | null;
  custoFixo: boolean;
  ativo: boolean;
}

export interface SalvarLancamentoRecorrentePayload {
  descricao: string;
  valor: number;
  diaVencimento: number;
  vigenciaInicio: string;
  vigenciaFim: string | null;
  fornecedorId: string | null;
  centroCustoId: string | null;
  formaPagamento: FormaPagamentoValor | null;
  custoFixo: boolean;
}

export interface LancamentoRecorrenteFormModel {
  descricao: string;
  valor: string;
  diaVencimento: string;
  vigenciaInicio: string;
  vigenciaFim: string;
  fornecedorId: string;
  centroCustoId: string;
  formaPagamento: FormaPagamentoValor | '';
  custoFixo: boolean;
}

export interface GerarRecorrentesDto {
  mes: number;
  ano: number;
  geradas: number;
  contas: ContaPagarDto[];
}
