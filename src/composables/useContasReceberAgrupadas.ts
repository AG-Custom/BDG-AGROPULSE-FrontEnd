import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { financeiroService } from 'services/financeiro.service';
import type { ContaReceberGrupoDto, ListarContasReceberParams } from 'types/dtos/financeiro.dto';
import { ref } from 'vue';

export function useContasReceberAgrupadas() {
  const grupos = ref<ContaReceberGrupoDto[]>([]);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: ListarContasReceberParams): Promise<void> {
    carregando.value = true;
    try {
      grupos.value = await financeiroService.listarContasReceberAgrupadas(params);
    } catch (e) {
      erro(mensagem(e));
      grupos.value = [];
    } finally {
      carregando.value = false;
    }
  }

  return { grupos, carregando, carregar };
}
