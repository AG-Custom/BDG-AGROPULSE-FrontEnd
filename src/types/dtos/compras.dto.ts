export type SolicitacaoCompraStatusValor =
  | 'Aberta'
  | 'EmCotacao'
  | 'Atendida'
  | 'Cancelada'
  | 'Aprovada'
  | 'Recusada';
export type TipoFretePedidoCompraValor = 'Cif' | 'Fob' | 'SemFrete';
export type CotacaoCompraStatusValor =
  | 'Aberta'
  | 'Enviada'
  | 'EmResposta'
  | 'Encerrada'
  | 'Cancelada';

export type ContratoFornecimentoStatusValor = 'Vigente' | 'Vencido' | 'Cancelado';
export type SeveridadeAlertaFornecimentoValor = 'Info' | 'Alerta' | 'Critico';
export type PedidoCompraStatusValor =
  | 'Rascunho'
  | 'AguardandoAprovacao'
  | 'Enviado'
  | 'RecebidoParcial'
  | 'Recebido'
  | 'Cancelado';
export type UrgenciaCompraValor = 'Baixa' | 'Normal' | 'Alta' | 'Urgente';
export type RecebimentoCompraStatusValor =
  | 'EmConferencia'
  | 'Confirmado'
  | 'Cancelado'
  | 'Estornado';
export type OrigemRecebimentoCompraValor = 'Xml' | 'Manual';

export interface SolicitacaoCompraItemDto {
  id: string;
  produtoId: string;
  quantidade: number;
}

export interface SolicitacaoCompraDto {
  id: string;
  solicitanteUsuarioId: string;
  status: SolicitacaoCompraStatusValor;
  observacao: string | null;
  urgencia: UrgenciaCompraValor;
  justificativa: string | null;
  createdAt: string;
  itens: SolicitacaoCompraItemDto[];
  decididoPorUsuarioId: string | null;
  decididoEm: string | null;
  motivoRecusa: string | null;
}

export interface ItemCotacaoDto {
  id: string;
  produtoId: string;
  quantidade: number;
}

export interface RespostaCotacaoDto {
  id: string;
  fornecedorId: string;
  itemCotacaoId: string;
  precoUnitario: number;
  prazoEntregaDias: number;
  condicoesComerciais: string | null;
  validadeProposta: string | null;
  vencedora: boolean;
}

export interface EnvioCotacaoDto {
  id: string;
  fornecedorId: string;
  email: string | null;
  enviadoEm: string;
}

export interface CotacaoCompraDto {
  id: string;
  solicitacaoCompraId: string | null;
  dataLimite: string;
  status: CotacaoCompraStatusValor;
  observacao: string | null;
  enviadoEm: string | null;
  createdAt: string;
  itens: ItemCotacaoDto[];
  respostas: RespostaCotacaoDto[];
  envios: EnvioCotacaoDto[];
  pedidosGeradosEm: string | null;
}

export interface ItemContratoFornecimentoDto {
  id: string;
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
}

export interface ContratoFornecimentoDto {
  id: string;
  fornecedorId: string;
  numero: string;
  vigenciaInicio: string;
  vigenciaFim: string;
  valorTotal: number | null;
  observacao: string | null;
  status: ContratoFornecimentoStatusValor;
  createdAt: string;
  itens: ItemContratoFornecimentoDto[];
}

export interface ContratoFornecimentoAlertaDto {
  contratoId: string;
  numero: string;
  fornecedorId: string;
  status: ContratoFornecimentoStatusValor;
  vigenciaFim: string;
  diasParaVencimento: number;
  severidade: SeveridadeAlertaFornecimentoValor;
  mensagem: string;
}

export interface ComparativoCotacaoPropostaDto {
  fornecedorId: string;
  precoUnitario: number;
  total: number;
  prazoEntregaDias: number;
  condicoesComerciais: string | null;
  validadeProposta: string | null;
  respostaId: string;
  vencedora: boolean;
  menorPreco: boolean;
}

export interface ComparativoCotacaoItemDto {
  itemCotacaoId: string;
  produtoId: string;
  quantidade: number;
  propostas: ComparativoCotacaoPropostaDto[];
}

export interface ComparativoCotacaoDto {
  cotacaoCompraId: string;
  itens: ComparativoCotacaoItemDto[];
}

export interface PedidoCompraItemDto {
  id: string;
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

export interface PedidoCompraDto {
  id: string;
  fornecedorId: string;
  cotacaoCompraId: string | null;
  status: PedidoCompraStatusValor;
  valorTotal: number;
  observacao: string | null;
  createdAt: string;
  itens: PedidoCompraItemDto[];
  numero: number;
  fornecedorNome: string | null;
  previsaoEntrega: string | null;
  condicaoPagamento: string | null;
  tipoFrete: TipoFretePedidoCompraValor | null;
  valorFrete: number;
  responsavelUsuarioId: string | null;
  emailEnviadoPara: string | null;
}

export interface AlcadaAprovacaoCompraDto {
  id: string;
  valorMinimo: number;
  valorMaximo: number;
  perfil: string;
  ordem: number;
}

export interface ComprasConfigDto {
  fluxoCompletoHabilitado: boolean;
}

export interface DivergenciaFiscalEntradaDto {
  campo: string;
  rotulo: string;
  valorNota: string | null;
  valorCadastro: string | null;
}

export interface CompararFiscalEntradaPayload {
  produtoId?: string | null;
  ncm?: string | null;
  cest?: string | null;
  origem?: string | null;
  cstIcms?: string | null;
  csosn?: string | null;
  aliquotaIcms?: number | null;
}

export interface CompararFiscalEntradaDto {
  divergencias: DivergenciaFiscalEntradaDto[];
}

export interface PreviewRecebimentoXmlItemTributacaoDto {
  origem: string | null;
  cstIcms: string | null;
  csosn: string | null;
  baseIcms: number | null;
  aliquotaIcms: number | null;
  valorIcms: number | null;
  valorIcmsDesonerado: number | null;
  cstIpi: string | null;
  valorIpi: number | null;
  cstPis: string | null;
  cstCofins: string | null;
  baseDifal: number | null;
  valorDifal: number | null;
}

export interface PreviewRecebimentoXmlItemDto {
  codigoProdutoXml: string;
  descricaoProdutoXml: string | null;
  produtoId: string | null;
  produtoDescricao: string | null;
  ncm: string | null;
  cfop: string | null;
  unidade: string | null;
  unidadeMedidaId?: string | null;
  ean: string | null;
  quantidade: number;
  custoUnitario: number;
  valorTotal: number | null;
  numeroLote: string | null;
  dataValidade: string | null;
  informacaoAdicional: string | null;
  tributacao: PreviewRecebimentoXmlItemTributacaoDto;
  fatorDivisaoNfe: number;
  quantidadeEstoque: number;
  custoUnitarioEstoque: number;
  marcaXml: string | null;
  cest?: string | null;
  divergenciasFiscais?: DivergenciaFiscalEntradaDto[] | null;
}

export interface ConverterQuantidadeNfePayload {
  produtoId?: string | null;
  quantidade: number;
  custoUnitario: number;
  /** uCom do item na nota; se for a unidade de estoque do produto, o backend usa fator 1. */
  unidade?: string | null;
}

export interface ConverterQuantidadeNfeDto {
  fatorDivisaoNfe: number;
  quantidadeEstoque: number;
  custoUnitarioEstoque: number;
}

export interface PreviewRecebimentoXmlEmitenteDto {
  documento: string | null;
  razaoSocial: string | null;
  nomeFantasia: string | null;
  inscricaoEstadual: string | null;
  inscricaoMunicipal: string | null;
  telefone: string | null;
  logradouro: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string | null;
  uf: string | null;
  cep: string | null;
}

export interface PreviewRecebimentoXmlFaturaDto {
  numero: string | null;
  valorOriginal: number | null;
  valorDesconto: number | null;
  valorLiquido: number | null;
}

export interface PreviewRecebimentoXmlPagamentoDto {
  indicadorPagamento: string | null;
  formaPagamento: string | null;
  valor: number | null;
}

export interface PreviewRecebimentoXmlTotaisDto {
  totalProdutos: number | null;
  totalDesconto: number | null;
  totalNota: number | null;
  totalFrete: number | null;
  totalSeguro: number | null;
  totalOutras: number | null;
  totalBaseIcms: number | null;
  totalValorIcms: number | null;
  totalIcmsDesonerado: number | null;
  totalBaseIcmsSt: number | null;
  totalValorIcmsSt: number | null;
  totalIpi: number | null;
  totalBaseDifal: number | null;
  totalValorDifal: number | null;
  tipoFrete: string | null;
}

export interface DuplicataRecebimentoDto {
  numero: string | null;
  vencimento: string;
  valor: number;
  formaPagamento?: string | null;
  centroCustoId?: string | null;
  planoContas?: string | null;
}

export interface PreviewRecebimentoXmlDto {
  fornecedorId: string | null;
  fornecedorNome: string | null;
  emitente: PreviewRecebimentoXmlEmitenteDto | null;
  chaveAcesso: string | null;
  numeroNota: string | null;
  serie: string | null;
  naturezaOperacao: string | null;
  dataEmissao: string | null;
  totais: PreviewRecebimentoXmlTotaisDto;
  fatura: PreviewRecebimentoXmlFaturaDto | null;
  informacoesComplementares: string | null;
  informacoesFisco: string | null;
  itens: PreviewRecebimentoXmlItemDto[];
  duplicatas: DuplicataRecebimentoDto[];
  pagamentos: PreviewRecebimentoXmlPagamentoDto[];
}

export interface RecebimentoCompraItemDto {
  id: string;
  produtoId: string;
  codigoProdutoXml: string | null;
  quantidadeNota: number;
  quantidadeRecebida: number;
  custoUnitario: number;
  numeroLote: string | null;
  dataValidade: string | null;
}

export interface RecebimentoCompraDivergenciaDto {
  id: string;
  tipo: string;
  descricao: string;
  itemId: string | null;
  quantidadeEsperada: number | null;
  quantidadeInformada: number | null;
}

export interface RecebimentoCompraDto {
  id: string;
  fornecedorId: string;
  pedidoCompraId: string | null;
  notaFiscalId: string | null;
  chaveAcesso: string | null;
  numeroNota: string | null;
  serie: string | null;
  origem: OrigemRecebimentoCompraValor;
  status: RecebimentoCompraStatusValor;
  createdAt: string;
  itens: RecebimentoCompraItemDto[];
  divergencias: RecebimentoCompraDivergenciaDto[];
  dadosNfe?: PreviewRecebimentoXmlDto | null;
  localizacaoEstoque?: string | null;
  gerarLancamentosEfdContribuicoes?: boolean;
  motivoEstorno?: string | null;
  estornadoPorUsuarioId?: string | null;
  estornadoEm?: string | null;
}

export interface EstornarRecebimentoCompraPayload {
  motivo: string;
}

export interface HistoricoCompraDto {
  id: string;
  fornecedorId: string;
  produtoId: string;
  recebimentoCompraId: string | null;
  pedidoCompraId: string | null;
  quantidade: number;
  precoUnitario: number;
  dataOcorrencia: string;
}

export interface EvolucaoPrecoCompraDto {
  data: string;
  precoUnitario: number;
  fornecedorId: string;
}

export interface ItemQuantidadePayload {
  produtoId: string;
  quantidade: number;
}

export interface ItemPedidoCompraPayload {
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
}

export interface CriarSolicitacaoCompraPayload {
  itens: ItemQuantidadePayload[];
  observacao?: string | null;
  urgencia?: UrgenciaCompraValor;
  justificativa?: string | null;
}

export interface CriarCotacaoCompraPayload {
  dataLimite: string;
  itens: ItemQuantidadePayload[];
  solicitacaoCompraId?: string | null;
  observacao?: string | null;
}

export interface ResponderCotacaoPayload {
  fornecedorId: string;
  itemCotacaoId: string;
  precoUnitario: number;
  prazoEntregaDias: number;
  condicoesComerciais?: string | null;
  validadeProposta?: string | null;
}

export interface EnviarCotacaoPayload {
  fornecedorIds: string[];
}

export interface ItemContratoFornecimentoPayload {
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
}

export interface CriarContratoFornecimentoPayload {
  fornecedorId: string;
  numero: string;
  vigenciaInicio: string;
  vigenciaFim: string;
  itens: ItemContratoFornecimentoPayload[];
  valorTotal?: number | null;
  observacao?: string | null;
}

export interface AtualizarContratoFornecimentoPayload {
  numero: string;
  vigenciaInicio: string;
  vigenciaFim: string;
  itens: ItemContratoFornecimentoPayload[];
  valorTotal?: number | null;
  observacao?: string | null;
}

export interface ListarContratosFornecimentoParams {
  status?: ContratoFornecimentoStatusValor;
}

export interface CriarPedidoCompraPayload {
  fornecedorId: string;
  itens: ItemPedidoCompraPayload[];
  cotacaoCompraId?: string | null;
  observacao?: string | null;
  previsaoEntrega?: string | null;
  condicaoPagamento?: string | null;
  tipoFrete?: TipoFretePedidoCompraValor | null;
  valorFrete?: number;
  responsavelUsuarioId?: string | null;
}

export interface RecusarSolicitacaoCompraPayload {
  motivo: string;
}

export interface DefinirVencedorCotacaoPayload {
  itemCotacaoId: string;
  respostaId: string | null;
}

export interface DefinirAlcadaAprovacaoPayload {
  valorMinimo: number;
  valorMaximo: number;
  perfil: string;
  ordem: number;
}

export interface DefinirAlcadasAprovacaoPayload {
  alcadas: DefinirAlcadaAprovacaoPayload[];
}

export interface SalvarComprasConfigPayload {
  fluxoCompletoHabilitado: boolean;
}

export interface PreviewXmlRecebimentoPayload {
  xmlConteudo: string;
}

export interface ItemRecebimentoPayload {
  produtoId: string;
  codigoProdutoXml?: string | null;
  quantidadeNota: number;
  quantidadeRecebida: number;
  custoUnitario: number;
  numeroLote?: string | null;
  dataValidade?: string | null;
}

export interface CriarRecebimentoPayload {
  fornecedorId: string;
  pedidoCompraId?: string | null;
  xmlConteudo?: string | null;
  chaveAcesso?: string | null;
  numeroNota?: string | null;
  serie?: string | null;
  itens: ItemRecebimentoPayload[];
  localizacaoEstoque?: string | null;
  gerarLancamentosEfdContribuicoes?: boolean;
}

export interface AtualizarItemRecebimentoPayload {
  itemId: string;
  quantidadeRecebida: number;
  numeroLote?: string | null;
  dataValidade?: string | null;
  custoUnitario?: number | null;
}

export interface AtualizarItensRecebimentoPayload {
  itens: AtualizarItemRecebimentoPayload[];
}

export interface RegistrarDivergenciaRecebimentoPayload {
  tipo: string;
  descricao: string;
  itemId?: string | null;
  quantidadeEsperada?: number | null;
  quantidadeInformada?: number | null;
}

export interface DuplicataRecebimentoPayload {
  numero?: string | null;
  vencimento: string;
  valor: number;
  formaPagamento?: string | null;
  centroCustoId?: string | null;
  planoContas?: string | null;
}

export interface PrecificacaoItemRecebimentoPayload {
  produtoId: string;
  tipoCusto?: string | null;
  custoUnitario?: number | null;
  margemLucroPercentual?: number | null;
  precoVenda?: number | null;
}

export interface ConfirmarRecebimentoPayload {
  duplicatas?: DuplicataRecebimentoPayload[] | null;
  precificacoes?: PrecificacaoItemRecebimentoPayload[] | null;
  informacaoComplementarEntrada?: string | null;
  centroCustoId?: string | null;
  planoContas?: string | null;
  localizacaoEstoque?: string | null;
  gerarLancamentosEfdContribuicoes?: boolean;
}

export interface ListarSolicitacoesCompraParams {
  status?: SolicitacaoCompraStatusValor;
}

export interface ListarCotacoesCompraParams {
  status?: CotacaoCompraStatusValor;
}

export interface ListarPedidosCompraParams {
  status?: PedidoCompraStatusValor;
  fornecedorId?: string;
  de?: string;
  ate?: string;
}

export interface ListarRecebimentosCompraParams {
  status?: RecebimentoCompraStatusValor;
  pedidoCompraId?: string;
}

export interface ListarHistoricoComprasParams {
  fornecedorId?: string;
  produtoId?: string;
  dataInicio?: string;
  dataFim?: string;
}

export interface ListarEvolucaoPrecoComprasParams {
  produtoId: string;
  fornecedorId?: string;
}
