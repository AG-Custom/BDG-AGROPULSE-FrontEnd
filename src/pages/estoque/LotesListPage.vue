<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Lotes"
      subtitulo="Consulte os lotes de estoque da unidade operacional atual."
    />

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar">
          <q-select
            v-model="filtroProduto"
            outlined
            dense
            label="Produto"
            emit-value
            map-options
            clearable
            class="estoque-lotes__produto"
            :options="produtoOpcoes"
            :loading="carregandoProdutos"
          />

          <q-toggle
            v-model="apenasComSaldo"
            label="Somente com saldo"
            dense
          />
        </div>

        <agro-table-skeleton v-if="carregando && lotes.length === 0" :colunas="6" />

        <empty-state
          v-else-if="!carregando && lotes.length === 0"
          titulo="Nenhum lote encontrado"
          :descricao="descricaoVazia"
          icon="qr_code_2"
        />

        <q-table
          v-else
          flat
          bordered
          row-key="id"
          class="estoque-lotes__tabela"
          :rows="lotes"
          :columns="colunas"
          :loading="carregando"
          v-model:pagination="paginacao"
          :rows-per-page-options="[10, 25, 50]"
          @request="aoPaginar"
        >
          <template #body-cell-produtoId="props">
            <q-td :props="props">
              {{ rotuloProduto(props.row.produtoId) }}
            </q-td>
          </template>

          <template #body-cell-quantidade="props">
            <q-td :props="props">
              <span class="text-metric">{{ formatarDecimal(props.row.quantidade) }}</span>
            </q-td>
          </template>

          <template #body-cell-custoUnitario="props">
            <q-td :props="props">
              <span class="text-metric">{{ formatarDecimal(props.row.custoUnitario) }}</span>
            </q-td>
          </template>

          <template #body-cell-dataValidade="props">
            <q-td :props="props">
              {{ formatarData(props.row.dataValidade) }}
            </q-td>
          </template>

          <template #body-cell-dataFabricacao="props">
            <q-td :props="props">
              {{ formatarData(props.row.dataFabricacao) }}
            </q-td>
          </template>

          <template #body-cell-notaFiscalOrigemId="props">
            <q-td :props="props">
              {{ props.row.notaFiscalOrigemId ? 'Sim' : '—' }}
            </q-td>
          </template>

          <template #body-cell-ativo="props">
            <q-td :props="props">
              <agro-badge
                :label="props.row.ativo ? 'Ativo' : 'Inativo'"
                :variant="props.row.ativo ? 'success' : 'default'"
              />
            </q-td>
          </template>

          <template #body-cell-acoes="props">
            <q-td :props="props">
              <agro-acoes-menu
                :mostrar-editar="false"
                :mostrar-status="false"
               @visualizar="abrirDialogVisualizar(props.row)">
                <q-item
                  v-close-popup
                  clickable
                  dense
                  class="agro-acoes-menu__item"
                  @click="abrirGenealogia(props.row)"
                >
                  <q-item-section avatar>
                    <span class="agro-acoes-menu__icon agro-acoes-menu__icon--view">
                      <q-icon name="account_tree" size="16px" />
                    </span>
                  </q-item-section>
                  <q-item-section>Genealogia do lote</q-item-section>
                </q-item>
              </agro-acoes-menu>
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>

    <q-dialog v-model="dialogGenealogia">
      <q-card class="dialog-genealogia">
        <q-card-section>
          <h4 class="titulo">Genealogia — {{ loteSelecionado?.numeroLote }}</h4>
        </q-card-section>
        <q-card-section>
          <agro-form-skeleton v-if="carregandoGenealogia" :campos="3" />
          <template v-else-if="genealogia">
            <h5 class="subtitulo">Lotes pai (origem)</h5>
            <empty-state
              v-if="genealogia.pais.length === 0"
              titulo="Sem origem"
              descricao="Nenhum vínculo de matéria-prima."
              icon="account_tree"
            />
            <q-list v-else bordered separator>
              <q-item v-for="v in genealogia.pais" :key="v.id">
                <q-item-section>
                  <q-item-label>Lote {{ numeroLote(v.lotePaiId) }}</q-item-label>
                  <q-item-label caption>
                    {{ v.origem }} · qtd {{ formatarDecimal(v.quantidade) }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>

            <h5 class="subtitulo">Lotes filhos (derivados)</h5>
            <empty-state
              v-if="genealogia.filhos.length === 0"
              titulo="Sem derivados"
              descricao="Nenhum lote gerado a partir deste."
              icon="account_tree"
            />
            <q-list v-else bordered separator>
              <q-item v-for="v in genealogia.filhos" :key="v.id">
                <q-item-section>
                  <q-item-label>Lote {{ numeroLote(v.loteFilhoId) }}</q-item-label>
                  <q-item-label caption>
                    {{ v.origem }} · qtd {{ formatarDecimal(v.quantidade) }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </template>
        </q-card-section>
        <q-card-actions align="right">
          <agro-btn flat label="Fechar" descricao="Fechar" @click="dialogGenealogia = false" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="dialogVisualizar">
      <q-card class="dialog-visualizar">
        <q-card-section>
          <h4 class="titulo">Visualizar lote</h4>
        </q-card-section>
        <q-card-section>
          <q-form class="agro-formulario agro-formulario--bloqueado">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="loteVisualizar ? rotuloProduto(loteVisualizar.produtoId) : ''"
                  outlined
                  label="Produto"
                  readonly
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="loteVisualizar?.numeroLote ?? ''"
                  outlined
                  label="Lote interno"
                  readonly
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="loteVisualizar?.numeroLoteEntrada || '—'"
                  outlined
                  label="Lote de entrada"
                  readonly
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="loteVisualizar?.localizacao || '—'"
                  outlined
                  label="Localização estoque"
                  readonly
                />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  :model-value="loteVisualizar ? formatarDecimal(loteVisualizar.quantidade) : ''"
                  outlined
                  label="Quantidade"
                  readonly
                  input-class="text-metric"
                />
              </div>
              <div v-if="verCustos" class="col-12 col-md-4">
                <q-input
                  :model-value="loteVisualizar ? formatarDecimal(loteVisualizar.custoUnitario) : ''"
                  outlined
                  label="Custo unitário"
                  readonly
                  input-class="text-metric"
                />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  :model-value="loteVisualizar?.ativo ? 'Ativo' : 'Inativo'"
                  outlined
                  label="Status"
                  readonly
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="
                    loteVisualizar?.dataValidade ? formatarData(loteVisualizar.dataValidade) : '—'
                  "
                  outlined
                  label="Validade"
                  readonly
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="
                    loteVisualizar?.dataFabricacao
                      ? formatarData(loteVisualizar.dataFabricacao)
                      : '—'
                  "
                  outlined
                  label="Fabricação"
                  readonly
                />
              </div>
            </div>
            <div class="agro-form-actions">
              <agro-btn flat label="Fechar" descricao="Fechar" @click="dialogVisualizar = false" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useEstoqueLotes } from 'composables/useEstoqueLotes';
import { useProdutoOpcoesEstoque } from 'composables/useProdutoOpcoesEstoque';
import { useVerCustos } from 'composables/useVerCustos';
import type { QTableColumn } from 'quasar';
import { useNumerosLotes } from 'composables/useNumerosLotes';
import type { LoteDto } from 'types/dtos/estoque.dto';
import { formatarData, formatarDecimal } from 'utils/formatters';
import { computed, onMounted, ref, watch } from 'vue';

const {
  lotes,
  genealogia,
  carregando,
  carregandoGenealogia,
  carregarPagina: carregar,
  obterGenealogia,
  total,
  pagina,
  tamanho,
  irParaPagina,
} =
  useEstoqueLotes();

const paginacao = computed(() => ({
  page: pagina.value,
  rowsPerPage: tamanho.value,
  rowsNumber: total.value,
}));

async function aoPaginar(props: { pagination: { page: number; rowsPerPage: number } }): Promise<void> {
  await irParaPagina(props.pagination.page, props.pagination.rowsPerPage);
}
const {
  produtoOpcoes,
  carregando: carregandoProdutos,
  rotuloProduto,
} = useProdutoOpcoesEstoque();
const { verCustos } = useVerCustos();
const { resolver: resolverNumerosLotes, numeroLote } = useNumerosLotes();

const filtroProduto = ref<string | null>(null);
const apenasComSaldo = ref(true);
const dialogGenealogia = ref(false);
const loteSelecionado = ref<LoteDto | null>(null);
const dialogVisualizar = ref(false);
const loteVisualizar = ref<LoteDto | null>(null);

const colunas = computed(() => {
  const base: QTableColumn<LoteDto>[] = [
    { name: 'produtoId', label: 'Produto', field: 'produtoId', align: 'left', sortable: true },
    { name: 'numeroLote', label: 'Lote interno', field: 'numeroLote', align: 'left', sortable: true },
    {
      name: 'numeroLoteEntrada',
      label: 'Lote de entrada',
      field: 'numeroLoteEntrada',
      align: 'left',
      sortable: true,
      format: (valor: unknown) => (typeof valor === 'string' && valor.trim() ? valor : '—'),
    },
    { name: 'localizacao', label: 'Localização', field: 'localizacao', align: 'left', sortable: true },
    { name: 'quantidade', label: 'Quantidade', field: 'quantidade', align: 'right', sortable: true },
    {
      name: 'custoUnitario',
      label: 'Custo unitário',
      field: 'custoUnitario',
      align: 'right',
      sortable: true,
    },
    {
      name: 'dataValidade',
      label: 'Validade',
      field: 'dataValidade',
      align: 'left',
      sortable: true,
    },
    {
      name: 'dataFabricacao',
      label: 'Fabricação',
      field: 'dataFabricacao',
      align: 'left',
      sortable: true,
    },
    {
      name: 'notaFiscalOrigemId',
      label: 'NF origem',
      field: 'notaFiscalOrigemId',
      align: 'left',
    },
    { name: 'ativo', label: 'Status', field: 'ativo', align: 'left', sortable: true },
    { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
  ];

  return base.filter(
    (coluna) => coluna.name !== 'custoUnitario' || verCustos.value,
  );
});

const descricaoVazia = computed(() =>
  filtroProduto.value || apenasComSaldo.value
    ? 'Nenhum lote corresponde aos filtros aplicados.'
    : 'Ainda não há lotes cadastrados nesta unidade.',
);

async function abrirGenealogia(lote: LoteDto): Promise<void> {
  loteSelecionado.value = lote;
  dialogGenealogia.value = true;
  const ok = await obterGenealogia(lote.id);
  if (ok && genealogia.value) {
    void resolverNumerosLotes([
      ...genealogia.value.pais.map((v) => v.lotePaiId),
      ...genealogia.value.filhos.map((v) => v.loteFilhoId),
    ]);
  }
}

async function recarregar(): Promise<void> {
  pagina.value = 1;
  await carregar({
    produtoId: filtroProduto.value || undefined,
    apenasComSaldo: apenasComSaldo.value,
  });
}

watch([filtroProduto, apenasComSaldo], () => {
  void recarregar();
});

onMounted(() => {
  void recarregar();
});
function abrirDialogVisualizar(item: LoteDto): void {
  loteVisualizar.value = item;
  dialogVisualizar.value = true;
}

</script>

<style scoped>
.estoque-lotes__produto {
  min-width: min(320px, 100%);
}
.dialog-genealogia {
  min-width: min(440px, 92vw);
}
.dialog-visualizar {
  min-width: min(560px, 94vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
}
.subtitulo {
  margin: var(--spacing-4) 0 var(--spacing-2);
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
}
</style>
