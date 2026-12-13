import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioClientesService } from 'services/relatorios/clientes.service';
import type { ClienteRiscoDto, ClientesEmRiscoParams } from 'types/dtos/relatorios/clientes.dto';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export function useRelatorioClientesRisco() {
  const itens = ref<ClienteRiscoDto[]>([]);
  const carregando = ref(false);
  const exportando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: ClientesEmRiscoParams): Promise<void> {
    carregando.value = true;
    try {
      itens.value = await relatorioClientesService.clientesEmRisco(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(formato: ExportacaoFormatoValor, params: ClientesEmRiscoParams): Promise<void> {
    exportando.value = true;
    try {
      const blob = await relatorioClientesService.exportarClientesEmRisco(formato, params);
      baixarArquivo(blob, `clientes-em-risco.${formato === 'excel' ? 'xlsx' : 'pdf'}`);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { itens, carregando, exportando, carregar, exportar };
}
