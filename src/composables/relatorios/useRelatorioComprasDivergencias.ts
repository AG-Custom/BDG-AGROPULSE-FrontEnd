import { useRelatorioComprasExportacao } from 'composables/relatorios/useRelatorioComprasExportacao';
import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioComprasService } from 'services/relatorios/compras.service';
import type {
  DivergenciasParams,
  DivergenciasRecebimentoDto,
} from 'types/dtos/relatorios/compras.dto';
import { ref } from 'vue';

export function useRelatorioComprasDivergencias() {
  const dados = ref<DivergenciasRecebimentoDto | null>(null);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();
  const { exportando, exportar: exportarArquivo } =
    useRelatorioComprasExportacao('divergencias-recebimento');

  async function carregar(params: DivergenciasParams): Promise<void> {
    carregando.value = true;
    try {
      dados.value = await relatorioComprasService.divergencias(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: DivergenciasParams): Promise<void> {
    return exportarArquivo(formato, () =>
      relatorioComprasService.exportarDivergencias(formato, params),
    );
  }

  return { dados, carregando, exportando, carregar, exportar };
}
