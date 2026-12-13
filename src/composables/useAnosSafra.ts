import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { relatorioComumService } from 'services/relatorios/comum.service';
import type { AnoSafraDto } from 'types/dtos/relatorios/comum.dto';
import { computed, ref } from 'vue';

const anosSafraCache = ref<AnoSafraDto[]>([]);
const carregandoCache = ref(false);
let carregado = false;

export function useAnosSafra() {
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  const anosSafra = anosSafraCache;
  const carregando = carregandoCache;

  const anoSafraAtual = computed(
    () => anosSafra.value.find((ano) => ano.atual) ?? null,
  );

  const opcoes = computed(() =>
    anosSafra.value.map((ano) => ({ label: ano.rotulo, value: ano.rotulo })),
  );

  async function carregar(): Promise<void> {
    if (carregado || carregando.value) {
      return;
    }

    carregando.value = true;

    try {
      anosSafra.value = await relatorioComumService.listarAnosSafra();
      carregado = true;
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  function buscar(rotulo: string | undefined): AnoSafraDto | null {
    return anosSafra.value.find((ano) => ano.rotulo === rotulo) ?? null;
  }

  return { anosSafra, anoSafraAtual, opcoes, carregando, carregar, buscar };
}
