import { usePermissao } from 'composables/usePermissao';
import { Permissoes } from 'constants/permissoes';
import { estoqueService } from 'services/estoque.service';
import { computed, ref } from 'vue';

export function useSaldoProduto() {
  const { possuiPermissao } = usePermissao();
  const saldo = ref<number | null>(null);
  const carregando = ref(false);

  const podeVerSaldo = computed(() => possuiPermissao(Permissoes.Estoque.Visualizar));

  async function carregarSaldo(produtoId: string): Promise<void> {
    if (!podeVerSaldo.value) {
      saldo.value = null;
      return;
    }

    carregando.value = true;
    try {
      const saldos = await estoqueService.listarSaldos({ produtoId });
      saldo.value = saldos.find((item) => item.produtoId === produtoId)?.saldo ?? 0;
    } catch {
      saldo.value = null;
    } finally {
      carregando.value = false;
    }
  }

  return {
    saldo,
    carregando,
    podeVerSaldo,
    carregarSaldo,
  };
}
