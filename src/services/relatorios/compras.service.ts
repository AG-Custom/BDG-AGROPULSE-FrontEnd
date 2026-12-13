import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type {
  DivergenciasParams,
  DivergenciasRecebimentoDto,
  EntradasComprasDto,
  EntradasParams,
  HistoricoPrecoCompraDto,
  HistoricoPrecoParams,
  LeadTimeFornecedorDto,
  LeadTimeParams,
} from 'types/dtos/relatorios/compras.dto';

const BASE = '/relatorios/compras';
const LEAD_TIME = `${BASE}/lead-time-fornecedores`;
const HISTORICO_PRECO = `${BASE}/historico-preco`;
const DIVERGENCIAS = `${BASE}/divergencias-recebimento`;
const ENTRADAS = `${BASE}/entradas-cfop-fornecedor`;

export const relatorioComprasService = {
  leadTime(params?: LeadTimeParams): Promise<LeadTimeFornecedorDto[]> {
    return api.get<LeadTimeFornecedorDto[]>(LEAD_TIME, { params }).then((r) => r.data);
  },

  exportarLeadTime(formato: ExportacaoFormatoValor, params?: LeadTimeParams): Promise<Blob> {
    return exportarBlob(LEAD_TIME, formato, params as Record<string, unknown>);
  },

  historicoPreco(params?: HistoricoPrecoParams): Promise<HistoricoPrecoCompraDto> {
    return api.get<HistoricoPrecoCompraDto>(HISTORICO_PRECO, { params }).then((r) => r.data);
  },

  exportarHistoricoPreco(
    formato: ExportacaoFormatoValor,
    params?: HistoricoPrecoParams,
  ): Promise<Blob> {
    return exportarBlob(HISTORICO_PRECO, formato, params as Record<string, unknown>);
  },

  divergencias(params?: DivergenciasParams): Promise<DivergenciasRecebimentoDto> {
    return api.get<DivergenciasRecebimentoDto>(DIVERGENCIAS, { params }).then((r) => r.data);
  },

  exportarDivergencias(formato: ExportacaoFormatoValor, params?: DivergenciasParams): Promise<Blob> {
    return exportarBlob(DIVERGENCIAS, formato, params as Record<string, unknown>);
  },

  entradas(params?: EntradasParams): Promise<EntradasComprasDto> {
    return api.get<EntradasComprasDto>(ENTRADAS, { params }).then((r) => r.data);
  },

  exportarEntradas(formato: ExportacaoFormatoValor, params?: EntradasParams): Promise<Blob> {
    return exportarBlob(ENTRADAS, formato, params as Record<string, unknown>);
  },
};
