<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="emit('update:modelValue', $event)">
    <q-card class="despesa-dialog">
      <q-card-section>
        <h3 class="despesa-dialog__titulo">Lançar como despesa</h3>
        <p v-if="transacao" class="despesa-dialog__texto">
          {{ formatarData(transacao.data) }} · {{ formatarMoeda(transacao.valor) }} · {{ transacao.descricao }}
        </p>
        <p class="despesa-dialog__aviso">
          Será criada uma conta a pagar já paga, na conta bancária desta conciliação, e o lançamento ficará vinculado a ela.
        </p>
        <agro-select-cadastro
          v-model="fornecedorId"
          entidade="fornecedor"
          label="Fornecedor"
          class="field-required"
          :options="opcoes"
          @atualizar="carregar()"
        />
        <q-input v-model="descricao" outlined class="q-mt-md" label="Descrição (opcional)" maxlength="300" />
      </q-card-section>
      <q-card-actions align="right">
        <agro-btn flat label="Cancelar" descricao="Cancelar lançamento da despesa" @click="emit('update:modelValue', false)" />
        <agro-btn
          color="primary"
          unelevated
          label="Lançar despesa"
          descricao="Criar a conta a pagar paga e vincular ao lançamento"
          :loading="salvando"
          :disable="!fornecedorId"
          @click="emit('confirmar', { fornecedorId, descricao: descricao.trim() || null })"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useFornecedores } from 'composables/useFornecedores';
import type { TransacaoBancariaDto } from 'types/dtos/financeiro-gestao.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, ref, watch } from 'vue';

const props = defineProps<{ modelValue: boolean; transacao: TransacaoBancariaDto | null; salvando: boolean }>();
const emit = defineEmits<{
  'update:modelValue': [valor: boolean];
  confirmar: [dados: { fornecedorId: string; descricao: string | null }];
}>();

const { fornecedores, carregar } = useFornecedores();
const fornecedorId = ref('');
const descricao = ref('');

const opcoes = computed(() => fornecedores.value.map((f) => ({ label: f.razaoSocial, value: f.id })));

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    fornecedorId.value = '';
    descricao.value = '';
    void carregar();
  },
);
</script>

<style scoped>
.despesa-dialog {
  width: 100%;
  max-width: 520px;
}
.despesa-dialog__titulo {
  margin: 0 0 var(--spacing-2);
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
}
.despesa-dialog__texto {
  margin: 0 0 var(--spacing-2);
}
.despesa-dialog__aviso {
  margin: 0 0 var(--spacing-4);
  color: var(--color-text-secondary);
}
</style>
