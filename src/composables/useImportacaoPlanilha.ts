import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { importacaoService } from 'services/importacao.service';
import type { ImportacaoTipo, ResultadoImportacaoDto } from 'types/dtos/importacao.dto';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export function useImportacaoPlanilha(tipo: ImportacaoTipo) {
  const enviando = ref(false);
  const baixandoModelo = ref(false);
  const resultado = ref<ResultadoImportacaoDto | null>(null);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function importar(arquivo: File): Promise<boolean> {
    enviando.value = true;
    resultado.value = null;

    try {
      resultado.value = await importacaoService.importar(tipo, arquivo);
      if (resultado.value.sucesso) {
        sucesso(`${resultado.value.importados} linha(s) importada(s).`);
        return true;
      }
      erro('A planilha tem erros. Nada foi importado: corrija as linhas indicadas e envie de novo.');
      return false;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      enviando.value = false;
    }
  }

  async function baixarModelo(): Promise<void> {
    baixandoModelo.value = true;

    try {
      const blob = await importacaoService.baixarModelo(tipo);
      baixarArquivo(blob, `modelo-importacao-${tipo}.xlsx`);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      baixandoModelo.value = false;
    }
  }

  function limpar(): void {
    resultado.value = null;
  }

  return { enviando, baixandoModelo, resultado, importar, baixarModelo, limpar };
}
