import { useRelatorioVendasExportacao } from 'composables/relatorios/useRelatorioVendasExportacao';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { relatorioVendasService } from 'services/relatorios/vendas.service';
import type { CarteiraPedidosDto, CarteiraPedidosParams } from 'types/dtos/relatorios/vendas.dto';
import { ref } from 'vue';

export function useRelatorioVendasCarteira() {
  const relatorio = ref<CarteiraPedidosDto | null>(null);
  const carregando = ref(false);
  const { exportando, exportar, erro, mensagem } = useRelatorioVendasExportacao('carteira-pedidos');

  async function carregar(params: CarteiraPedidosParams): Promise<void> {
    carregando.value = true;
    try {
      relatorio.value = await relatorioVendasService.carteiraPedidos(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function exportarArquivo(
    formato: ExportacaoFormatoValor,
    params: CarteiraPedidosParams,
  ): Promise<boolean> {
    return exportar(formato, () => relatorioVendasService.exportarCarteiraPedidos(formato, params));
  }

  return { relatorio, carregando, exportando, carregar, exportar: exportarArquivo };
}
