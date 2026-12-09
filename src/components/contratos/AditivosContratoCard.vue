<template>
  <agro-card class="q-mb-md">
    <div class="cabecalho">
      <div class="text-subtitle2">Aditivos</div>
      <agro-btn
        v-if="editavel"
        flat
        color="primary"
        icon="add"
        label="Novo aditivo"
        descricao="Registrar aditivo do contrato"
        @click="abrirNovo"
      />
    </div>
    <empty-state v-if="aditivos.length === 0" titulo="Nenhum aditivo registrado." />
    <q-list v-else separator>
      <q-item v-for="aditivo in aditivos" :key="aditivo.id">
        <q-item-section>
          <q-item-label>{{ aditivo.texto }}</q-item-label>
          <q-item-label caption>Vigente em {{ formatarData(aditivo.vigenteEm) }}</q-item-label>
        </q-item-section>
        <q-item-section v-if="editavel" side>
          <div class="acoes">
            <agro-icon-btn icon="edit" descricao="Editar aditivo" @click="abrirEdicao(aditivo)" />
            <agro-icon-btn
              icon="delete"
              descricao="Remover aditivo"
              @click="$emit('remover', aditivo.id)"
            />
          </div>
        </q-item-section>
      </q-item>
    </q-list>

    <q-dialog v-model="dialogAberto" persistent>
      <q-card class="dialog">
        <q-card-section>
          <h4 class="titulo">{{ editandoId ? 'Editar aditivo' : 'Novo aditivo' }}</h4>
        </q-card-section>
        <q-card-section>
          <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
            <q-input
              v-model="form.texto"
              outlined
              label="Texto do aditivo"
              class="field-required"
              type="textarea"
              autogrow
              :rules="[obrigatorio]"
            />
            <q-input v-model="form.vigenteEm" outlined label="Vigente em" type="date" />
            <div class="agro-form-actions">
              <agro-btn flat label="Cancelar" descricao="Fechar" @click="dialogAberto = false" />
              <agro-btn
                color="primary"
                unelevated
                label="Salvar"
                descricao="Salvar aditivo"
                type="submit"
                :loading="loading"
              />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </agro-card>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import AgroIconBtn from 'components/ui/AgroIconBtn.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import type { AditivoContratoDto, SalvarAditivoPayload } from 'types/dtos/contrato.dto';
import { formatarData } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { reactive, ref } from 'vue';

defineProps<{
  aditivos: AditivoContratoDto[];
  editavel: boolean;
  loading?: boolean;
}>();

const emit = defineEmits<{
  salvar: [payload: SalvarAditivoPayload, aditivoId: string | null];
  remover: [aditivoId: string];
}>();

const dialogAberto = ref(false);
const editandoId = ref<string | null>(null);
const form = reactive({ texto: '', vigenteEm: '' });

function abrirNovo(): void {
  editandoId.value = null;
  form.texto = '';
  form.vigenteEm = new Date().toISOString().slice(0, 10);
  dialogAberto.value = true;
}

function abrirEdicao(aditivo: AditivoContratoDto): void {
  editandoId.value = aditivo.id;
  form.texto = aditivo.texto;
  form.vigenteEm = aditivo.vigenteEm;
  dialogAberto.value = true;
}

function confirmar(): void {
  emit('salvar', { texto: form.texto.trim(), vigenteEm: form.vigenteEm || null }, editandoId.value);
  dialogAberto.value = false;
}
</script>

<style scoped>
.cabecalho {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-2);
}

.acoes {
  display: flex;
  gap: var(--spacing-1);
}

.dialog {
  max-width: 520px;
  width: 100%;
}

.titulo {
  margin: 0;
}
</style>
