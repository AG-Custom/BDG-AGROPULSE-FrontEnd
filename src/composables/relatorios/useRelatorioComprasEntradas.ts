import { useRelatorioComprasExportacao } from 'composables/relatorios/useRelatorioComprasExportacao';
import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioComprasService } from 'services/relatorios/compras.service';
import type { EntradasComprasDto, EntradasParams } from 'types/dtos/relatorios/compras.dto';
import { ref } from 'vue';

export function useRelatorioComprasEntradas() {
  const dados = ref<EntradasComprasDto | null>(null);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();
  const { exportando, exportar: exportarArquivo } =
    useRelatorioComprasExportacao('entradas-cfop-fornecedor');

  async function carregar(params: EntradasParams): Promise<void> {
    carregando.value = true;
    try {
      dados.value = await relatorioComprasService.entradas(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: EntradasParams): Promise<void> {
    return exportarArquivo(formato, () => relatorioComprasService.exportarEntradas(formato, params));
  }

  return { dados, carregando, exportando, carregar, exportar };
}
