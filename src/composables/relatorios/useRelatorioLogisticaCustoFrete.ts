import { useNotificacao } from 'composables/useNotificacao';
import { useRelatorioLogisticaExportacao } from 'composables/relatorios/useRelatorioLogisticaExportacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioLogisticaService } from 'services/relatorios/logistica.service';
import type { CustoFreteDto, CustoFreteParams } from 'types/dtos/relatorios/logistica.dto';
import type { ParamsPeriodoRelatorio } from 'utils/relatorios';
import { ref } from 'vue';

type ParamsCustoFrete = ParamsPeriodoRelatorio & CustoFreteParams;

export function useRelatorioLogisticaCustoFrete() {
  const relatorio = ref<CustoFreteDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar: exportarArquivo } =
    useRelatorioLogisticaExportacao('logistica-custo-frete');
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: ParamsCustoFrete): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioLogisticaService.custoFrete(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: ParamsCustoFrete) {
    return exportarArquivo(formato, () =>
      relatorioLogisticaService.exportarCustoFrete(formato, params),
    );
  }

  return { relatorio, carregando, exportando, carregar, exportar };
}
