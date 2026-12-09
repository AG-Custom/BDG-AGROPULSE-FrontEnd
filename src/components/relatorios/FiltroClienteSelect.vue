<template>
  <agro-select-cadastro
    :model-value="modelValue"
    entidade="cliente"
    label="Cliente"
    class="filtro-cliente"
    dense
    clearable
    :options="opcoes"
    :loading="carregando"
    @update:model-value="emit('update:modelValue', ($event as string | null) ?? null)"
    @atualizar="carregar()"
  />
</template>

<script setup lang="ts">
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useClientes } from 'composables/useClientes';
import { computed, onMounted } from 'vue';

defineProps<{ modelValue: string | null }>();
const emit = defineEmits<{ 'update:modelValue': [valor: string | null] }>();

const { clientes, carregando, carregar } = useClientes();

const opcoes = computed(() =>
  clientes.value.map((cliente) => ({ label: cliente.nomeRazao, value: cliente.id })),
);

onMounted(() => {
  void carregar();
});
</script>

<style scoped>
.filtro-cliente {
  min-width: 240px;
}
</style>
