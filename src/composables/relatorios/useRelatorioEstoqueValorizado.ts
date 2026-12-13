import { useNotificacao } from 'composables/useNotificacao';
import { useRelatorioEstoqueExportacao } from 'composables/relatorios/useRelatorioEstoqueExportacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioEstoqueService } from 'services/relatorios/estoque.service';
import type {
  EstoqueValorizadoDto,
  EstoqueValorizadoParams,
} from 'types/dtos/relatorios/estoque.dto';
import { ref } from 'vue';

export function useRelatorioEstoqueValorizado() {
  const relatorio = ref<EstoqueValorizadoDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar: exportarArquivo } =
    useRelatorioEstoqueExportacao('estoque-valorizado');
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: EstoqueValorizadoParams): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioEstoqueService.valorizado(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: EstoqueValorizadoParams) {
    return exportarArquivo(formato, () =>
      relatorioEstoqueService.exportarValorizado(formato, params),
    );
  }

  return { relatorio, carregando, exportando, carregar, exportar };
}
