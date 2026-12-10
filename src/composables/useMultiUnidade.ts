import { unidadeService } from 'services/unidade.service';
import { useAuthStore } from 'stores/auth.store';
import { computed, ref } from 'vue';

const quantidadeUnidades = ref<number | null>(null);
const empresaCarregada = ref<string | null>(null);
let carregamento: Promise<void> | null = null;

export function useMultiUnidade() {
  const authStore = useAuthStore();

  const possuiMultiplasUnidades = computed(
    () => (quantidadeUnidades.value ?? 0) > 1,
  );

  async function carregarUnidades(forcar = false): Promise<void> {
    const empresaId = authStore.empresaId;
    if (!empresaId) {
      quantidadeUnidades.value = null;
      empresaCarregada.value = null;
      return;
    }

    if (!forcar && empresaCarregada.value === empresaId && quantidadeUnidades.value !== null) {
      return;
    }

    if (!carregamento) {
      carregamento = unidadeService
        .listar({ ativo: true })
        .then((unidades) => {
          quantidadeUnidades.value = unidades.length;
        })
        .catch(() => {
          quantidadeUnidades.value = authStore.unidadesDisponiveis?.length ?? null;
        })
        .finally(() => {
          empresaCarregada.value = empresaId;
          carregamento = null;
        });
    }

    await carregamento;
  }

  return {
    quantidadeUnidades,
    possuiMultiplasUnidades,
    carregarUnidades,
  };
}
