<template>
  <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
    <q-card class="sugestoes-dialog">
      <q-card-section>
        <h3 class="sugestoes-dialog__titulo">Vincular lançamento</h3>
        <p v-if="transacao" class="sugestoes-dialog__texto">
          {{ formatarData(transacao.data) }} · {{ formatarMoeda(transacao.valor) }} · {{ transacao.descricao }}
        </p>
        <p class="sugestoes-dialog__aviso">
          O vínculo só liga o lançamento ao título. A baixa continua manual.
        </p>
        <ul class="sugestoes-dialog__lista">
          <li v-for="s in sugestoes" :key="chave(s)" class="sugestao">
            <div class="sugestao__corpo">
              <div class="sugestao__topo">
                <strong>{{ s.pessoaNome ?? 'Pessoa não identificada' }}</strong>
                <agro-badge
                  :label="s.confianca === 'Forte' ? 'Provável' : 'Possível'"
                  :variant="s.confianca === 'Forte' ? 'success' : 'warning'"
                />
              </div>
              <span class="sugestao__detalhe">
                {{ formatarMoeda(s.valor) }}
                <template v-if="s.vencimento"> · venc. {{ formatarData(s.vencimento) }}</template>
                <template v-if="s.baixado"> · já baixado</template>
              </span>
              <span class="sugestao__detalhe">{{ s.motivo }}</span>
            </div>
            <agro-btn
              color="primary"
              unelevated
              label="Vincular"
              descricao="Vincular lançamento a este título"
              :loading="salvando"
              @click="emit('vincular', s)"
            />
          </li>
        </ul>
      </q-card-section>
      <q-card-actions align="right">
        <agro-btn flat label="Fechar" descricao="Fechar" @click="emit('update:modelValue', false)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import type { SugestaoConciliacaoDto, TransacaoBancariaDto } from 'types/dtos/financeiro-gestao.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';

defineProps<{
  modelValue: boolean;
  transacao: TransacaoBancariaDto | null;
  sugestoes: SugestaoConciliacaoDto[];
  salvando: boolean;
}>();
const emit = defineEmits<{
  'update:modelValue': [valor: boolean];
  vincular: [sugestao: SugestaoConciliacaoDto];
}>();

function chave(s: SugestaoConciliacaoDto): string {
  return `${s.contaReceberId ?? ''}${s.contaPagarId ?? ''}${s.origem}`;
}
</script>

<style scoped>
.sugestoes-dialog {
  width: 100%;
  max-width: 560px;
}
.sugestoes-dialog__titulo {
  margin: 0 0 var(--spacing-2);
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
}
.sugestoes-dialog__texto {
  margin: 0 0 var(--spacing-2);
}
.sugestoes-dialog__aviso {
  margin: 0 0 var(--spacing-4);
  color: var(--color-text-secondary);
}
.sugestoes-dialog__lista {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.sugestao {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
}
.sugestao__corpo {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}
.sugestao__topo {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}
.sugestao__detalhe {
  color: var(--color-text-secondary);
}
</style>
