import { useNotificacao } from 'composables/useNotificacao';
import { useRelatorioEstoqueExportacao } from 'composables/relatorios/useRelatorioEstoqueExportacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioEstoqueService } from 'services/relatorios/estoque.service';
import type { AcuracidadeInventarioDto } from 'types/dtos/relatorios/estoque.dto';
import type { ParamsPeriodoRelatorio } from 'utils/relatorios';
import { ref } from 'vue';

export function useRelatorioEstoqueAcuracidade() {
  const relatorio = ref<AcuracidadeInventarioDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar: exportarArquivo } =
    useRelatorioEstoqueExportacao('estoque-acuracidade-inventario');
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: ParamsPeriodoRelatorio): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioEstoqueService.acuracidadeInventario(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: ParamsPeriodoRelatorio) {
    return exportarArquivo(formato, () =>
      relatorioEstoqueService.exportarAcuracidadeInventario(formato, params),
    );
  }

  return { relatorio, carregando, exportando, carregar, exportar };
}
