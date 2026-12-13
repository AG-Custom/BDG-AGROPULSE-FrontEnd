import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type {
  AniversarianteDto,
  AniversariantesParams,
  CampanhaTabelaPrecoDto,
  ClienteRiscoDto,
  ClientesEmRiscoParams,
  ResultadoCampanhaParams,
  VisitasPlanejadasRealizadasDto,
  VisitasPlanejadasRealizadasParams,
} from 'types/dtos/relatorios/clientes.dto';

const BASE = '/relatorios/clientes';

export const relatorioClientesService = {
  visitasPlanejadasRealizadas(
    params?: VisitasPlanejadasRealizadasParams,
  ): Promise<VisitasPlanejadasRealizadasDto> {
    return api
      .get<VisitasPlanejadasRealizadasDto>(`${BASE}/visitas-planejadas-realizadas`, { params })
      .then((r) => r.data);
  },

  exportarVisitasPlanejadasRealizadas(
    formato: ExportacaoFormatoValor,
    params?: VisitasPlanejadasRealizadasParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/visitas-planejadas-realizadas`, formato, { ...params });
  },

  aniversariantes(params?: AniversariantesParams): Promise<AniversarianteDto[]> {
    return api.get<AniversarianteDto[]>(`${BASE}/aniversariantes`, { params }).then((r) => r.data);
  },

  exportarAniversariantes(
    formato: ExportacaoFormatoValor,
    params?: AniversariantesParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/aniversariantes`, formato, { ...params });
  },

  clientesEmRisco(params?: ClientesEmRiscoParams): Promise<ClienteRiscoDto[]> {
    return api.get<ClienteRiscoDto[]>(`${BASE}/clientes-em-risco`, { params }).then((r) => r.data);
  },

  exportarClientesEmRisco(
    formato: ExportacaoFormatoValor,
    params?: ClientesEmRiscoParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/clientes-em-risco`, formato, { ...params });
  },

  resultadoCampanha(params: ResultadoCampanhaParams): Promise<CampanhaTabelaPrecoDto> {
    return api
      .get<CampanhaTabelaPrecoDto>(`${BASE}/resultado-campanha`, { params })
      .then((r) => r.data);
  },

  exportarResultadoCampanha(
    formato: ExportacaoFormatoValor,
    params: ResultadoCampanhaParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/resultado-campanha`, formato, { ...params });
  },
};
