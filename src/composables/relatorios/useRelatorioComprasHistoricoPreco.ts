import { useRelatorioComprasExportacao } from 'composables/relatorios/useRelatorioComprasExportacao';
import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioComprasService } from 'services/relatorios/compras.service';
import type {
  HistoricoPrecoCompraDto,
  HistoricoPrecoParams,
} from 'types/dtos/relatorios/compras.dto';
import { ref } from 'vue';

export function useRelatorioComprasHistoricoPreco() {
  const dados = ref<HistoricoPrecoCompraDto | null>(null);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();
  const { exportando, exportar: exportarArquivo } =
    useRelatorioComprasExportacao('historico-preco-compra');

  async function carregar(params: HistoricoPrecoParams): Promise<void> {
    carregando.value = true;
    try {
      dados.value = await relatorioComprasService.historicoPreco(params);
    } catch (e) {
      dados.value = null;
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: HistoricoPrecoParams): Promise<void> {
    return exportarArquivo(formato, () =>
      relatorioComprasService.exportarHistoricoPreco(formato, params),
    );
  }

  return { dados, carregando, exportando, carregar, exportar };
}
