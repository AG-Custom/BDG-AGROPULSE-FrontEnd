import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { OrigemVendaReceberValor } from 'constants/enums';
import { financeiroService } from 'services/financeiro.service';
import type { ContaReceberGrupoDto } from 'types/dtos/financeiro.dto';
import { ref } from 'vue';

export function useContaReceberVenda() {
  const venda = ref<ContaReceberGrupoDto | null>(null);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(origem: OrigemVendaReceberValor, vendaId: string): Promise<void> {
    carregando.value = true;
    try {
      venda.value = await financeiroService.obterVendaContasReceber(origem, vendaId);
    } catch (e) {
      erro(mensagem(e));
      venda.value = null;
    } finally {
      carregando.value = false;
    }
  }

  return { venda, carregando, carregar };
}
