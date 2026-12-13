<template>
  <div class="margem-filtros">
    <relatorio-filtro-periodo
      :model-value="modelValue.periodo"
      @update:model-value="atualizar({ periodo: $event })"
    />
    <filtro-cliente-select
      :model-value="modelValue.clienteId"
      @update:model-value="atualizar({ clienteId: $event })"
    />
    <agro-select-cadastro
      :model-value="modelValue.produtoId"
      entidade="produto"
      label="Produto"
      class="margem-filtros__campo"
      dense
      clearable
      :options="produtoOpcoes"
      :loading="carregandoProdutos"
      @update:model-value="atualizar({ produtoId: ($event as string | null) ?? null })"
      @atualizar="carregarProdutos()"
    />
    <agro-select-cadastro
      v-if="!carteiraRestrita"
      :model-value="modelValue.vendedorUsuarioId"
      entidade="usuario"
      label="Vendedor"
      class="margem-filtros__campo"
      dense
      clearable
      :options="vendedorOpcoes"
      :loading="carregandoVendedores"
      @update:model-value="atualizar({ vendedorUsuarioId: ($event as string | null) ?? null })"
      @atualizar="carregarVendedores()"
    />
  </div>
</template>

<script setup lang="ts">
import FiltroClienteSelect from 'components/relatorios/FiltroClienteSelect.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useProdutoOpcoesEstoque } from 'composables/useProdutoOpcoesEstoque';
import { useVendedoresVisita } from 'composables/useVendedoresVisita';
import type { FiltrosMargem } from 'utils/relatorios/margemParams';
import { onMounted } from 'vue';

const props = defineProps<{ modelValue: FiltrosMargem }>();
const emit = defineEmits<{ 'update:modelValue': [valor: FiltrosMargem] }>();

const {
  produtoOpcoes,
  carregando: carregandoProdutos,
  carregar: carregarProdutos,
} = useProdutoOpcoesEstoque();
const { carteiraRestrita, vendedorOpcoes, carregandoVendedores, carregarVendedores } =
  useVendedoresVisita();

function atualizar(parcial: Partial<FiltrosMargem>): void {
  emit('update:modelValue', { ...props.modelValue, ...parcial });
}

onMounted(() => {
  void carregarVendedores();
});
</script>

<style scoped>
.margem-filtros {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  align-items: flex-start;
}

.margem-filtros__campo {
  min-width: 220px;
}
</style>
