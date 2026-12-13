import { useNotificacao } from 'composables/useNotificacao';
import { useRelatorioLogisticaExportacao } from 'composables/relatorios/useRelatorioLogisticaExportacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioLogisticaService } from 'services/relatorios/logistica.service';
import type { PontualidadeEntregasDto } from 'types/dtos/relatorios/logistica.dto';
import type { ParamsPeriodoRelatorio } from 'utils/relatorios';
import { ref } from 'vue';

export function useRelatorioLogisticaPontualidade() {
  const relatorio = ref<PontualidadeEntregasDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar: exportarArquivo } =
    useRelatorioLogisticaExportacao('logistica-pontualidade-entregas');
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: ParamsPeriodoRelatorio): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioLogisticaService.pontualidadeEntregas(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: ParamsPeriodoRelatorio) {
    return exportarArquivo(formato, () =>
      relatorioLogisticaService.exportarPontualidadeEntregas(formato, params),
    );
  }

  return { relatorio, carregando, exportando, carregar, exportar };
}
