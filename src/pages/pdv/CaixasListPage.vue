<template>
  <q-page class="agro-page">
    <app-page-header titulo="Caixas do PDV" subtitulo="Aberturas, fechamentos e diferenças de caixa da unidade.">
      <agro-btn
        color="primary"
        unelevated
        icon="point_of_sale"
        label="Ir para o PDV"
        descricao="Abrir PDV"
        :to="{ name: 'pdv-vender' }"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar">
          <q-input v-model="filtroDe" outlined dense type="date" label="De" />
          <q-input v-model="filtroAte" outlined dense type="date" label="Até" />
        </div>

        <agro-table-skeleton v-if="carregando && sessoes.length === 0" :colunas="7" />

        <empty-state
          v-else-if="!carregando && sessoes.length === 0"
          titulo="Nenhum caixa no período"
          descricao="Os caixas abertos no PDV aparecem aqui."
          icon="point_of_sale"
        />

        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="sessoes"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-status="props">
            <q-td :props="props">
              <agro-badge
                :label="rotuloStatus(props.row.status)"
                :variant="varianteStatus(props.row.status)"
              />
            </q-td>
          </template>
          <template #body-cell-diferenca="props">
            <q-td :props="props" class="text-metric">
              <agro-badge
                v-if="props.row.diferenca !== null && props.row.diferenca !== 0"
                :label="formatarMoeda(props.row.diferenca)"
                :variant="props.row.diferenca < 0 ? 'error' : 'warning'"
              />
              <span v-else>{{ props.row.diferenca === null ? '—' : formatarMoeda(0) }}</span>
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props">
              <agro-acoes-menu
                :mostrar-editar="false"
                :mostrar-status="false"
                :visualizar-to="{ name: 'pdv-caixa-detalhe', params: { id: props.row.id } }"
              />
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import { rotuloStatus, varianteStatus } from 'utils/status-badge';
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useCaixaPdv } from 'composables/useCaixaPdv';
import { useUsuarios } from 'composables/useUsuarios';
import { SessaoCaixaStatus } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { SessaoCaixaDto } from 'types/dtos/caixa-pdv.dto';
import { formatarDataHora, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref, watch } from 'vue';

const { sessoes, carregando, carregarSessoes } = useCaixaPdv();
const { usuarios, carregar: carregarUsuarios, nomeCompleto } = useUsuarios();
const filtroDe = ref('');
const filtroAte = ref('');

const mapaUsuarios = computed(() => new Map(usuarios.value.map((u) => [u.id, nomeCompleto(u)])));

function moedaOuTraco(valor: number | null): string {
  return valor === null ? '—' : formatarMoeda(valor);
}

const colunas: QTableColumn<SessaoCaixaDto>[] = [
  { name: 'abertaEm', label: 'Abertura', field: 'abertaEm', align: 'left', sortable: true, format: formatarDataHora },
  {
    name: 'fechadaEm',
    label: 'Fechamento',
    field: 'fechadaEm',
    align: 'left',
    format: (v: string | null) => (v ? formatarDataHora(v) : '—'),
  },
  {
    name: 'operador',
    label: 'Operador',
    field: (row) => mapaUsuarios.value.get(row.operadorUsuarioId) ?? '—',
    align: 'left',
  },
  { name: 'saldoInicial', label: 'Saldo inicial', field: 'saldoInicial', align: 'right', format: formatarMoeda },
  { name: 'saldoCalculado', label: 'Esperado', field: 'saldoCalculado', align: 'right', format: moedaOuTraco },
  { name: 'saldoInformado', label: 'Contado', field: 'saldoInformado', align: 'right', format: moedaOuTraco },
  { name: 'diferenca', label: 'Diferença', field: 'diferenca', align: 'right' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

function recarregar(): void {
  void carregarSessoes({
    de: filtroDe.value || undefined,
    ate: filtroAte.value || undefined,
  });
}

watch([filtroDe, filtroAte], recarregar);

onMounted(() => {
  void carregarUsuarios();
  recarregar();
});
</script>
