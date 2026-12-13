import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { ExportacaoFormato, type ExportacaoFormatoValor } from 'constants/enums';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export function useRelatorioVendasExportacao(nomeBase: string) {
  const exportando = ref(false);
  const { erro, sucesso } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function exportar(
    formato: ExportacaoFormatoValor,
    obterBlob: () => Promise<Blob>,
  ): Promise<boolean> {
    exportando.value = true;
    try {
      const blob = await obterBlob();
      const extensao = formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf';
      baixarArquivo(blob, `${nomeBase}.${extensao}`);
      sucesso('Exportação concluída.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      exportando.value = false;
    }
  }

  return { exportando, exportar, erro, mensagem };
}
