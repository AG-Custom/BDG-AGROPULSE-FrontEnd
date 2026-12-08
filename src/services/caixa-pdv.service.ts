import { api } from 'services/api';
import type {
  FecharCaixaPayload,
  LancamentoCaixaPayload,
  ListarSessoesCaixaParams,
  ResumoCaixaDto,
  SessaoCaixaDto,
} from 'types/dtos/caixa-pdv.dto';

export const caixaPdvService = {
  obterAtual(): Promise<ResumoCaixaDto | null> {
    return api.get<ResumoCaixaDto | null>('/pdv/caixa/atual').then((r) => r.data);
  },

  abrir(saldoInicial: number): Promise<ResumoCaixaDto | null> {
    return api.post<ResumoCaixaDto | null>('/pdv/caixa/abrir', { saldoInicial }).then((r) => r.data);
  },

  suprimento(payload: LancamentoCaixaPayload): Promise<ResumoCaixaDto | null> {
    return api.post<ResumoCaixaDto | null>('/pdv/caixa/suprimento', payload).then((r) => r.data);
  },

  sangria(payload: LancamentoCaixaPayload): Promise<ResumoCaixaDto | null> {
    return api.post<ResumoCaixaDto | null>('/pdv/caixa/sangria', payload).then((r) => r.data);
  },

  fechar(payload: FecharCaixaPayload): Promise<ResumoCaixaDto> {
    return api.post<ResumoCaixaDto>('/pdv/caixa/fechar', payload).then((r) => r.data);
  },

  listarSessoes(params?: ListarSessoesCaixaParams): Promise<SessaoCaixaDto[]> {
    return api.get<SessaoCaixaDto[]>('/pdv/caixa/sessoes', { params }).then((r) => r.data);
  },

  obterSessao(id: string): Promise<ResumoCaixaDto> {
    return api.get<ResumoCaixaDto>(`/pdv/caixa/sessoes/${id}`).then((r) => r.data);
  },
};
