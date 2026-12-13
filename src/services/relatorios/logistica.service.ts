import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type {
  CustoFreteDto,
  CustoFreteParams,
  PontualidadeEntregasDto,
} from 'types/dtos/relatorios/logistica.dto';
import type { ParamsPeriodoRelatorio } from 'utils/relatorios';

const BASE = '/relatorios/logistica';

export const relatorioLogisticaService = {
  pontualidadeEntregas(params?: ParamsPeriodoRelatorio): Promise<PontualidadeEntregasDto> {
    return api
      .get<PontualidadeEntregasDto>(`${BASE}/pontualidade-entregas`, { params })
      .then((r) => r.data);
  },

  exportarPontualidadeEntregas(
    formato: ExportacaoFormatoValor,
    params?: ParamsPeriodoRelatorio,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/pontualidade-entregas`, formato, { ...params });
  },

  custoFrete(params?: ParamsPeriodoRelatorio & CustoFreteParams): Promise<CustoFreteDto> {
    return api.get<CustoFreteDto>(`${BASE}/custo-frete`, { params }).then((r) => r.data);
  },

  exportarCustoFrete(
    formato: ExportacaoFormatoValor,
    params?: ParamsPeriodoRelatorio & CustoFreteParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/custo-frete`, formato, { ...params });
  },
};
