import { api } from 'services/api';
import type {
  ExpedicaoPedidoDto,
  ListarExpedicaoParams,
  RomaneioDto,
  SepararExpedicaoPayload,
} from 'types/dtos/expedicao.dto';

export const expedicaoService = {
  listar(params?: ListarExpedicaoParams): Promise<ExpedicaoPedidoDto[]> {
    return api.get<ExpedicaoPedidoDto[]>('/expedicao', { params }).then((r) => r.data);
  },

  obterRomaneio(pedidoId: string): Promise<RomaneioDto> {
    return api.get<RomaneioDto>(`/expedicao/${pedidoId}/romaneio`).then((r) => r.data);
  },

  baixarPdfRomaneio(pedidoId: string): Promise<Blob> {
    return api
      .get<Blob>(`/expedicao/${pedidoId}/romaneio/pdf`, { responseType: 'blob' })
      .then((r) => r.data);
  },

  separar(pedidoId: string, payload: SepararExpedicaoPayload): Promise<RomaneioDto> {
    return api.post<RomaneioDto>(`/expedicao/${pedidoId}/separar`, payload).then((r) => r.data);
  },

  expedir(pedidoId: string): Promise<RomaneioDto> {
    return api.post<RomaneioDto>(`/expedicao/${pedidoId}/expedir`).then((r) => r.data);
  },

  reabrir(pedidoId: string): Promise<RomaneioDto> {
    return api.post<RomaneioDto>(`/expedicao/${pedidoId}/reabrir`).then((r) => r.data);
  },
};
