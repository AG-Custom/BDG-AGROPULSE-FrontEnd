import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioClientesService } from 'services/relatorios/clientes.service';
import type {
  CampanhaTabelaPrecoDto,
  ResultadoCampanhaParams,
} from 'types/dtos/relatorios/clientes.dto';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export function useRelatorioClientesCampanha() {
  const dados = ref<CampanhaTabelaPrecoDto | null>(null);
  const carregando = ref(false);
  const exportando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: ResultadoCampanhaParams): Promise<void> {
    carregando.value = true;
    try {
      dados.value = await relatorioClientesService.resultadoCampanha(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(
    formato: ExportacaoFormatoValor,
    params: ResultadoCampanhaParams,
  ): Promise<void> {
    exportando.value = true;
    try {
      const blob = await relatorioClientesService.exportarResultadoCampanha(formato, params);
      baixarArquivo(blob, `resultado-campanha.${formato === 'excel' ? 'xlsx' : 'pdf'}`);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { dados, carregando, exportando, carregar, exportar };
}
