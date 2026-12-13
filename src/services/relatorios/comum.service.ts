import { api } from 'services/api';
import type { AnoSafraDto } from 'types/dtos/relatorios/comum.dto';

export const relatorioComumService = {
  listarAnosSafra(quantidade = 5): Promise<AnoSafraDto[]> {
    return api
      .get<AnoSafraDto[]>('/relatorios/anos-safra', { params: { quantidade } })
      .then((r) => r.data);
  },
};
