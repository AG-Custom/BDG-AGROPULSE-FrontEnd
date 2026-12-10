import { api } from 'services/api';
import type { ExportacaoFormatoValor, OrigemVendaReceberValor } from 'constants/enums';
import type {
  BaixaTituloDto,
  EncargosAtrasoDto,
  GerarRecorrentesDto,
  LancamentoRecorrenteDto,
  SalvarLancamentoRecorrentePayload,
  BaixarContaPagarPayload,
  EstornarBaixaTituloPayload,
  BaixarContaReceberPayload,
  CancelamentoParcelasVendaDto,
  CondicaoPagamentoDto,
  ConfigFormaPagamentoDto,
  ContaPagarDto,
  ContaReceberDto,
  ContaReceberGrupoDto,
  CriarCondicaoPagamentoPayload,
  CriarConfigFormaPagamentoPayload,
  CriarContaPagarPayload,
  CriarContaReceberPayload,
  EditarCondicaoPagamentoPayload,
  EditarConfigFormaPagamentoPayload,
  ListarContasPagarParams,
  ListarContasReceberParams,
  UpsertTaxaFormaPagamentoPayload,
} from 'types/dtos/financeiro.dto';

export const financeiroService = {
  listarCondicoesPagamento(): Promise<CondicaoPagamentoDto[]> {
    return api
      .get<CondicaoPagamentoDto[]>('/condicoes-pagamento')
      .then((r) => r.data);
  },

  obterCondicaoPagamento(id: string): Promise<CondicaoPagamentoDto> {
    return api
      .get<CondicaoPagamentoDto>(`/condicoes-pagamento/${id}`)
      .then((r) => r.data);
  },

  criarCondicaoPagamento(
    payload: CriarCondicaoPagamentoPayload,
  ): Promise<CondicaoPagamentoDto> {
    return api
      .post<CondicaoPagamentoDto>('/condicoes-pagamento', payload)
      .then((r) => r.data);
  },

  editarCondicaoPagamento(
    id: string,
    payload: EditarCondicaoPagamentoPayload,
  ): Promise<CondicaoPagamentoDto> {
    return api
      .put<CondicaoPagamentoDto>(`/condicoes-pagamento/${id}`, payload)
      .then((r) => r.data);
  },

  inativarCondicaoPagamento(id: string, justificativa: string): Promise<void> {
    return api.patch(`/condicoes-pagamento/${id}/inativar`, { justificativa }).then(() => undefined);
  },

  ativarCondicaoPagamento(id: string): Promise<void> {
    return api.patch(`/condicoes-pagamento/${id}/ativar`).then(() => undefined);
  },

  listarContasReceber(params?: ListarContasReceberParams): Promise<ContaReceberDto[]> {
    return api
      .get<ContaReceberDto[]>('/contas-receber', { params })
      .then((r) => r.data);
  },

  exportarContasReceber(
    formato: ExportacaoFormatoValor,
    params?: ListarContasReceberParams,
  ): Promise<Blob> {
    return api
      .get<Blob>('/contas-receber', { params: { ...params, exportar: formato }, responseType: 'blob' })
      .then((r) => r.data);
  },

  listarBaixasContaReceber(id: string): Promise<BaixaTituloDto[]> {
    return api.get<BaixaTituloDto[]>(`/contas-receber/${id}/baixas`).then((r) => r.data);
  },

  calcularEncargosContaReceber(id: string, dataPagamento?: string): Promise<EncargosAtrasoDto> {
    return api
      .get<EncargosAtrasoDto>(`/contas-receber/${id}/encargos`, { params: { dataPagamento } })
      .then((r) => r.data);
  },

  baixarContaReceber(
    id: string,
    payload: BaixarContaReceberPayload,
  ): Promise<ContaReceberDto> {
    return api
      .post<ContaReceberDto>(`/contas-receber/${id}/baixar`, payload)
      .then((r) => r.data);
  },

  estornarBaixaContaReceber(id: string, payload: EstornarBaixaTituloPayload): Promise<ContaReceberDto> {
    return api
      .post<ContaReceberDto>(`/contas-receber/${id}/estornar-baixa`, payload)
      .then((r) => r.data);
  },

  cancelarContaReceber(id: string): Promise<ContaReceberDto> {
    return api
      .post<ContaReceberDto>(`/contas-receber/${id}/cancelar`)
      .then((r) => r.data);
  },

  listarContasReceberAgrupadas(params?: ListarContasReceberParams): Promise<ContaReceberGrupoDto[]> {
    return api
      .get<ContaReceberGrupoDto[]>('/contas-receber/agrupadas', { params })
      .then((r) => r.data);
  },

  obterVendaContasReceber(origem: OrigemVendaReceberValor, vendaId: string): Promise<ContaReceberGrupoDto> {
    return api
      .get<ContaReceberGrupoDto>(`/contas-receber/vendas/${origem}/${vendaId}`)
      .then((r) => r.data);
  },

  cancelarParcelasVenda(origem: OrigemVendaReceberValor, vendaId: string): Promise<CancelamentoParcelasVendaDto> {
    return api
      .post<CancelamentoParcelasVendaDto>(`/contas-receber/vendas/${origem}/${vendaId}/cancelar`)
      .then((r) => r.data);
  },

  listarContasPagar(params?: ListarContasPagarParams): Promise<ContaPagarDto[]> {
    return api
      .get<ContaPagarDto[]>('/contas-pagar', { params })
      .then((r) => r.data);
  },

  exportarContasPagar(
    formato: ExportacaoFormatoValor,
    params?: ListarContasPagarParams,
  ): Promise<Blob> {
    return api
      .get<Blob>('/contas-pagar', { params: { ...params, exportar: formato }, responseType: 'blob' })
      .then((r) => r.data);
  },

  listarBaixasContaPagar(id: string): Promise<BaixaTituloDto[]> {
    return api.get<BaixaTituloDto[]>(`/contas-pagar/${id}/baixas`).then((r) => r.data);
  },

  criarContaPagar(payload: CriarContaPagarPayload): Promise<ContaPagarDto> {
    return api.post<ContaPagarDto>('/contas-pagar', payload).then((r) => r.data);
  },

  criarContaReceber(payload: CriarContaReceberPayload): Promise<ContaReceberDto> {
    return api.post<ContaReceberDto>('/contas-receber', payload).then((r) => r.data);
  },

  baixarContaPagar(id: string, payload: BaixarContaPagarPayload): Promise<ContaPagarDto> {
    return api
      .post<ContaPagarDto>(`/contas-pagar/${id}/baixar`, payload)
      .then((r) => r.data);
  },

  estornarBaixaContaPagar(id: string, payload: EstornarBaixaTituloPayload): Promise<ContaPagarDto> {
    return api
      .post<ContaPagarDto>(`/contas-pagar/${id}/estornar-baixa`, payload)
      .then((r) => r.data);
  },

  cancelarContaPagar(id: string): Promise<ContaPagarDto> {
    return api
      .post<ContaPagarDto>(`/contas-pagar/${id}/cancelar`)
      .then((r) => r.data);
  },

  listarRecorrentes(): Promise<LancamentoRecorrenteDto[]> {
    return api.get<LancamentoRecorrenteDto[]>('/financeiro/recorrentes').then((r) => r.data);
  },

  criarRecorrente(payload: SalvarLancamentoRecorrentePayload): Promise<LancamentoRecorrenteDto> {
    return api.post<LancamentoRecorrenteDto>('/financeiro/recorrentes', payload).then((r) => r.data);
  },

  editarRecorrente(id: string, payload: SalvarLancamentoRecorrentePayload): Promise<LancamentoRecorrenteDto> {
    return api.put<LancamentoRecorrenteDto>(`/financeiro/recorrentes/${id}`, payload).then((r) => r.data);
  },

  definirRecorrenteAtivo(id: string, ativo: boolean): Promise<void> {
    return api
      .patch(`/financeiro/recorrentes/${id}/${ativo ? 'ativar' : 'inativar'}`)
      .then(() => undefined);
  },

  gerarRecorrentes(mes: number, ano: number): Promise<GerarRecorrentesDto> {
    return api.post<GerarRecorrentesDto>('/financeiro/recorrentes/gerar', { mes, ano }).then((r) => r.data);
  },

  listarFormasPagamentoConfig(): Promise<ConfigFormaPagamentoDto[]> {
    return api
      .get<ConfigFormaPagamentoDto[]>('/formas-pagamento-config')
      .then((r) => r.data);
  },

  obterFormaPagamentoConfig(id: string): Promise<ConfigFormaPagamentoDto> {
    return api
      .get<ConfigFormaPagamentoDto>(`/formas-pagamento-config/${id}`)
      .then((r) => r.data);
  },

  criarFormaPagamentoConfig(
    payload: CriarConfigFormaPagamentoPayload,
  ): Promise<ConfigFormaPagamentoDto> {
    return api
      .post<ConfigFormaPagamentoDto>('/formas-pagamento-config', payload)
      .then((r) => r.data);
  },

  editarFormaPagamentoConfig(
    id: string,
    payload: EditarConfigFormaPagamentoPayload,
  ): Promise<ConfigFormaPagamentoDto> {
    return api
      .put<ConfigFormaPagamentoDto>(`/formas-pagamento-config/${id}`, payload)
      .then((r) => r.data);
  },

  inativarFormaPagamentoConfig(id: string, justificativa: string): Promise<void> {
    return api
      .patch(`/formas-pagamento-config/${id}/inativar`, { justificativa })
      .then(() => undefined);
  },

  ativarFormaPagamentoConfig(id: string): Promise<void> {
    return api.patch(`/formas-pagamento-config/${id}/ativar`).then(() => undefined);
  },

  upsertTaxaFormaPagamento(
    id: string,
    payload: UpsertTaxaFormaPagamentoPayload,
  ): Promise<ConfigFormaPagamentoDto> {
    return api
      .put<ConfigFormaPagamentoDto>(`/formas-pagamento-config/${id}/taxas`, payload)
      .then((r) => r.data);
  },
};
