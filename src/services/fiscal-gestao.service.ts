import { api } from 'services/api';
import type {
  AtivarContingenciaPayload,
  CalcularFunruralPayload,
  CalcularImpostosPayload,
  CalculoImpostosDto,
  CancelarNotaFiscalPayload,
  CartaCorrecaoDto,
  CartaCorrecaoPayload,
  CfopDto,
  CfopOverrideLogDto,
  CfopOverridePayload,
  ConfigFunruralDto,
  ConfigFunruralPayload,
  ContingenciaStatusDto,
  CriarMvaNcmUfPayload,
  CriarNcmPisCofinsPayload,
  DanfeDto,
  EditarMvaNcmUfPayload,
  EditarNcmPisCofinsPayload,
  EmitirCtePayload,
  EmitirMdfePayload,
  FilaContingenciaDto,
  FunruralCalculoDto,
  GerarGnrePayload,
  GuiaGnreDto,
  IcmsDto,
  InutilizacaoPayload,
  ListarNotasFiscaisParams,
  ManifestacaoDestinatarioDto,
  ManifestarDestinatarioPayload,
  FiltroNfeRecebida,
  NfeRecebidaDto,
  SincronizarNfesRecebidasDto,
  XmlNfeRecebidaDto,
  MvaNcmUfDto,
  NcmPisCofinsDto,
  NotaFiscalGestaoDto,
  NumeracaoInutilizadaDto,
  RegimeTributarioCnpjDto,
  RegimeTributarioCnpjPayload,
  RelacionarCfopSaidaPayload,
  RelacionarIcmsSaidaPayload,
  ReprocessarContingenciaDto,
  SugestaoModeloDocumentoDto,
  VendaPendenteEmissaoDto,
  SugerirCompletoParams,
  SugestaoTributacaoCompletaDto,
  TipoCodigoIcms,
  XmlNotaDto,
} from 'types/dtos/fiscal-gestao.dto';

export interface EmitirNfePayload {
  enderecoId: string; indicadorInscricaoEstadual: number;
  codigoMunicipioDestinatario: string; inscricaoEstadualDestinatario: string | null;
  consumidorFinal: boolean; presencaComprador: number; naturezaOperacao: string; formaPagamento: string;
}
export const fiscalGestaoService = {
  consultarFocus(id: string): Promise<NotaFiscalGestaoDto> {
    return api.post<NotaFiscalGestaoDto>(`/notas-fiscais/${id}/consultar-focus`).then(r => r.data);
  },
  arquivoOficial(id: string, tipo: 'pdf' | 'html' | 'xml' | 'cancelamento'): Promise<Blob> {
    return api.get<Blob>(`/notas-fiscais/${id}/arquivo/${tipo}`, { responseType: 'blob' }).then(r => r.data);
  },
  listarNotas(params?: ListarNotasFiscaisParams): Promise<NotaFiscalGestaoDto[]> {
    return api.get<NotaFiscalGestaoDto[]>('/notas-fiscais', { params }).then((r) => r.data);
  },

  listarPendentesEmissao(): Promise<VendaPendenteEmissaoDto[]> {
    return api.get<VendaPendenteEmissaoDto[]>('/notas-fiscais/pendentes-emissao').then((r) => r.data);
  },

  obterNota(id: string): Promise<NotaFiscalGestaoDto> {
    return api.get<NotaFiscalGestaoDto>(`/notas-fiscais/${id}`).then((r) => r.data);
  },

  sugerirModelo(pedidoId: string, enderecoId: string): Promise<SugestaoModeloDocumentoDto> {
    return api
      .get<SugestaoModeloDocumentoDto>(`/notas-fiscais/sugerir-modelo/${pedidoId}`, { params: { enderecoId } })
      .then((r) => r.data);
  },

  emitirNfe(pedidoId: string, payload: EmitirNfePayload): Promise<NotaFiscalGestaoDto> {
    return api
      .post<NotaFiscalGestaoDto>(`/notas-fiscais/emitir-nfe/${pedidoId}`, payload)
      .then((r) => r.data);
  },

  emitirNfcePedido(pedidoId: string, payload: EmitirNfePayload): Promise<NotaFiscalGestaoDto> {
    return api
      .post<NotaFiscalGestaoDto>(`/notas-fiscais/emitir-nfce-pedido/${pedidoId}`, payload)
      .then((r) => r.data);
  },

  emitirNfce(pdvVendaId: string): Promise<NotaFiscalGestaoDto> {
    return api
      .post<NotaFiscalGestaoDto>(`/notas-fiscais/emitir-nfce/${pdvVendaId}`)
      .then((r) => r.data);
  },

  emitirCte(payload: EmitirCtePayload): Promise<NotaFiscalGestaoDto> {
    return api.post<NotaFiscalGestaoDto>('/notas-fiscais/emitir-cte', payload).then((r) => r.data);
  },

  emitirMdfe(payload: EmitirMdfePayload): Promise<NotaFiscalGestaoDto> {
    return api
      .post<NotaFiscalGestaoDto>('/notas-fiscais/emitir-mdfe', payload)
      .then((r) => r.data);
  },

  emitirNfeDevolucao(devolucaoId: string): Promise<NotaFiscalGestaoDto> {
    return api
      .post<NotaFiscalGestaoDto>(`/notas-fiscais/nfe-devolucao/${devolucaoId}`)
      .then((r) => r.data);
  },

  cancelarNota(
    id: string,
    payload: CancelarNotaFiscalPayload,
  ): Promise<NotaFiscalGestaoDto> {
    return api
      .post<NotaFiscalGestaoDto>(`/notas-fiscais/${id}/cancelar`, payload)
      .then((r) => r.data);
  },

  registrarCce(id: string, payload: CartaCorrecaoPayload): Promise<CartaCorrecaoDto> {
    return api
      .post<CartaCorrecaoDto>(`/notas-fiscais/${id}/cce`, payload)
      .then((r) => r.data);
  },

  obterDanfe(id: string): Promise<DanfeDto> {
    return api.get<DanfeDto>(`/notas-fiscais/${id}/danfe`).then((r) => r.data);
  },

  obterXml(id: string): Promise<XmlNotaDto> {
    return api.get<XmlNotaDto>(`/notas-fiscais/${id}/xml`).then((r) => r.data);
  },

  sugerirCompleto(
    produtoId: string,
    params?: SugerirCompletoParams,
  ): Promise<SugestaoTributacaoCompletaDto> {
    return api
      .get<SugestaoTributacaoCompletaDto>(`/fiscal/sugerir-completo/${produtoId}`, { params })
      .then((r) => r.data);
  },

  cfopOverride(payload: CfopOverridePayload): Promise<CfopOverrideLogDto> {
    return api.post<CfopOverrideLogDto>('/fiscal/cfop-override', payload).then((r) => r.data);
  },

  statusContingencia(): Promise<ContingenciaStatusDto> {
    return api
      .get<ContingenciaStatusDto>('/fiscal/contingencia/status')
      .then((r) => r.data);
  },

  ativarContingencia(payload: AtivarContingenciaPayload): Promise<ContingenciaStatusDto> {
    return api
      .post<ContingenciaStatusDto>('/fiscal/contingencia/ativar', payload)
      .then((r) => r.data);
  },

  desativarContingencia(): Promise<ContingenciaStatusDto> {
    return api
      .post<ContingenciaStatusDto>('/fiscal/contingencia/desativar')
      .then((r) => r.data);
  },

  pendentesContingencia(): Promise<FilaContingenciaDto[]> {
    return api
      .get<FilaContingenciaDto[]>('/fiscal/contingencia/pendentes')
      .then((r) => r.data);
  },

  reprocessarContingencia(): Promise<ReprocessarContingenciaDto> {
    return api
      .post<ReprocessarContingenciaDto>('/fiscal/contingencia/reprocessar')
      .then((r) => r.data);
  },

  alertaContingencia168h(): Promise<NotaFiscalGestaoDto[]> {
    return api
      .get<NotaFiscalGestaoDto[]>('/fiscal/contingencia/alerta-168h')
      .then((r) => r.data);
  },

  listarInutilizacoes(): Promise<NumeracaoInutilizadaDto[]> {
    return api
      .get<NumeracaoInutilizadaDto[]>('/fiscal/inutilizacoes')
      .then((r) => r.data);
  },

  criarInutilizacao(payload: InutilizacaoPayload): Promise<NumeracaoInutilizadaDto> {
    return api
      .post<NumeracaoInutilizadaDto>('/fiscal/inutilizacoes', payload)
      .then((r) => r.data);
  },

  listarNcmPisCofins(): Promise<NcmPisCofinsDto[]> {
    return api.get<NcmPisCofinsDto[]>('/fiscal/ncm-pis-cofins').then((r) => r.data);
  },

  listarCfops(): Promise<CfopDto[]> {
    return api.get<CfopDto[]>('/fiscal/cfops').then((r) => r.data);
  },

  relacionarCfopSaida(codigo: string, payload: RelacionarCfopSaidaPayload): Promise<CfopDto> {
    return api.put<CfopDto>(`/fiscal/cfops/${codigo}/saida`, payload).then((r) => r.data);
  },

  listarIcms(): Promise<IcmsDto[]> {
    return api.get<IcmsDto[]>('/fiscal/icms').then((r) => r.data);
  },

  relacionarIcmsSaida(
    tipo: TipoCodigoIcms,
    codigo: string,
    payload: RelacionarIcmsSaidaPayload,
  ): Promise<IcmsDto> {
    return api.put<IcmsDto>(`/fiscal/icms/${tipo}/${codigo}/saida`, payload).then((r) => r.data);
  },

  criarNcmPisCofins(payload: CriarNcmPisCofinsPayload): Promise<NcmPisCofinsDto> {
    return api.post<NcmPisCofinsDto>('/fiscal/ncm-pis-cofins', payload).then((r) => r.data);
  },

  editarNcmPisCofins(id: string, payload: EditarNcmPisCofinsPayload): Promise<NcmPisCofinsDto> {
    return api
      .put<NcmPisCofinsDto>(`/fiscal/ncm-pis-cofins/${id}`, payload)
      .then((r) => r.data);
  },

  listarMvaNcmUf(): Promise<MvaNcmUfDto[]> {
    return api.get<MvaNcmUfDto[]>('/fiscal/mva-ncm-uf').then((r) => r.data);
  },

  criarMvaNcmUf(payload: CriarMvaNcmUfPayload): Promise<MvaNcmUfDto> {
    return api.post<MvaNcmUfDto>('/fiscal/mva-ncm-uf', payload).then((r) => r.data);
  },

  editarMvaNcmUf(id: string, payload: EditarMvaNcmUfPayload): Promise<MvaNcmUfDto> {
    return api.put<MvaNcmUfDto>(`/fiscal/mva-ncm-uf/${id}`, payload).then((r) => r.data);
  },

  calcularImpostos(payload: CalcularImpostosPayload): Promise<CalculoImpostosDto> {
    return api
      .post<CalculoImpostosDto>('/fiscal/calcular-impostos', payload)
      .then((r) => r.data);
  },

  listarGnre(): Promise<GuiaGnreDto[]> {
    return api.get<GuiaGnreDto[]>('/fiscal/gnre').then((r) => r.data);
  },

  gerarGnre(payload: GerarGnrePayload): Promise<GuiaGnreDto> {
    return api.post<GuiaGnreDto>('/fiscal/gnre/gerar', payload).then((r) => r.data);
  },

  obterFunrural(): Promise<ConfigFunruralDto> {
    return api.get<ConfigFunruralDto>('/fiscal/funrural/config').then((r) => r.data);
  },

  salvarFunrural(payload: ConfigFunruralPayload): Promise<ConfigFunruralDto> {
    return api
      .put<ConfigFunruralDto>('/fiscal/funrural/config', payload)
      .then((r) => r.data);
  },

  calcularFunrural(payload: CalcularFunruralPayload): Promise<FunruralCalculoDto> {
    return api
      .post<FunruralCalculoDto>('/fiscal/funrural/calcular', payload)
      .then((r) => r.data);
  },

  listarRegimesCnpj(): Promise<RegimeTributarioCnpjDto[]> {
    return api
      .get<RegimeTributarioCnpjDto[]>('/fiscal/regimes-cnpj')
      .then((r) => r.data);
  },

  criarRegimeCnpj(payload: RegimeTributarioCnpjPayload): Promise<RegimeTributarioCnpjDto> {
    return api
      .post<RegimeTributarioCnpjDto>('/fiscal/regimes-cnpj', payload)
      .then((r) => r.data);
  },

  editarRegimeCnpj(
    id: string,
    payload: RegimeTributarioCnpjPayload,
  ): Promise<RegimeTributarioCnpjDto> {
    return api
      .put<RegimeTributarioCnpjDto>(`/fiscal/regimes-cnpj/${id}`, payload)
      .then((r) => r.data);
  },

  manifestar(payload: ManifestarDestinatarioPayload): Promise<ManifestacaoDestinatarioDto> {
    return api
      .post<ManifestacaoDestinatarioDto>('/fiscal/sefaz/manifestar', payload)
      .then((r) => r.data);
  },

  listarNfesRecebidas(filtro: FiltroNfeRecebida): Promise<NfeRecebidaDto[]> {
    return api
      .get<NfeRecebidaDto[]>('/fiscal/nfes-recebidas', { params: { filtro } })
      .then((r) => r.data);
  },

  sincronizarNfesRecebidas(): Promise<SincronizarNfesRecebidasDto> {
    return api
      .post<SincronizarNfesRecebidasDto>('/fiscal/nfes-recebidas/sincronizar')
      .then((r) => r.data);
  },

  obterXmlNfeRecebida(id: string): Promise<XmlNfeRecebidaDto> {
    return api
      .get<XmlNfeRecebidaDto>(`/fiscal/nfes-recebidas/${id}/xml`)
      .then((r) => r.data);
  },
};
