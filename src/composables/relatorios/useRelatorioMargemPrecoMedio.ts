import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { ExportacaoFormato, type ExportacaoFormatoValor } from 'constants/enums';
import { relatorioMargemService } from 'services/relatorios/margem.service';
import type {
  PrecoMedioMargemDto,
  PrecoMedioMargemParams,
} from 'types/dtos/relatorios/margem.dto';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export function useRelatorioMargemPrecoMedio() {
  const relatorio = ref<PrecoMedioMargemDto | null>(null);
  const carregando = ref(false);
  const exportando = ref(false);
  const { erro, sucesso } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: PrecoMedioMargemParams): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioMargemService.precoMedio(params);
    } catch (e) {
      relatorio.value = null;
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(
    formato: ExportacaoFormatoValor,
    params: PrecoMedioMargemParams,
  ): Promise<void> {
    exportando.value = true;
    try {
      const blob = await relatorioMargemService.exportarPrecoMedio(formato, params);
      const extensao = formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf';
      baixarArquivo(blob, `preco-medio-tabela-reposicao.${extensao}`);
      sucesso('Exportação concluída.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { relatorio, carregando, exportando, carregar, exportar };
}
