import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { ExportacaoFormato, type ExportacaoFormatoValor } from 'constants/enums';
import { relatorioService } from 'services/relatorio.service';
import type {
  ComissaoVendedorPedidoDto,
  ComissoesVendedorParams,
} from 'types/dtos/relatorio.dto';
import { baixarArquivo } from 'utils/download';
import { computed, ref } from 'vue';

export function useComissoesVendedor() {
  const linhas = ref<ComissaoVendedorPedidoDto[]>([]);
  const carregando = ref(false);
  const exportando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  const totalVendido = computed(() => linhas.value.reduce((acc, l) => acc + l.valorTotal, 0));
  const totalComissao = computed(() => linhas.value.reduce((acc, l) => acc + l.valorComissao, 0));

  async function carregar(params?: ComissoesVendedorParams): Promise<void> {
    carregando.value = true;
    try {
      linhas.value = await relatorioService.comissoesVendedor(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(
    formato: ExportacaoFormatoValor,
    params?: Omit<ComissoesVendedorParams, 'exportar'>,
  ): Promise<void> {
    exportando.value = true;
    try {
      const blob = await relatorioService.exportarComissoesVendedor(formato, params);
      baixarArquivo(blob, `comissoes-vendedor.${formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf'}`);
      sucesso('Exportação concluída.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { linhas, carregando, exportando, totalVendido, totalComissao, carregar, exportar };
}
