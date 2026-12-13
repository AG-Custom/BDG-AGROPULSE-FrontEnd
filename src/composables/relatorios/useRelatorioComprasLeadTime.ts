import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioComprasService } from 'services/relatorios/compras.service';
import type { LeadTimeFornecedorDto, LeadTimeParams } from 'types/dtos/relatorios/compras.dto';
import { useRelatorioComprasExportacao } from 'composables/relatorios/useRelatorioComprasExportacao';
import { ref } from 'vue';

export function useRelatorioComprasLeadTime() {
  const itens = ref<LeadTimeFornecedorDto[]>([]);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();
  const { exportando, exportar: exportarArquivo } =
    useRelatorioComprasExportacao('lead-time-fornecedores');

  async function carregar(params: LeadTimeParams): Promise<void> {
    carregando.value = true;
    try {
      itens.value = await relatorioComprasService.leadTime(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportar(formato: ExportacaoFormatoValor, params: LeadTimeParams): Promise<void> {
    return exportarArquivo(formato, () => relatorioComprasService.exportarLeadTime(formato, params));
  }

  return { itens, carregando, exportando, carregar, exportar };
}
