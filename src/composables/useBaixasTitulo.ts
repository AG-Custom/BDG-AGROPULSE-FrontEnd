import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { financeiroService } from 'services/financeiro.service';
import type { BaixaTituloDto, EncargosAtrasoDto } from 'types/dtos/financeiro.dto';
import { ref, shallowRef } from 'vue';

export type TipoTitulo = 'receber' | 'pagar';

export function useBaixasTitulo() {
  const baixas = ref<BaixaTituloDto[]>([]);
  const encargos = shallowRef<EncargosAtrasoDto | null>(null);
  const carregando = ref(false);
  const calculandoEncargos = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregarHistorico(tipo: TipoTitulo, id: string): Promise<void> {
    carregando.value = true;

    try {
      baixas.value =
        tipo === 'receber'
          ? await financeiroService.listarBaixasContaReceber(id)
          : await financeiroService.listarBaixasContaPagar(id);
    } catch (e) {
      erro(mensagem(e));
      baixas.value = [];
    } finally {
      carregando.value = false;
    }
  }

  async function calcularEncargos(contaReceberId: string, dataPagamento?: string): Promise<EncargosAtrasoDto | null> {
    calculandoEncargos.value = true;

    try {
      encargos.value = await financeiroService.calcularEncargosContaReceber(contaReceberId, dataPagamento);
      return encargos.value;
    } catch {
      encargos.value = null;
      return null;
    } finally {
      calculandoEncargos.value = false;
    }
  }

  return { baixas, encargos, carregando, calculandoEncargos, carregarHistorico, calcularEncargos };
}
