import { useRelatorioFinanceiroBase } from 'composables/relatorios/useRelatorioFinanceiroBase';
import { relatorioFinanceiroService } from 'services/relatorios/financeiro.service';
import type { GarantiasCprsDto, GarantiasCprsParams } from 'types/dtos/relatorios/financeiro.dto';

export function useRelatorioFinanceiroGarantias() {
  return useRelatorioFinanceiroBase<GarantiasCprsDto, GarantiasCprsParams>(
    relatorioFinanceiroService.garantiasCprs,
    relatorioFinanceiroService.exportarGarantiasCprs,
    'garantias-cprs',
  );
}
