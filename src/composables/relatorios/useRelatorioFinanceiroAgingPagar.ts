import { useRelatorioFinanceiroBase } from 'composables/relatorios/useRelatorioFinanceiroBase';
import { relatorioFinanceiroService } from 'services/relatorios/financeiro.service';
import type { AgingPagarDto, AgingPagarParams } from 'types/dtos/relatorios/financeiro.dto';

export function useRelatorioFinanceiroAgingPagar() {
  return useRelatorioFinanceiroBase<AgingPagarDto, AgingPagarParams>(
    relatorioFinanceiroService.agingPagar,
    relatorioFinanceiroService.exportarAgingPagar,
    'aging-contas-pagar',
  );
}
