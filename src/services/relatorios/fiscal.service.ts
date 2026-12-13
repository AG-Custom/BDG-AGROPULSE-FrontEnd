import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type {
  DifalStDto,
  IsencoesReducoesIcmsDto,
  IsencoesReducoesIcmsParams,
  PisCofinsPeriodoDto,
  RelatorioFiscalCompetenciaParams,
} from 'types/dtos/relatorios/fiscal.dto';

const BASE = '/relatorios/fiscal';

export const relatorioFiscalService = {
  isencoesReducoesIcms(params?: IsencoesReducoesIcmsParams): Promise<IsencoesReducoesIcmsDto> {
    return api
      .get<IsencoesReducoesIcmsDto>(`${BASE}/isencoes-reducoes-icms`, { params })
      .then((r) => r.data);
  },

  exportarIsencoesReducoesIcms(
    formato: ExportacaoFormatoValor,
    params?: IsencoesReducoesIcmsParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/isencoes-reducoes-icms`, formato, params);
  },

  difalSt(params?: RelatorioFiscalCompetenciaParams): Promise<DifalStDto> {
    return api.get<DifalStDto>(`${BASE}/difal-st`, { params }).then((r) => r.data);
  },

  exportarDifalSt(
    formato: ExportacaoFormatoValor,
    params?: RelatorioFiscalCompetenciaParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/difal-st`, formato, params);
  },

  pisCofins(params?: RelatorioFiscalCompetenciaParams): Promise<PisCofinsPeriodoDto> {
    return api.get<PisCofinsPeriodoDto>(`${BASE}/pis-cofins`, { params }).then((r) => r.data);
  },

  exportarPisCofins(
    formato: ExportacaoFormatoValor,
    params?: RelatorioFiscalCompetenciaParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/pis-cofins`, formato, params);
  },
};
