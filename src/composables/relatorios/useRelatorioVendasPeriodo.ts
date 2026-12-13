import { useRelatorioVendasExportacao } from 'composables/relatorios/useRelatorioVendasExportacao';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioVendasService } from 'services/relatorios/vendas.service';
import type { VendasPorPeriodoDto, VendasPorPeriodoParams } from 'types/dtos/relatorios/vendas.dto';
import { ref } from 'vue';

export function useRelatorioVendasPeriodo() {
  const relatorio = ref<VendasPorPeriodoDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar, erro, mensagem } = useRelatorioVendasExportacao('vendas-por-periodo');

  async function carregar(params: VendasPorPeriodoParams): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioVendasService.vendasPorPeriodo(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportarArquivo(
    formato: ExportacaoFormatoValor,
    params: VendasPorPeriodoParams,
  ): Promise<boolean> {
    return exportar(formato, () => relatorioVendasService.exportarVendasPorPeriodo(formato, params));
  }

  return { relatorio, carregando, exportando, carregar, exportar: exportarArquivo };
}
