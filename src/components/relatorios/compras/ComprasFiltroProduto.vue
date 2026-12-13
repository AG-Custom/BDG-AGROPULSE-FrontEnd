<template>
  <agro-select-cadastro
    :model-value="modelValue"
    entidade="produto"
    label="Produto"
    dense
    clearable
    use-input
    input-debounce="0"
    class="filtro-select"
    :options="opcoesFiltradas"
    :loading="carregando"
    @filter="filtrar"
    @atualizar="carregar()"
    @update:model-value="$emit('update:modelValue', ($event as string | null) ?? null)"
  />
</template>

<script setup lang="ts">
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useProdutoOpcoesEstoque } from 'composables/useProdutoOpcoesEstoque';
import { computed, ref } from 'vue';

defineProps<{ modelValue: string | null }>();
defineEmits<{ 'update:modelValue': [valor: string | null] }>();

const { produtoOpcoes, carregando, carregar } = useProdutoOpcoesEstoque();
const termo = ref('');

const opcoesFiltradas = computed(() => {
  const busca = termo.value.trim().toLowerCase();
  return busca
    ? produtoOpcoes.value.filter((o) => o.label.toLowerCase().includes(busca))
    : produtoOpcoes.value;
});

function filtrar(valor: string, update: (fn: () => void) => void): void {
  update(() => {
    termo.value = valor;
  });
}
</script>

<style scoped>
.filtro-select {
  min-width: 240px;
}
</style>
