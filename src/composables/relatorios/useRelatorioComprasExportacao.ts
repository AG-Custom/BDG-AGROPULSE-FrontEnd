import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { baixarArquivo } from 'utils/download';
import { nomeArquivoCompras } from 'utils/relatorios/compras';
import { ref } from 'vue';

export function useRelatorioComprasExportacao(nomeBase: string) {
  const exportando = ref(false);
  const { erro, sucesso } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function exportar(
    formato: ExportacaoFormatoValor,
    buscarArquivo: () => Promise<Blob>,
  ): Promise<void> {
    exportando.value = true;
    try {
      baixarArquivo(await buscarArquivo(), nomeArquivoCompras(nomeBase, formato));
      sucesso('Exportação concluída.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { exportando, exportar };
}
