<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="emit('update:modelValue', $event)">
    <q-card class="dialog">
      <q-card-section>
        <h4 class="titulo">{{ titulo }}</h4>
        <p class="subtitulo">{{ instrucao }}</p>
      </q-card-section>
      <q-card-section>
        <div class="upload-bar">
          <q-file
            v-model="arquivo"
            outlined
            dense
            label="Planilha (.xlsx)"
            accept=".xlsx"
            clearable
            class="upload-bar__file"
            :disable="enviando"
          />
          <agro-btn
            color="primary"
            unelevated
            icon="upload"
            label="Importar"
            descricao="Enviar a planilha para importação"
            :loading="enviando"
            :disable="!arquivo"
            @click="enviar"
          />
        </div>
        <agro-btn
          flat
          icon="download"
          label="Baixar modelo"
          descricao="Baixar planilha modelo com as colunas esperadas"
          :loading="baixandoModelo"
          @click="baixarModelo"
        />

        <q-table
          v-if="resultado && resultado.erros.length > 0"
          flat
          bordered
          dense
          row-key="linha"
          class="erros"
          :rows="resultado.erros"
          :columns="colunas"
          :pagination="{ rowsPerPage: 10 }"
        />
      </q-card-section>
      <q-card-section class="agro-form-actions">
        <agro-btn flat label="Fechar" descricao="Fechar importação" @click="emit('update:modelValue', false)" />
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { useImportacaoPlanilha } from 'composables/useImportacaoPlanilha';
import type { QTableColumn } from 'quasar';
import type { ErroImportacaoDto, ImportacaoTipo } from 'types/dtos/importacao.dto';
import { computed, ref, watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  tipo: ImportacaoTipo;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  importado: [];
}>();

const { enviando, baixandoModelo, resultado, importar, baixarModelo, limpar } = useImportacaoPlanilha(props.tipo);
const arquivo = ref<File | null>(null);

const titulo = computed(() => (props.tipo === 'produtos' ? 'Importar produtos' : 'Importar estoque'));
const instrucao = computed(() =>
  props.tipo === 'produtos'
    ? 'Use o modelo: categoria e unidade pelo nome ou código já cadastrados. Se alguma linha tiver erro, nada é importado.'
    : 'Use o modelo: cada linha gera uma entrada de estoque pelo código do produto. Se alguma linha tiver erro, nada é importado.',
);

const colunas: QTableColumn<ErroImportacaoDto>[] = [
  { name: 'linha', label: 'Linha', field: 'linha', align: 'left', sortable: true },
  { name: 'mensagem', label: 'Erro', field: 'mensagem', align: 'left' },
];

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) {
      arquivo.value = null;
      limpar();
    }
  },
);

async function enviar(): Promise<void> {
  if (!arquivo.value) return;
  const ok = await importar(arquivo.value);
  if (ok) {
    arquivo.value = null;
    emit('importado');
    emit('update:modelValue', false);
  }
}
</script>

<style scoped>
.dialog {
  min-width: min(640px, 94vw);
}

.titulo {
  margin: 0;
}

.subtitulo {
  margin: var(--spacing-1) 0 0;
  color: var(--color-text-secondary);
}

.upload-bar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  align-items: flex-start;
  margin-bottom: var(--spacing-2);
}

.upload-bar__file {
  flex: 1 1 240px;
}

.erros {
  margin-top: var(--spacing-4);
}
</style>
