import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { financeiroGestaoService } from 'services/financeiro-gestao.service';
import type {
  EscopoListagemParams,
  TesourariaProjecaoDto,
} from 'types/dtos/financeiro-gestao.dto';
import { ref } from 'vue';

export function useTesouraria() {
  const projecao = ref<TesourariaProjecaoDto | null>(null);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregarProjecao(
    params?: EscopoListagemParams & { dias?: number },
  ): Promise<void> {
    carregando.value = true;
    try {
      projecao.value = await financeiroGestaoService.obterProjecaoTesouraria(params);
    } catch (e) {
      erro(mensagem(e));
      projecao.value = null;
    } finally {
      carregando.value = false;
    }
  }

  return {
    projecao,
    carregando,
    carregarProjecao,
  };
}
