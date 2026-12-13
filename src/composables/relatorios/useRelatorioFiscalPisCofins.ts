import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioFiscalService } from 'services/relatorios/fiscal.service';
import type {
  PisCofinsPeriodoDto,
  RelatorioFiscalCompetenciaParams,
} from 'types/dtos/relatorios/fiscal.dto';
import { baixarArquivo } from 'utils/download';
import { nomeArquivoFiscal } from 'utils/relatorios/fiscalCompetencia';
import { ref } from 'vue';

export function useRelatorioFiscalPisCofins() {
  const relatorio = ref<PisCofinsPeriodoDto | null>(null);
  const carregando = ref(false);
  const exportando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: RelatorioFiscalCompetenciaParams): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioFiscalService.pisCofins(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(
    formato: ExportacaoFormatoValor,
    params?: RelatorioFiscalCompetenciaParams,
  ): Promise<void> {
    exportando.value = true;
    try {
      const blob = await relatorioFiscalService.exportarPisCofins(formato, params);
      baixarArquivo(blob, nomeArquivoFiscal('pis-cofins', formato));
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  return { relatorio, carregando, exportando, carregar, exportar };
}
