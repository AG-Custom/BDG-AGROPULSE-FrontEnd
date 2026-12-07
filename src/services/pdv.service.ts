import { api } from 'services/api';
import type {
  EmitirNfcePdvDto,
  ListarPdvVendasParams,
  PdvNotaFiscalDto,
  PdvVendaDto,
  PdvVendaResumoDto,
  VenderPdvPayload,
} from 'types/dtos/pdv.dto';
import type { CobrancaPixDto } from 'types/dtos/financeiro-gestao.dto';

export const pdvService = {
  vender(payload: VenderPdvPayload): Promise<PdvVendaDto> {
    return api.post<PdvVendaDto>('/pdv/vender', payload).then((r) => r.data);
  },

  listarVendas(params?: ListarPdvVendasParams): Promise<PdvVendaResumoDto[]> {
    return api
      .get<PdvVendaResumoDto[]>('/pdv/vendas', { params })
      .then((r) => r.data);
  },

  obterVenda(id: string): Promise<PdvVendaDto> {
    return api.get<PdvVendaDto>(`/pdv/vendas/${id}`).then((r) => r.data);
  },

  cancelar(id: string, motivo?: string): Promise<PdvVendaDto> {
    return api.post<PdvVendaDto>(`/pdv/${id}/cancelar`, { motivo: motivo ?? null }).then((r) => r.data);
  },

  obterNotaFiscal(id: string): Promise<PdvNotaFiscalDto> {
    return api.get<PdvNotaFiscalDto>(`/pdv/${id}/nota-fiscal`).then((r) => r.data);
  },

  emitirNfce(id: string): Promise<EmitirNfcePdvDto> {
    return api.post<EmitirNfcePdvDto>(`/pdv/${id}/emitir-nfce`).then((r) => r.data);
  },

  gerarPix(id: string): Promise<CobrancaPixDto> {
    return api.post<CobrancaPixDto>(`/pdv/${id}/pix`).then((r) => r.data);
  },

  obterPix(id: string): Promise<CobrancaPixDto | null> {
    return api.get<CobrancaPixDto | null>(`/pdv/${id}/pix`).then((r) => r.data);
  },
};
