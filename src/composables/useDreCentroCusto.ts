import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { ExportacaoFormato, type ExportacaoFormatoValor } from 'constants/enums';
import { relatorioService } from 'services/relatorio.service';
import type { DreCentroCustoDto, DreCentroCustoParams } from 'types/dtos/relatorio.dto';
import { baixarArquivo } from 'utils/download';
import { ref, shallowRef } from 'vue';

export function useDreCentroCusto() {
  const dre = shallowRef<DreCentroCustoDto | null>(null);
  const carregando = ref(false);
  const exportando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params: DreCentroCustoParams): Promise<void> {
    carregando.value = true;
    try {
      dre.value = await relatorioService.dreCentroCusto(params);
    } catch (e) {
      dre.value = null;
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(formato: ExportacaoFormatoValor, params: DreCentroCustoParams): Promise<void> {
    exportando.value = true;
    try {
      const blob = await relatorioService.exportarDreCentroCusto(formato, params);
      const extensao = formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf';
      const sufixo = params.ano && params.mes ? `-${params.ano}-${String(params.mes).padStart(2, '0')}` : '';
      baixarArquivo(blob, `dre-centro-custo${sufixo}.${extensao}`);
      sucesso('Exportação concluída.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { dre, carregando, exportando, carregar, exportar };
}
