<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-btn-toggle
        v-model="modo"
        unelevated
        toggle-color="primary"
        :options="OPCOES_MODO_ANIVERSARIANTES"
      />
      <q-select
        v-if="modo === 'mes'"
        v-model="mes"
        outlined
        dense
        emit-value
        map-options
        label="Mês"
        class="filtro"
        :options="OPCOES_MES"
      />
      <q-input
        v-else
        v-model.number="dias"
        outlined
        dense
        type="number"
        min="1"
        max="366"
        label="Próximos dias"
        class="filtro"
      />
      <filtro-vendedor-relatorio v-model="vendedorId" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar aniversariantes"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <agro-table-skeleton v-if="carregando && itens.length === 0" :colunas="6" />
    <empty-state
      v-else-if="!carregando && itens.length === 0"
      titulo="Nenhum aniversariante"
      descricao="Nenhum cliente faz aniversário no período escolhido."
      icon="cake"
    />
    <q-table
      v-else
      flat
      bordered
      row-key="clienteId"
      :rows="itens"
      :columns="colunas"
      :loading="carregando"
      :rows-per-page-options="[10, 25, 50]"
    >
      <template #body-cell-dataAniversario="props">
        <q-td :props="props">{{ formatarData(props.row.dataAniversario) }}</q-td>
      </template>
      <template #body-cell-telefone="props">
        <q-td :props="props">
          {{ props.row.telefone ? formatarTelefone(props.row.telefone) : '—' }}
        </q-td>
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import FiltroVendedorRelatorio from 'components/relatorios/clientes/FiltroVendedorRelatorio.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioClientesAniversariantes } from 'composables/relatorios/useRelatorioClientesAniversariantes';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { AniversarianteDto } from 'types/dtos/relatorios/clientes.dto';
import { formatarData, formatarTelefone } from 'utils/formatters';
import {
  OPCOES_MES,
  OPCOES_MODO_ANIVERSARIANTES,
  type ModoAniversariantes,
} from 'utils/relatorios/clientesAniversariantes';
import { onMounted, ref } from 'vue';

const { itens, carregando, exportando, carregar, exportar } = useRelatorioClientesAniversariantes();

const modo = ref<ModoAniversariantes>('mes');
const mes = ref(new Date().getMonth() + 1);
const dias = ref(30);
const vendedorId = ref<string | null>(null);

const colunas: QTableColumn<AniversarianteDto>[] = [
  { name: 'dataAniversario', label: 'Aniversário', field: 'dataAniversario', align: 'left' },
  { name: 'nome', label: 'Cliente', field: 'nome', align: 'left' },
  { name: 'idade', label: 'Idade', field: 'idade', align: 'right' },
  { name: 'vendedorNome', label: 'Vendedor', field: (a) => a.vendedorNome ?? '—', align: 'left' },
  { name: 'telefone', label: 'Telefone', field: 'telefone', align: 'left' },
  { name: 'email', label: 'E-mail', field: (a) => a.email ?? '—', align: 'left' },
];

function params() {
  return {
    mes: modo.value === 'mes' ? mes.value : undefined,
    dias: modo.value === 'dias' ? dias.value : undefined,
    vendedorUsuarioId: vendedorId.value ?? undefined,
  };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

async function exportarArquivo(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, params());
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}
.filtro {
  min-width: 160px;
}
</style>
