import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { ExportacaoFormato, type ExportacaoFormatoValor } from 'constants/enums';
import { baixarArquivo } from 'utils/download';
import { ref, type Ref } from 'vue';

export function useRelatorioFinanceiroBase<T, P>(
  carregarApi: (params?: P) => Promise<T>,
  exportarApi: (formato: ExportacaoFormatoValor, params?: P) => Promise<Blob>,
  nomeArquivo: string,
) {
  const dados: Ref<T | null> = ref(null);
  const carregando = ref(false);
  const exportando = ref(false);
  const { erro, sucesso } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: P): Promise<void> {
    carregando.value = true;
    try {
      dados.value = await carregarApi(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(formato: ExportacaoFormatoValor, params?: P): Promise<void> {
    exportando.value = true;
    try {
      const blob = await exportarApi(formato, params);
      baixarArquivo(blob, `${nomeArquivo}.${formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf'}`);
      sucesso('Exportação concluída.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { dados, carregando, exportando, carregar, exportar };
}
