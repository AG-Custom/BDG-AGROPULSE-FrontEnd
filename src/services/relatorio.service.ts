import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import type {
  AlertaGerencialDto,
  ComissaoRepasseItemDto,
  ComissoesRepasseParams,
  ComissoesVendedorParams,
  ComissaoVendedorPedidoDto,
  ContasFinanceirasDto,
  CurvaAbcLucratividadeItemDto,
  CurvaAbcLucratividadeParams,
  DashboardKpisDto,
  DashboardParams,
  DesempenhoEquipeItemDto,
  DesempenhoEquipeParams,
  DespesaCentroCustoItemDto,
  DreCentroCustoDto,
  DreCentroCustoParams,
  DreDto,
  DreParams,
  GiroEstoqueItemDto,
  GiroEstoqueParams,
  InadimplenciaDto,
  MargemPorLoteItemDto,
  MargemPorLoteParams,
  RankingUnidadeItemDto,
  RankingUnidadesParams,
  RelatorioBarterDto,
  RentabilidadeItemDto,
  PeriodoRelatorioParams,
  RentabilidadeParams,
} from 'types/dtos/relatorio.dto';

function exportarBlob(
  path: string,
  formato: ExportacaoFormatoValor,
  params?: Record<string, unknown>,
): Promise<Blob> {
  return api
    .get<Blob>(path, {
      params: { ...params, exportar: formato },
      responseType: 'blob',
    })
    .then((r) => r.data);
}

export const relatorioService = {
  curvaAbcLucratividade(
    params?: CurvaAbcLucratividadeParams,
  ): Promise<CurvaAbcLucratividadeItemDto[]> {
    return api
      .get<CurvaAbcLucratividadeItemDto[]>('/relatorios/curva-abc-lucratividade', {
        params,
      })
      .then((r) => r.data);
  },

  exportarCurvaAbc(
    formato: ExportacaoFormatoValor,
    params?: Omit<CurvaAbcLucratividadeParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/curva-abc-lucratividade', formato, params);
  },

  comissoesVendedor(params?: ComissoesVendedorParams): Promise<ComissaoVendedorPedidoDto[]> {
    return api
      .get<ComissaoVendedorPedidoDto[]>('/relatorios/comissoes-vendedor', { params })
      .then((r) => r.data);
  },

  exportarComissoesVendedor(
    formato: ExportacaoFormatoValor,
    params?: Omit<ComissoesVendedorParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/comissoes-vendedor', formato, params);
  },

  comissoesRepasse(params?: ComissoesRepasseParams): Promise<ComissaoRepasseItemDto[]> {
    return api
      .get<ComissaoRepasseItemDto[]>('/relatorios/comissoes-repasse', { params })
      .then((r) => r.data);
  },

  exportarComissoes(
    formato: ExportacaoFormatoValor,
    params?: Omit<ComissoesRepasseParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/comissoes-repasse', formato, params);
  },

  giroEstoque(params?: GiroEstoqueParams): Promise<GiroEstoqueItemDto[]> {
    return api
      .get<GiroEstoqueItemDto[]>('/relatorios/giro-estoque', { params })
      .then((r) => r.data);
  },

  exportarGiroEstoque(
    formato: ExportacaoFormatoValor,
    params?: Omit<GiroEstoqueParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/giro-estoque', formato, params);
  },

  dashboard(params?: DashboardParams): Promise<DashboardKpisDto> {
    return api
      .get<DashboardKpisDto>('/relatorios/dashboard', { params })
      .then((r) => r.data);
  },

  margemPorLote(params?: MargemPorLoteParams): Promise<MargemPorLoteItemDto[]> {
    return api
      .get<MargemPorLoteItemDto[]>('/relatorios/margem-por-lote', { params })
      .then((r) => r.data);
  },

  exportarMargemPorLote(
    formato: ExportacaoFormatoValor,
    params?: Omit<MargemPorLoteParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/margem-por-lote', formato, params);
  },

  dre(params?: DreParams): Promise<DreDto> {
    return api.get<DreDto>('/relatorios/dre', { params }).then((r) => r.data);
  },

  dreCentroCusto(params?: DreCentroCustoParams): Promise<DreCentroCustoDto> {
    return api.get<DreCentroCustoDto>('/relatorios/dre-centro-custo', { params }).then((r) => r.data);
  },

  exportarDreCentroCusto(formato: ExportacaoFormatoValor, params?: DreCentroCustoParams): Promise<Blob> {
    return exportarBlob('/relatorios/dre-centro-custo', formato, { ...params });
  },

  exportarDre(formato: ExportacaoFormatoValor, params?: DreParams): Promise<Blob> {
    return exportarBlob('/relatorios/dre', formato, { ...params });
  },

  rankingUnidades(params?: RankingUnidadesParams): Promise<RankingUnidadeItemDto[]> {
    return api
      .get<RankingUnidadeItemDto[]>('/relatorios/ranking-unidades', { params })
      .then((r) => r.data);
  },

  exportarRankingUnidades(
    formato: ExportacaoFormatoValor,
    params?: Omit<RankingUnidadesParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/ranking-unidades', formato, params);
  },

  rentabilidade(params?: RentabilidadeParams): Promise<RentabilidadeItemDto[]> {
    return api
      .get<RentabilidadeItemDto[]>('/relatorios/rentabilidade', { params })
      .then((r) => r.data);
  },

  exportarRentabilidade(
    formato: ExportacaoFormatoValor,
    params?: Omit<RentabilidadeParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/rentabilidade', formato, params);
  },

  inadimplencia(params?: PeriodoRelatorioParams): Promise<InadimplenciaDto> {
    return api
      .get<InadimplenciaDto>('/relatorios/inadimplencia', { params })
      .then((r) => r.data);
  },

  exportarInadimplencia(
    formato: ExportacaoFormatoValor,
    params?: PeriodoRelatorioParams,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/inadimplencia', formato, { ...params });
  },

  barter(params?: PeriodoRelatorioParams): Promise<RelatorioBarterDto> {
    return api.get<RelatorioBarterDto>('/relatorios/barter', { params }).then((r) => r.data);
  },

  exportarBarter(
    formato: ExportacaoFormatoValor,
    params?: PeriodoRelatorioParams,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/barter', formato, { ...params });
  },

  despesasCentroCusto(params?: {
    de?: string;
    ate?: string;
  }): Promise<DespesaCentroCustoItemDto[]> {
    return api
      .get<DespesaCentroCustoItemDto[]>('/relatorios/despesas-centro-custo', { params })
      .then((r) => r.data);
  },

  exportarDespesasCentroCusto(
    formato: ExportacaoFormatoValor,
    params?: { de?: string; ate?: string },
  ): Promise<Blob> {
    return exportarBlob('/relatorios/despesas-centro-custo', formato, params);
  },

  contasFinanceiras(params?: PeriodoRelatorioParams): Promise<ContasFinanceirasDto> {
    return api
      .get<ContasFinanceirasDto>('/relatorios/contas-financeiras', { params })
      .then((r) => r.data);
  },

  exportarContasFinanceiras(
    formato: ExportacaoFormatoValor,
    params?: PeriodoRelatorioParams,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/contas-financeiras', formato, { ...params });
  },

  desempenhoEquipe(params?: DesempenhoEquipeParams): Promise<DesempenhoEquipeItemDto[]> {
    return api
      .get<DesempenhoEquipeItemDto[]>('/relatorios/desempenho-equipe', { params })
      .then((r) => r.data);
  },

  exportarDesempenhoEquipe(
    formato: ExportacaoFormatoValor,
    params?: Omit<DesempenhoEquipeParams, 'exportar'>,
  ): Promise<Blob> {
    return exportarBlob('/relatorios/desempenho-equipe', formato, params);
  },

  alertas(): Promise<AlertaGerencialDto[]> {
    return api.get<AlertaGerencialDto[]>('/relatorios/alertas').then((r) => r.data);
  },
};
