import { useNotificacao } from 'composables/useNotificacao';
import { useRelatorioEstoqueExportacao } from 'composables/relatorios/useRelatorioEstoqueExportacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioEstoqueService } from 'services/relatorios/estoque.service';
import type {
  ProdutosParadosDto,
  ProdutosParadosParams,
} from 'types/dtos/relatorios/estoque.dto';
import { ref } from 'vue';

export function useRelatorioEstoqueParados() {
  const relatorio = ref<ProdutosParadosDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar: exportarArquivo } =
    useRelatorioEstoqueExportacao('estoque-produtos-parados');
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: ProdutosParadosParams): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioEstoqueService.parados(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: ProdutosParadosParams) {
    return exportarArquivo(formato, () =>
      relatorioEstoqueService.exportarParados(formato, params),
    );
  }

  return { relatorio, carregando, exportando, carregar, exportar };
}
