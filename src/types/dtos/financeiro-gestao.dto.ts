import type {
  EscopoFinanceiroValor,
  PeriodoFluxoCaixaValor,
  StatusAntecipacaoValor,
  StatusAplicacaoValor,
  StatusBoletoValor,
  StatusCobrancaPixValor,
  StatusChequeValor,
  StatusRenegociacaoValor,
  StatusTransferenciaValor,
  TipoAplicacaoValor,
  TipoChequeValor,
  TipoContaBancariaValor,
  VersaoOrcamentoFinanceiroValor,
} from 'constants/enums';
import type { FiltroEscopoFinanceiro } from 'types/dtos/financeiro.dto';

export interface ContaBancariaDto {
  id: string;
  empresaId: string;
  cnpjId: string | null;
  unidadeId: string | null;
  banco: string;
  agencia: string;
  conta: string;
  tipo: TipoContaBancariaValor;
  saldoAtual: number;
  saldoMinimo: number;
  ativo: boolean;
  abaixoSaldoMinimo: boolean;
}

export interface ContaBancariaFormModel {
  cnpjId: string;
  unidadeId: string;
  banco: string;
  agencia: string;
  conta: string;
  tipo: TipoContaBancariaValor | '';
  saldoAtual: string;
  saldoMinimo: string;
}

export interface CriarContaBancariaPayload {
  cnpjId?: string | null;
  unidadeId?: string | null;
  banco: string;
  agencia: string;
  conta: string;
  tipo: TipoContaBancariaValor;
  saldoAtual: number;
  saldoMinimo: number;
}

export interface EditarContaBancariaPayload {
  cnpjId?: string | null;
  unidadeId?: string | null;
  banco: string;
  agencia: string;
  conta: string;
  tipo: TipoContaBancariaValor;
  saldoMinimo: number;
}

export interface CaixaDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  nome: string;
  saldoAtual: number;
  ativo: boolean;
}

export interface CaixaFormModel {
  nome: string;
  unidadeId: string;
}

export interface CriarCaixaPayload {
  nome: string;
  unidadeId?: string | null;
}

export interface EditarCaixaPayload {
  nome: string;
  ativo: boolean;
}

export interface CentroCustoDto {
  id: string;
  empresaId: string;
  unidadeId: string | null;
  codigo: string;
  nome: string;
  ativo: boolean;
}

export interface CentroCustoFormModel {
  nome: string;
  unidadeId: string;
}

export interface CriarCentroCustoPayload {
  nome: string;
  unidadeId?: string | null;
}

export interface EditarCentroCustoPayload {
  nome: string;
  ativo: boolean;
}

export interface TransferenciaFinanceiraDto {
  id: string;
  empresaId: string;
  origemContaBancariaId: string | null;
  origemCaixaId: string | null;
  destinoContaBancariaId: string | null;
  destinoCaixaId: string | null;
  valor: number;
  data: string;
  status: StatusTransferenciaValor;
  observacao: string | null;
}

export interface TransferenciaFormModel {
  origemContaBancariaId: string;
  origemCaixaId: string;
  destinoContaBancariaId: string;
  destinoCaixaId: string;
  valor: string;
  data: string;
  observacao: string;
}

export interface CriarTransferenciaPayload {
  origemContaBancariaId?: string | null;
  origemCaixaId?: string | null;
  destinoContaBancariaId?: string | null;
  destinoCaixaId?: string | null;
  valor: number;
  data: string;
  observacao?: string | null;
}

export interface ChequeDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  tipo: TipoChequeValor;
  numero: string;
  banco: string;
  agencia: string;
  conta: string;
  valor: number;
  bomPara: string;
  status: StatusChequeValor;
  contaReceberId: string | null;
  contaPagarId: string | null;
  contaBancariaId: string | null;
  dataCompensacao: string | null;
}

export interface ChequeFormModel {
  tipo: TipoChequeValor | '';
  numero: string;
  banco: string;
  agencia: string;
  conta: string;
  valor: string;
  bomPara: string;
  tituloId: string;
}

export interface CriarChequePayload {
  tipo: TipoChequeValor;
  numero: string;
  banco: string;
  agencia: string;
  conta: string;
  valor: number;
  bomPara: string;
  contaReceberId: string | null;
  contaPagarId: string | null;
}

export interface ListarChequesParams extends FiltroEscopoFinanceiro {
  status?: StatusChequeValor;
  tipo?: TipoChequeValor;
}

export interface FluxoCaixaItemDto {
  data: string;
  entradasPrevistas: number;
  saidasPrevistas: number;
  saldoProjetado: number;
  dataFim?: string | null;
  entradasRealizadas?: number;
  saidasRealizadas?: number;
}

export interface FluxoCaixaDto {
  periodo: PeriodoFluxoCaixaValor;
  dias: number;
  saldoContas: number;
  saldoCaixas: number;
  itens: FluxoCaixaItemDto[];
  stub: boolean;
  mensagemStub: string | null;
  vencidosAReceber?: number;
  vencidosAPagar?: number;
}

export interface ListarFluxoCaixaParams extends FiltroEscopoFinanceiro {
  periodo?: PeriodoFluxoCaixaValor;
  dias?: number;
}

export interface TesourariaSaldoIntradayDto {
  contas: ContaBancariaDto[];
  stub: boolean;
  mensagem: string;
}

export interface TesourariaProjecaoItemDto {
  data: string;
  entradasPrevistas: number;
  saidasPrevistas: number;
  saldoProjetado: number;
}

export interface TesourariaProjecaoDto {
  dias: number;
  itens: TesourariaProjecaoItemDto[];
  stub: boolean;
  mensagem: string;
}

export interface AplicacaoFinanceiraDto {
  id: string;
  empresaId: string;
  contaBancariaId: string;
  tipo: TipoAplicacaoValor;
  descricao: string;
  valorAplicado: number;
  taxa: number;
  dataAplicacao: string;
  dataVencimento: string | null;
  status: StatusAplicacaoValor;
}

export interface AplicacaoFormModel {
  contaBancariaId: string;
  tipo: TipoAplicacaoValor | '';
  descricao: string;
  valorAplicado: string;
  dataAplicacao: string;
  dataVencimento: string;
  taxa: string;
}

export interface CriarAplicacaoPayload {
  contaBancariaId: string;
  tipo: TipoAplicacaoValor;
  descricao: string;
  valorAplicado: number;
  taxa: number;
  dataAplicacao: string;
  dataVencimento?: string | null;
}

export interface ResgatarAplicacaoPayload {
  valor?: number | null;
  dataResgate?: string | null;
}

export type OrigemConciliacaoValor = 'OFX' | 'API' | 'Manual';

export type TipoTransacaoBancariaValor = 'Credito' | 'Debito';

export interface TransacaoBancariaDto {
  id: string;
  data: string;
  descricao: string;
  valor: number;
  tipo: TipoTransacaoBancariaValor;
  conciliado: boolean;
  contaReceberId: string | null;
  contaPagarId: string | null;
  propostaLancamento: boolean;
  observacao: string | null;
}

export interface ConciliacaoBancariaDto {
  id: string;
  empresaId: string;
  contaBancariaId: string;
  dataInicio: string;
  dataFim: string;
  origem: OrigemConciliacaoValor;
  status: string;
  transacoes: TransacaoBancariaDto[];
  saldoBanco: number | null;
}

export type ConfiancaSugestaoValor = 'Possivel' | 'Forte';

export type OrigemSugestaoValor = 'Titulo' | 'Boleto' | 'Pix';

export interface SugestaoConciliacaoDto {
  transacaoId: string;
  contaReceberId: string | null;
  contaPagarId: string | null;
  confianca: ConfiancaSugestaoValor;
  motivo: string;
  origem: OrigemSugestaoValor;
  pessoaNome: string | null;
  valor: number;
  vencimento: string | null;
  baixado: boolean;
}

export interface LancarDespesaExtratoPayload {
  fornecedorId: string;
  centroCustoId?: string | null;
  descricao?: string | null;
}

export interface VincularTransacaoPayload {
  contaReceberId: string | null;
  contaPagarId: string | null;
}

export interface ImportarExtratoPayload {
  dataInicio: string;
  dataFim: string;
}

export interface CobrancaPixDto {
  id: string;
  contaReceberId?: string | null;
  pdvVendaId?: string | null;
  txid: string;
  valor: number;
  copiaECola: string;
  status: StatusCobrancaPixValor;
  expiraEm: string;
  criadaEm: string;
  dataPagamento?: string | null;
  valorPago?: number | null;
  endToEndId?: string | null;
  descricao?: string | null;
  pagoEm?: string | null;
  pagadorNome?: string | null;
  pagadorDocumento?: string | null;
}

export interface GerarPixPayload {
  contaReceberId: string;
}

export interface BoletoDto {
  id: string;
  empresaId: string;
  contaReceberId: string;
  nossoNumero: string;
  linhaDigitavel: string;
  codigoBarras: string;
  valor: number;
  vencimento: string;
  status: StatusBoletoValor;
  provedor: string;
  pixCopiaECola?: string | null;
  dataPagamento?: string | null;
  valorPago?: number | null;
  clienteNome?: string | null;
}

export interface EmitirBoletoPayload {
  contaReceberId: string;
}

export interface ReguaCobrancaConfigEtapaDto {
  id: string;
  empresaId: string;
  etapaDias: number;
  nomeEtapa: string;
  avisarGerente: boolean;
  avisarVendedor: boolean;
  bloquearPedidos: boolean;
  ativo: boolean;
  enviarEmailCliente: boolean;
}

export interface ReguaCobrancaConfigFormEtapa {
  etapaDias: string;
  nomeEtapa: string;
  avisarGerente: boolean;
  avisarVendedor: boolean;
  bloquearPedidos: boolean;
  ativo: boolean;
  enviarEmailCliente: boolean;
}

export interface ReguaCobrancaConfigFormModel {
  ativo: boolean;
  etapas: ReguaCobrancaConfigFormEtapa[];
}

export interface ReguaCobrancaEtapaPayload {
  etapaDias: number;
  nomeEtapa: string;
  avisarGerente: boolean;
  avisarVendedor: boolean;
  bloquearPedidos: boolean;
  ativo: boolean;
  enviarEmailCliente: boolean;
}

export interface UpsertReguaCobrancaConfigPayload {
  etapas: ReguaCobrancaEtapaPayload[];
}

export interface ReguaPainelTituloDto {
  id: string;
  clienteId: string;
  clienteNome?: string | null;
  parcela: number;
  valor: number;
  saldo: number;
  vencimento: string;
  status: string;
}

export interface ReguaPainelEtapaDto {
  etapaDias: number;
  nomeEtapa: string;
  titulos: ReguaPainelTituloDto[];
}

export interface ReguaCobrancaPainelDto {
  etapas: ReguaPainelEtapaDto[];
}

export interface ReguaCobrancaPainelItemDto {
  id: string;
  clienteId: string;
  clienteNome: string;
  parcela: number;
  valor: number;
  saldo: number;
  vencimento: string;
  status: string;
  etapaDias: number;
  nomeEtapa: string;
}

export interface AvisoCobrancaDto {
  id: string;
  contaReceberId: string;
  clienteId: string;
  etapaDias: number;
  mensagem: string;
  dataAviso: string;
  destinatarioTipo: string;
  emailDestino?: string | null;
  emailEnviadoEm?: string | null;
  erroEnvioEmail?: string | null;
}

export interface ProcessarReguaDiaDto {
  painel: ReguaCobrancaPainelDto;
  avisosGerados: AvisoCobrancaDto[];
}

export interface RenegociacaoDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  clienteId: string;
  contasReceberIds: string[];
  valorOriginal: number;
  valorMora: number;
  valorMulta: number;
  valorTotal: number;
  numeroParcelas: number;
  status: StatusRenegociacaoValor;
  observacao: string | null;
  criadoEm: string;
}

export interface RenegociacaoFormModel {
  clienteId: string;
  contasReceberIds: string[];
  valorMora: string;
  valorMulta: string;
  numeroParcelas: string;
  observacao: string;
}

export interface CriarRenegociacaoPayload {
  clienteId: string;
  contasReceberIds: string[];
  valorMora?: number | null;
  valorMulta?: number | null;
  numeroParcelas: number;
  observacao?: string | null;
}

export interface AntecipacaoCarteiraItemDto {
  contaReceberId: string;
  clienteId: string;
  clienteNome: string;
  valor: number;
  vencimento: string;
  elegivel: boolean;
}

export interface AntecipacaoCarteiraDto {
  itens: AntecipacaoCarteiraItemDto[];
  valorTotal: number;
}

export interface AntecipacaoDto {
  id: string;
  empresaId: string;
  unidadeId: string;
  status: StatusAntecipacaoValor;
  valorBruto: number;
  desagioPercentual: number;
  valorLiquido: number;
  dataSimulacao: string;
  dataCessao: string | null;
  cedente: string;
  contaReceberIds: string[];
  contaBancariaId: string | null;
}

export interface SimularAntecipacaoPayload {
  contaReceberIds: string[];
  desagioPercentual: number;
  cedente: string | null;
}

export type SimularAntecipacaoResultDto = AntecipacaoDto;

export interface CederAntecipacaoPayload {
  contaBancariaId: string;
  dataCessao?: string | null;
}

export interface CompensarChequePayload {
  contaBancariaId: string | null;
  dataCompensacao?: string | null;
}

export interface OrcamentoFinanceiroDto {
  id: string;
  empresaId: string;
  unidadeId: string | null;
  ano: number;
  versao: VersaoOrcamentoFinanceiroValor;
  descricao: string;
  ativo: boolean;
}

export interface OrcamentoFinanceiroFormModel {
  ano: string;
  versao: VersaoOrcamentoFinanceiroValor | '';
  descricao: string;
  unidadeId: string;
}

export interface CriarOrcamentoFinanceiroPayload {
  ano: number;
  versao: VersaoOrcamentoFinanceiroValor;
  descricao: string;
  unidadeId?: string | null;
}

export interface EditarOrcamentoFinanceiroPayload {
  descricao: string;
  ativo: boolean;
}

export interface DreLinhaDto {
  conta: string;
  orcado: number;
  realizado: number;
  variacaoPercentual: number;
  alerta80: boolean;
  alerta100: boolean;
}

export interface DreOrcamentoDto {
  orcamentoId: string;
  linhas: DreLinhaDto[];
  totalOrcado: number;
  totalRealizado: number;
}

export type OrigemCotacaoMoeda = 'Manual' | 'Bacen';

export interface CotacaoMoedaDto {
  id: string;
  empresaId?: string;
  moeda: string;
  data: string;
  taxaCompra: number;
  taxaVenda: number;
  taxaPtax?: number;
  origem?: OrigemCotacaoMoeda;
  fonte: string | null;
}

export interface CotacaoMoedaFormModel {
  moeda: string;
  data: string;
  taxaCompra: string;
  taxaVenda: string;
}

export interface CriarCotacaoMoedaPayload {
  moeda: string;
  data: string;
  taxaCompra: number;
  taxaVenda: number;
}

export interface AtualizarCotacaoMoedaPayload {
  taxaCompra: number;
  taxaVenda: number;
}

export interface SincronizarPtaxPayload {
  moeda?: string;
  data?: string;
}

export interface ExposicaoCambialItemDto {
  moeda: string;
  valorExposto: number;
  valorEmReais: number;
  variacaoCambial: number;
  taxa?: number;
}

export interface ExposicaoCambialDto {
  itens: ExposicaoCambialItemDto[];
  totalExpostoReais: number;
  cotacaoPendente?: boolean;
  mensagem?: string | null;
}

export type EscopoListagemParams = FiltroEscopoFinanceiro & {
  escopo?: EscopoFinanceiroValor;
};

export interface ConfiguracaoFinanceiraDto {
  empresaId: string;
  sicoobHabilitado: boolean;
  sicoobHomologacao: boolean;
  sicoobClientId: string | null;
  sicoobNumeroCliente: string | null;
  sicoobNumeroContaCorrente: string | null;
  sicoobChavePix: string | null;
  possuiToken: boolean;
  possuiCertificado: boolean;
  certificadoValidoAte: string | null;
  sicoobContaBancariaId: string | null;
  multaAtrasoPercentual: number;
  jurosMoraMensalPercentual: number;
}

export interface SalvarConfiguracaoFinanceiraPayload {
  sicoobHabilitado: boolean;
  sicoobHomologacao: boolean;
  sicoobClientId: string | null;
  sicoobNumeroCliente: string | null;
  sicoobNumeroContaCorrente: string | null;
  sicoobChavePix: string | null;
  sicoobToken: string | null;
  sicoobCertificadoPfxBase64: string | null;
  sicoobCertificadoSenha: string | null;
  removerCertificado: boolean;
  sicoobContaBancariaId: string | null;
  multaAtrasoPercentual?: number | null;
  jurosMoraMensalPercentual?: number | null;
}

export interface ConfiguracaoFinanceiraFormModel {
  sicoobHabilitado: boolean;
  sicoobHomologacao: boolean;
  sicoobClientId: string;
  sicoobNumeroCliente: string;
  sicoobNumeroContaCorrente: string;
  sicoobChavePix: string;
  sicoobToken: string;
  sicoobCertificadoSenha: string;
  removerCertificado: boolean;
  sicoobContaBancariaId: string;
  multaAtrasoPercentual: string;
  jurosMoraMensalPercentual: string;
}
