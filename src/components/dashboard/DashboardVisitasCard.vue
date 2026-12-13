<template>
  <agro-card :class="{ 'visitas-card--atraso': atrasadas.length > 0 }">
    <div class="secao-header">
      <div class="text-subtitle1">{{ vendedorUsuarioId ? 'Visitas do vendedor' : 'Minhas visitas' }}</div>
      <agro-btn
        flat
        dense
        color="primary"
        label="Ver visitas"
        descricao="Ir para visitas técnicas"
        :to="{ name: 'safras-visitas-tecnicas' }"
      />
    </div>

    <agro-form-skeleton v-if="carregando && !agenda" :campos="2" />

    <template v-else-if="agenda">
      <div v-if="atrasadas.length > 0" class="aviso-atraso">
        <q-icon name="warning" />
        <span>
          {{ atrasadas.length }} visita(s) atrasada(s). Faça a visita e marque como realizada, ou reagende.
        </span>
      </div>

      <empty-state
        v-if="atrasadas.length === 0 && proximas.length === 0"
        titulo="Nenhuma visita por perto"
        :descricao="`Sem visitas agendadas até ${rotuloJanela}.`"
        icon="event_available"
      />

      <q-list v-else separator>
        <q-item v-for="visita in itens" :key="visita.id">
          <q-item-section avatar top>
            <agro-badge
              v-if="visita.atrasada"
              variant="error"
              :label="`Atrasada ${visita.diasAtraso} dia(s)`"
            />
            <agro-badge v-else variant="info" :label="rotuloQuando(visita.dataVisita)" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ titulo(visita) }}</q-item-label>
            <q-item-label caption>
              {{ formatarData(visita.dataVisita) }} · {{ rotuloTipo(visita.tipo) }}
              <template v-if="visita.observacoes"> · {{ visita.observacoes }}</template>
            </q-item-label>
          </q-item-section>
          <q-item-section side class="visita-acoes">
            <agro-btn
              v-if="!vendedorUsuarioId"
              flat
              dense
              color="primary"
              icon="task_alt"
              label="Realizada"
              descricao="Marcar visita como realizada"
              :loading="salvandoId === visita.id"
              @click="marcarRealizada(visita.id)"
            />
            <agro-btn
              flat
              dense
              icon="edit_calendar"
              label="Abrir"
              descricao="Abrir a visita para reagendar ou completar"
              :to="{ name: 'safras-visitas-tecnicas', query: { visita: visita.id } }"
            />
          </q-item-section>
        </q-item>
      </q-list>
    </template>
  </agro-card>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAgendaVisitas } from 'composables/useAgendaVisitas';
import { useClientes } from 'composables/useClientes';
import { useFazendas } from 'composables/useFazendas';
import { TipoVisitaTecnicaOpcoes } from 'constants/enums';
import type { VisitaTecnicaDto } from 'types/dtos/safras.dto';
import { formatarData } from 'utils/formatters';
import { computed, onMounted, watch } from 'vue';

const props = defineProps<{ vendedorUsuarioId?: string | null }>();

const { agenda, carregando, salvandoId, carregar, marcarRealizada } = useAgendaVisitas();
const { clientes, carregar: carregarClientes } = useClientes();
const { fazendas, carregar: carregarFazendas } = useFazendas();

const atrasadas = computed(() => agenda.value?.atrasadas ?? []);
const proximas = computed(() => agenda.value?.proximas ?? []);
const itens = computed(() => [...atrasadas.value, ...proximas.value]);

const rotuloJanela = computed(() => {
  const dias = agenda.value?.diasAntecedencia ?? 1;
  if (dias === 0) return 'hoje';
  if (dias === 1) return 'amanhã';
  return `daqui a ${dias} dias`;
});

function rotuloQuando(data: string): string {
  const hoje = agenda.value?.hoje.slice(0, 10);
  if (data.slice(0, 10) === hoje) return 'Hoje';
  return 'Amanhã ou depois';
}

function rotuloTipo(tipo: string): string {
  return TipoVisitaTecnicaOpcoes.find((o) => o.value === tipo)?.label ?? tipo;
}

function titulo(visita: VisitaTecnicaDto): string {
  const cliente = clientes.value.find((c) => c.id === visita.clienteId);
  const fazenda = fazendas.value.find((f) => f.id === visita.fazendaId);
  const partes = [cliente ? cliente.nomeFantasia || cliente.nomeRazao : null, fazenda?.nome ?? null];
  return partes.filter(Boolean).join(' · ') || 'Visita sem cliente';
}

watch(
  () => props.vendedorUsuarioId,
  (vendedor) => void carregar(undefined, vendedor),
);

onMounted(() => {
  void carregar(undefined, props.vendedorUsuarioId);
  void carregarClientes();
  void carregarFazendas();
});
</script>

<style scoped>
.visitas-card--atraso {
  border-left: 4px solid var(--color-error-500);
}
.aviso-atraso {
  align-items: center;
  background: var(--color-error-50);
  border-radius: var(--radius-md);
  color: var(--color-error-700);
  display: flex;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-3);
  padding: var(--spacing-2) var(--spacing-3);
}
.visita-acoes {
  flex-direction: row;
  gap: var(--spacing-1);
}
</style>
