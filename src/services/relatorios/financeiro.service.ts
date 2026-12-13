import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';
import { exportarBlob } from 'services/relatorios/exportar';
import type {
  AgingPagarDto,
  AgingPagarParams,
  CicloFinanceiroDto,
  CicloFinanceiroParams,
  CurvaVencimentosDto,
  CurvaVencimentosParams,
  GarantiasCprsDto,
  GarantiasCprsParams,
  RecebimentosPorFormaDto,
  RecebimentosPorFormaParams,
} from 'types/dtos/relatorios/financeiro.dto';

const base = '/relatorios/financeiro';

function obter<T>(rota: string, params?: object): Promise<T> {
  return api.get<T>(`${base}/${rota}`, { params }).then((r) => r.data);
}

function exportar(rota: string, formato: ExportacaoFormatoValor, params?: object): Promise<Blob> {
  return exportarBlob(`${base}/${rota}`, formato, params as Record<string, unknown>);
}

export const relatorioFinanceiroService = {
  agingPagar: (params?: AgingPagarParams) => obter<AgingPagarDto>('aging-contas-pagar', params),
  exportarAgingPagar: (formato: ExportacaoFormatoValor, params?: AgingPagarParams) =>
    exportar('aging-contas-pagar', formato, params),

  cicloFinanceiro: (params?: CicloFinanceiroParams) =>
    obter<CicloFinanceiroDto>('ciclo-financeiro', params),
  exportarCicloFinanceiro: (formato: ExportacaoFormatoValor, params?: CicloFinanceiroParams) =>
    exportar('ciclo-financeiro', formato, params),

  recebimentosPorForma: (params?: RecebimentosPorFormaParams) =>
    obter<RecebimentosPorFormaDto>('recebimentos-por-forma', params),
  exportarRecebimentosPorForma: (
    formato: ExportacaoFormatoValor,
    params?: RecebimentosPorFormaParams,
  ) => exportar('recebimentos-por-forma', formato, params),

  curvaVencimentos: (params?: CurvaVencimentosParams) =>
    obter<CurvaVencimentosDto>('curva-vencimentos', params),
  exportarCurvaVencimentos: (formato: ExportacaoFormatoValor, params?: CurvaVencimentosParams) =>
    exportar('curva-vencimentos', formato, params),

  garantiasCprs: (params?: GarantiasCprsParams) =>
    obter<GarantiasCprsDto>('garantias-cprs', params),
  exportarGarantiasCprs: (formato: ExportacaoFormatoValor, params?: GarantiasCprsParams) =>
    exportar('garantias-cprs', formato, params),
};
