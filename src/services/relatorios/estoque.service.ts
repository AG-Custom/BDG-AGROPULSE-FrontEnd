import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type {
  AcuracidadeInventarioDto,
  CoberturaEstoqueDto,
  EstoqueValorizadoDto,
  EstoqueValorizadoParams,
  ProdutosParadosDto,
  ProdutosParadosParams,
} from 'types/dtos/relatorios/estoque.dto';
import type { ParamsPeriodoRelatorio } from 'utils/relatorios';

const BASE = '/relatorios/estoque';

export const relatorioEstoqueService = {
  valorizado(params?: EstoqueValorizadoParams): Promise<EstoqueValorizadoDto> {
    return api
      .get<EstoqueValorizadoDto>(`${BASE}/valorizado`, { params })
      .then((r) => r.data);
  },

  exportarValorizado(
    formato: ExportacaoFormatoValor,
    params?: EstoqueValorizadoParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/valorizado`, formato, { ...params });
  },

  cobertura(params?: ParamsPeriodoRelatorio): Promise<CoberturaEstoqueDto> {
    return api
      .get<CoberturaEstoqueDto>(`${BASE}/cobertura`, { params })
      .then((r) => r.data);
  },

  exportarCobertura(
    formato: ExportacaoFormatoValor,
    params?: ParamsPeriodoRelatorio,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/cobertura`, formato, { ...params });
  },

  parados(params?: ProdutosParadosParams): Promise<ProdutosParadosDto> {
    return api
      .get<ProdutosParadosDto>(`${BASE}/parados`, { params })
      .then((r) => r.data);
  },

  exportarParados(
    formato: ExportacaoFormatoValor,
    params?: ProdutosParadosParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/parados`, formato, { ...params });
  },

  acuracidadeInventario(params?: ParamsPeriodoRelatorio): Promise<AcuracidadeInventarioDto> {
    return api
      .get<AcuracidadeInventarioDto>(`${BASE}/acuracidade-inventario`, { params })
      .then((r) => r.data);
  },

  exportarAcuracidadeInventario(
    formato: ExportacaoFormatoValor,
    params?: ParamsPeriodoRelatorio,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/acuracidade-inventario`, formato, { ...params });
  },
};
