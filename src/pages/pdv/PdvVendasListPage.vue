<template>
  <q-page class="agro-page">
    <app-page-header titulo="Vendas PDV" subtitulo="Histórico de vendas do ponto de venda.">
      <agro-btn
        color="primary"
        unelevated
        icon="point_of_sale"
        label="Nova venda"
        descricao="Abrir PDV"
        :to="{ name: 'pdv-vender' }"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar">
          <q-select
            v-model="filtroStatus"
            outlined
            dense
            label="Status"
            emit-value
            map-options
            clearable
            class="pdv-vendas__status"
            :options="PdvVendaStatusOpcoes"
          />
        </div>

        <agro-table-skeleton v-if="carregando && vendas.length === 0" :colunas="6" />

        <empty-state
          v-else-if="!carregando && vendas.length === 0"
          titulo="Nenhuma venda PDV"
          descricao="Registre a primeira venda no ponto de venda."
          icon="point_of_sale"
        >
          <agro-btn
            color="primary"
            unelevated
            label="Nova venda"
            descricao="Abrir PDV"
            :to="{ name: 'pdv-vender' }"
          />
        </empty-state>

        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="vendas"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
          v-model:pagination="paginacao"
        >
          <template #body-cell-createdAt="props">
            <q-td :props="props">{{ formatarDataHora(props.row.createdAt) }}</q-td>
          </template>
          <template #body-cell-clienteNome="props">
            <q-td :props="props">
              <span v-if="props.row.clienteNome">{{ props.row.clienteNome }}</span>
              <span v-else class="pdv-vendas__avulso">Consumidor final</span>
            </q-td>
          </template>
          <template #body-cell-aPrazo="props">
            <q-td :props="props">
              <agro-badge
                :label="props.row.aPrazo ? 'A prazo' : 'À vista'"
                :variant="props.row.aPrazo ? 'accent' : 'info'"
              />
            </q-td>
          </template>
          <template #body-cell-valorTotal="props">
            <q-td :props="props" class="text-metric">
              {{ formatarMoeda(props.row.valorTotal) }}
            </q-td>
          </template>
          <template #body-cell-status="props">
            <q-td :props="props">
              <agro-badge
                :label="rotuloPdvVendaStatus(props.row.status)"
                :variant="variantePdvVendaStatus(props.row.status)"
              />
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props">
              <agro-acoes-menu
                :mostrar-editar="false"
                :mostrar-status="false"
                :visualizar-to="{ name: 'pdv-venda-detalhe', params: { id: props.row.id } }"
              />
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { usePdv } from 'composables/usePdv';
import { PdvVendaStatusOpcoes, type PdvVendaStatusValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { PdvVendaResumoDto } from 'types/dtos/pdv.dto';
import { formatarDataHora, formatarMoeda } from 'utils/formatters';
import { rotuloPdvVendaStatus, variantePdvVendaStatus } from 'utils/pdv-venda.helpers';
import { onMounted, ref, watch } from 'vue';

const { vendas, carregando, carregarVendas } = usePdv();
const filtroStatus = ref<PdvVendaStatusValor | null>(null);
const paginacao = ref({ sortBy: 'createdAt', descending: true, page: 1, rowsPerPage: 10 });

const colunas: QTableColumn<PdvVendaResumoDto>[] = [
  { name: 'createdAt', label: 'Data', field: 'createdAt', align: 'left', sortable: true },
  { name: 'clienteNome', label: 'Cliente', field: 'clienteNome', align: 'left', sortable: true },
  { name: 'aPrazo', label: 'Pagamento', field: 'aPrazo', align: 'center' },
  { name: 'valorTotal', label: 'Total', field: 'valorTotal', align: 'right', sortable: true },
  { name: 'status', label: 'Status', field: 'status', align: 'center' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'center' },
];

watch(filtroStatus, () => {
  void carregarVendas(filtroStatus.value ? { status: filtroStatus.value } : undefined);
});

onMounted(() => {
  void carregarVendas();
});
</script>

<style scoped>
.pdv-vendas__status {
  min-width: 160px;
}
.pdv-vendas__avulso {
  color: var(--color-text-secondary);
}
</style>
