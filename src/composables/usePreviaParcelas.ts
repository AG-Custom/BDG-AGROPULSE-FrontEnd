import { pedidoVendaService } from 'services/pedido-venda.service';
import type {
  PreviaParcelasPedidoVendaDto,
  SimularParcelasPedidoVendaPayload,
} from 'types/dtos/pedido-venda.dto';
import { onBeforeUnmount, ref } from 'vue';

const ESPERA_SIMULACAO_MS = 400;

export function usePreviaParcelas() {
  const previa = ref<PreviaParcelasPedidoVendaDto | null>(null);
  const carregando = ref(false);
  let requisicaoAtual = 0;
  let temporizador: ReturnType<typeof setTimeout> | undefined;

  async function executar(busca: () => Promise<PreviaParcelasPedidoVendaDto>): Promise<void> {
    const requisicao = ++requisicaoAtual;
    carregando.value = true;

    try {
      const resultado = await busca();
      if (requisicao === requisicaoAtual) {
        previa.value = resultado;
      }
    } catch {
      if (requisicao === requisicaoAtual) {
        previa.value = null;
      }
    } finally {
      if (requisicao === requisicaoAtual) {
        carregando.value = false;
      }
    }
  }

  function limpar(): void {
    clearTimeout(temporizador);
    requisicaoAtual++;
    previa.value = null;
    carregando.value = false;
  }

  function simular(payload: SimularParcelasPedidoVendaPayload): void {
    clearTimeout(temporizador);
    carregando.value = true;
    temporizador = setTimeout(() => {
      void executar(() => pedidoVendaService.simularParcelas(payload));
    }, ESPERA_SIMULACAO_MS);
  }

  function carregarDoPedido(pedidoId: string): Promise<void> {
    clearTimeout(temporizador);
    return executar(() => pedidoVendaService.obterPreviaParcelas(pedidoId));
  }

  onBeforeUnmount(() => clearTimeout(temporizador));

  return { previa, carregando, simular, carregarDoPedido, limpar };
}
