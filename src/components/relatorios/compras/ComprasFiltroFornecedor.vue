<template>
  <agro-select-cadastro
    :model-value="modelValue"
    entidade="fornecedor"
    label="Fornecedor"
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
import { useFornecedores } from 'composables/useFornecedores';
import { computed, onMounted, ref } from 'vue';

defineProps<{ modelValue: string | null }>();
defineEmits<{ 'update:modelValue': [valor: string | null] }>();

const { fornecedores, carregando, carregar } = useFornecedores();
const termo = ref('');

const opcoes = computed(() =>
  fornecedores.value.map((f) => ({ label: f.razaoSocial, value: f.id })),
);
const opcoesFiltradas = computed(() => {
  const busca = termo.value.trim().toLowerCase();
  return busca ? opcoes.value.filter((o) => o.label.toLowerCase().includes(busca)) : opcoes.value;
});

function filtrar(valor: string, update: (fn: () => void) => void): void {
  update(() => {
    termo.value = valor;
  });
}

onMounted(() => {
  void carregar({ ativo: true });
});
</script>

<style scoped>
.filtro-select {
  min-width: 220px;
}
</style>
