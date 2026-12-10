import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { financeiroGestaoService } from 'services/financeiro-gestao.service';
import type {
  ContaBancariaDto,
  EscopoListagemParams,
} from 'types/dtos/financeiro-gestao.dto';
import { computed, ref } from 'vue';

export function useContasBancarias() {
  const contas = ref<ContaBancariaDto[]>([]);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  const contaOpcoes = computed(() =>
    contas.value
      .filter((c) => c.ativo)
      .map((c) => ({
        label: `${c.banco} — ${c.agencia}/${c.conta}`,
        value: c.id,
      })),
  );

  async function carregar(params?: EscopoListagemParams): Promise<void> {
    carregando.value = true;
    try {
      contas.value = await financeiroGestaoService.listarContasBancarias(params);
    } catch (e) {
      erro(mensagem(e));
      contas.value = [];
    } finally {
      carregando.value = false;
    }
  }

  return {
    contas,
    contaOpcoes,
    carregando,
    carregar,
  };
}
