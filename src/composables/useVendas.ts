import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { vendaService } from 'services/venda.service';
import type { ListarVendasParams, VendaConsolidadaDto } from 'types/dtos/pedido-venda.dto';
import { ref } from 'vue';

export function useVendas() {
  const vendas = ref<VendaConsolidadaDto[]>([]);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: ListarVendasParams): Promise<void> {
    carregando.value = true;
    try {
      vendas.value = await vendaService.listar(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  return { vendas, carregando, carregar };
}
