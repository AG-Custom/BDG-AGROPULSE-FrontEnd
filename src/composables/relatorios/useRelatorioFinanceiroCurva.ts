import { useRelatorioFinanceiroBase } from 'composables/relatorios/useRelatorioFinanceiroBase';
import { relatorioFinanceiroService } from 'services/relatorios/financeiro.service';
import type {
  CurvaVencimentosDto,
  CurvaVencimentosParams,
} from 'types/dtos/relatorios/financeiro.dto';

export function useRelatorioFinanceiroCurva() {
  return useRelatorioFinanceiroBase<CurvaVencimentosDto, CurvaVencimentosParams>(
    relatorioFinanceiroService.curvaVencimentos,
    relatorioFinanceiroService.exportarCurvaVencimentos,
    'curva-vencimentos',
  );
}
