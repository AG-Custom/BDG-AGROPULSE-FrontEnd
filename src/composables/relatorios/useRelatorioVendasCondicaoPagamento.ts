import { useRelatorioVendasExportacao } from 'composables/relatorios/useRelatorioVendasExportacao';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioVendasService } from 'services/relatorios/vendas.service';
import type {
  VendasPorCondicaoPagamentoDto,
  VendasPorCondicaoPagamentoParams,
} from 'types/dtos/relatorios/vendas.dto';
import { ref } from 'vue';

export function useRelatorioVendasCondicaoPagamento() {
  const relatorio = ref<VendasPorCondicaoPagamentoDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar, erro, mensagem } = useRelatorioVendasExportacao(
    'vendas-por-condicao-pagamento',
  );

  async function carregar(params: VendasPorCondicaoPagamentoParams): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioVendasService.vendasPorCondicaoPagamento(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportarArquivo(
    formato: ExportacaoFormatoValor,
    params: VendasPorCondicaoPagamentoParams,
  ): Promise<boolean> {
    return exportar(formato, () =>
      relatorioVendasService.exportarVendasPorCondicaoPagamento(formato, params),
    );
  }

  return { relatorio, carregando, exportando, carregar, exportar: exportarArquivo };
}
