<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Produtos"
      subtitulo="Gerencie o catálogo de produtos da sua empresa."
    >
      <div class="produtos-list__acoes-header">
        <agro-btn
          flat
          icon="table_view"
          label="Excel"
          descricao="Exportar listagem para Excel"
          :loading="exportando"
          @click="exportarLista('excel')"
        />
        <agro-btn
          flat
          icon="picture_as_pdf"
          label="PDF"
          descricao="Exportar listagem para PDF"
          :loading="exportando"
          @click="exportarLista('pdf')"
        />
        <agro-btn
          flat
          icon="upload_file"
          label="Importar"
          descricao="Importar produtos por planilha"
          @click="importacaoAberta = true"
        />
        <agro-btn
          color="primary"
          unelevated
          icon="add"
          label="Novo produto"
          descricao="Cadastrar um novo produto"
          :to="{ name: 'produto-novo' }"
        />
      </div>
    </app-page-header>

    <importacao-planilha-dialog v-model="importacaoAberta" tipo="produtos" @importado="recarregar" />

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar">
          <q-input
            v-model="filtroCodigo"
            outlined
            dense
            label="Código"
            clearable
            class="produtos-list__codigo"
          >
            <template #prepend>
              <q-icon name="tag" />
            </template>
          </q-input>

          <q-input
            v-model="filtroNome"
            outlined
            dense
            label="Nome"
            clearable
            class="produtos-list__nome"
          >
            <template #prepend>
              <q-icon name="search" />
            </template>
          </q-input>

          <q-select
            v-model="filtroCategoria"
            outlined
            dense
            label="Categoria"
            emit-value
            map-options
            clearable
            class="produtos-list__categoria"
            :options="categoriaOpcoes"
            :loading="carregandoCategorias"
          />

          <q-select
            v-model="filtroAtivo"
            outlined
            dense
            label="Status"
            emit-value
            map-options
            class="produtos-list__status"
            :options="opcoesStatus"
          />
        </div>

        <agro-table-skeleton v-if="carregando && produtos.length === 0" :colunas="6" />

        <empty-state
          v-else-if="!carregando && produtos.length === 0"
          titulo="Nenhum produto encontrado"
          :descricao="descricaoVazia"
          icon="inventory_2"
        >
          <agro-btn
            v-if="!filtroCodigo && !filtroNome && !filtroCategoria && filtroAtivo === 'ativos'"
            color="primary"
            unelevated
            label="Cadastrar produto"
            descricao="Ir para o cadastro de produto"
            :to="{ name: 'produto-novo' }"
          />
        </empty-state>

        <q-table
          v-else
          flat
          bordered
          row-key="id"
          class="produtos-list__tabela"
          :rows="produtos"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-numero="props">
            <q-td :props="props" class="text-metric">
              {{ props.row.numero }}
            </q-td>
          </template>

          <template #body-cell-tipoProduto="props">
            <q-td :props="props">
              {{ rotuloTipoProduto(props.row.tipoProduto) }}
            </q-td>
          </template>

          <template #body-cell-categoriaProdutoId="props">
            <q-td :props="props">
              {{ rotuloCategoriaPorId(props.row.categoriaProdutoId) }}
            </q-td>
          </template>

          <template #body-cell-precoVenda="props">
            <q-td :props="props" class="text-metric">
              {{ formatarMoeda(props.row.precoVenda) }}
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
            <q-td :props="props" class="produtos-list__acoes">
              <agro-acoes-menu
                :ativo="props.row.ativo"
                :editar-to="{ name: 'produto-editar', params: { id: props.row.id } }"
                :visualizar-to="{ name: 'produto-visualizar', params: { id: props.row.id } }"
                :loading-status="inativando || ativando"
@desabilitar="inativarProduto(props.row)"
                @ativar="ativarProduto(props.row)"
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
import ImportacaoPlanilhaDialog from 'components/shared/ImportacaoPlanilhaDialog.vue';
import { useCategoriasProduto } from 'composables/useCategoriasProduto';
import { useProdutos } from 'composables/useProdutos';
import { TipoProdutoOpcoes } from 'constants/enums';
import type { ExportacaoFormatoValor, TipoProdutoValor } from 'constants/enums';
import type { ListarProdutosParams, ProdutoResumoDto } from 'types/dtos/produto.dto';
import { formatarMoeda } from 'utils/formatters';
import type { QTableColumn } from 'quasar';
import { computed, onMounted, ref, watch } from 'vue';



const {
  produtos,
  carregando,
  inativando,
  ativando,
  exportando,
  carregar,
  solicitarInativacao,
  solicitarAtivacao,
  exportar,
} = useProdutos();

const {
  categorias,
  carregando: carregandoCategorias,
  carregar: carregarCategorias,
  rotuloCategoria,
} = useCategoriasProduto();

const filtroCodigo = ref('');
const filtroNome = ref('');
const filtroAtivo = ref<'ativos' | 'inativos' | 'todos'>('ativos');
const filtroCategoria = ref<string | null>(null);

const opcoesStatus = [
  { label: 'Ativos', value: 'ativos' },
  { label: 'Inativos', value: 'inativos' },
  { label: 'Todos', value: 'todos' },
];

const categoriaOpcoes = computed(() =>
  categorias.value.map((categoria) => ({
    label: rotuloCategoria(categoria),
    value: categoria.id,
  })),
);

const colunas: QTableColumn<ProdutoResumoDto>[] = [
  { name: 'numero', label: 'Código', field: 'numero', align: 'left', sortable: true },
  { name: 'descricao', label: 'Nome', field: 'descricao', align: 'left', sortable: true },
  { name: 'tipoProduto', label: 'Tipo', field: 'tipoProduto', align: 'left', sortable: true },
  { name: 'categoriaProdutoId', label: 'Categoria', field: 'categoriaProdutoId', align: 'left' },
  { name: 'precoVenda', label: 'Preço', field: 'precoVenda', align: 'right', sortable: true },
  { name: 'ativo', label: 'Status', field: 'ativo', align: 'left', sortable: true },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

const descricaoVazia = computed(() => {
  if (filtroCodigo.value || filtroNome.value || filtroCategoria.value || filtroAtivo.value !== 'ativos') {
    return 'Nenhum produto corresponde aos filtros aplicados.';
  }

  return 'Cadastre produtos para gerenciar estoque, preços e vendas.';
});

function rotuloTipoProduto(tipo: TipoProdutoValor): string {
  return TipoProdutoOpcoes.find((opcao) => opcao.value === tipo)?.label ?? tipo;
}

function rotuloCategoriaPorId(categoriaId: string): string {
  const categoria = categorias.value.find((item) => item.id === categoriaId);
  return categoria ? rotuloCategoria(categoria) : '—';
}

function montarParams(): ListarProdutosParams {
  const params: ListarProdutosParams = {};

  if (filtroAtivo.value === 'ativos') {
    params.ativo = true;
  } else if (filtroAtivo.value === 'inativos') {
    params.ativo = false;
  }

  const codigo = filtroCodigo.value.trim();
  if (codigo) {
    params.numero = codigo;
  }

  const nome = filtroNome.value.trim();
  if (nome) {
    params.nome = nome;
  }

  if (filtroCategoria.value) {
    params.categoriaProdutoId = filtroCategoria.value;
  }

  return params;
}

const importacaoAberta = ref(false);

async function recarregar(): Promise<void> {
  await carregar(montarParams());
}

async function inativarProduto(produto: ProdutoResumoDto): Promise<void> {
  await solicitarInativacao(produto);
}

async function ativarProduto(produto: ProdutoResumoDto): Promise<void> {
  await solicitarAtivacao(produto);
}

async function exportarLista(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, montarParams());
}

let debounceTimer: ReturnType<typeof setTimeout> | undefined;

watch([filtroCodigo, filtroNome, filtroAtivo, filtroCategoria], () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    void recarregar();
  }, 400);
});

onMounted(() => {
  void carregarCategorias({ ativo: true });
  void recarregar();
});

</script>

<style scoped>
.produtos-list__acoes-header {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}

.produtos-list__codigo {
  width: 160px;
}

.produtos-list__nome {
  flex: 1;
  min-width: 220px;
}

.produtos-list__categoria {
  min-width: 200px;
}

.produtos-list__status {
  min-width: 160px;
}

.produtos-list__acoes {
  white-space: nowrap;
}
</style>
