<template>
  <q-select
    :model-value="modelValue"
    outlined
    dense
    clearable
    emit-value
    map-options
    label="Vendedor"
    class="filtro-vendedor"
    :options="vendedorOpcoes"
    :loading="carregandoVendedores"
    @update:model-value="emit('update:modelValue', ($event as string | null) ?? null)"
  />
</template>

<script setup lang="ts">
import { useVendedoresVisita } from 'composables/useVendedoresVisita';
import { onMounted } from 'vue';

defineProps<{ modelValue: string | null }>();
const emit = defineEmits<{ 'update:modelValue': [valor: string | null] }>();

const { vendedorOpcoes, carregandoVendedores, carregarVendedores } = useVendedoresVisita();

onMounted(() => {
  void carregarVendedores();
});
</script>

<style scoped>
.filtro-vendedor {
  min-width: 200px;
}
</style>
