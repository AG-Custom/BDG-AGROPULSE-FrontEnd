import { useRelatorioFinanceiroBase } from 'composables/relatorios/useRelatorioFinanceiroBase';
import { relatorioFinanceiroService } from 'services/relatorios/financeiro.service';
import type {
  RecebimentosPorFormaDto,
  RecebimentosPorFormaParams,
} from 'types/dtos/relatorios/financeiro.dto';

export function useRelatorioFinanceiroRecebimentos() {
  return useRelatorioFinanceiroBase<RecebimentosPorFormaDto, RecebimentosPorFormaParams>(
    relatorioFinanceiroService.recebimentosPorForma,
    relatorioFinanceiroService.exportarRecebimentosPorForma,
    'recebimentos-por-forma',
  );
}
