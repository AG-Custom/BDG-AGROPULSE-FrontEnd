import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type {
  PrecoMedioMargemDto,
  PrecoMedioMargemParams,
  RentabilidadeMargemDto,
  RentabilidadeMargemParams,
} from 'types/dtos/relatorios/margem.dto';

const BASE = '/relatorios/margem';

export const relatorioMargemService = {
  rentabilidade(params: RentabilidadeMargemParams): Promise<RentabilidadeMargemDto> {
    return api
      .get<RentabilidadeMargemDto>(`${BASE}/rentabilidade`, { params })
      .then((r) => r.data);
  },

  exportarRentabilidade(
    formato: ExportacaoFormatoValor,
    params: RentabilidadeMargemParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/rentabilidade`, formato, { ...params });
  },

  precoMedio(params: PrecoMedioMargemParams): Promise<PrecoMedioMargemDto> {
    return api
      .get<PrecoMedioMargemDto>(`${BASE}/preco-medio`, { params })
      .then((r) => r.data);
  },

  exportarPrecoMedio(
    formato: ExportacaoFormatoValor,
    params: PrecoMedioMargemParams,
  ): Promise<Blob> {
    return exportarBlob(`${BASE}/preco-medio`, formato, { ...params });
  },
};
