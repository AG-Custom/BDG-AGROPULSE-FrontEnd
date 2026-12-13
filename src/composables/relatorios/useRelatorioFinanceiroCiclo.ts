import { useRelatorioFinanceiroBase } from 'composables/relatorios/useRelatorioFinanceiroBase';
import { relatorioFinanceiroService } from 'services/relatorios/financeiro.service';
import type {
  CicloFinanceiroDto,
  CicloFinanceiroParams,
} from 'types/dtos/relatorios/financeiro.dto';

export function useRelatorioFinanceiroCiclo() {
  return useRelatorioFinanceiroBase<CicloFinanceiroDto, CicloFinanceiroParams>(
    relatorioFinanceiroService.cicloFinanceiro,
    relatorioFinanceiroService.exportarCicloFinanceiro,
    'ciclo-financeiro',
  );
}
