<template>
  <div class="agro-filter-bar">
    <relatorio-filtro-periodo v-model="periodo" />
    <q-select
      v-model="agrupamento"
      outlined
      dense
      emit-value
      map-options
      label="Agrupar por"
      class="filtro"
      :options="agrupamentoOpcoes"
    />
    <filtro-cliente-select v-model="clienteId" />
    <agro-select-cadastro
      v-model="vendedorUsuarioId"
      entidade="usuario"
      label="Vendedor"
      class="filtro"
      dense
      clearable
      :options="vendedorOpcoes"
      :loading="carregandoVendedores"
      @atualizar="carregarVendedores()"
    />
    <agro-select-cadastro
      v-model="produtoId"
      entidade="produto"
      label="Produto"
      class="filtro"
      dense
      clearable
      :options="produtoOpcoes"
      @atualizar="carregarProdutos()"
    />
    <agro-select-cadastro
      v-model="categoriaProdutoId"
      entidade="categoriaProduto"
      label="Categoria"
      class="filtro"
      dense
      clearable
      :options="categoriaOpcoes"
      :loading="carregandoCategorias"
      @atualizar="carregarCategorias()"
    />
  </div>
</template>

<script setup lang="ts">
import FiltroClienteSelect from 'components/relatorios/FiltroClienteSelect.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useCategoriasProduto } from 'composables/useCategoriasProduto';
import { useProdutoOpcoesEstoque } from 'composables/useProdutoOpcoesEstoque';
import { useVendedoresVisita } from 'composables/useVendedoresVisita';
import type { AgrupamentoVendasPeriodo } from 'types/dtos/relatorios/vendas.dto';
import type { FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted } from 'vue';

const periodo = defineModel<FiltroPeriodoRelatorio>('periodo', { required: true });
const agrupamento = defineModel<AgrupamentoVendasPeriodo>('agrupamento', { required: true });
const clienteId = defineModel<string | null>('clienteId', { required: true });
const vendedorUsuarioId = defineModel<string | null>('vendedorUsuarioId', { required: true });
const produtoId = defineModel<string | null>('produtoId', { required: true });
const categoriaProdutoId = defineModel<string | null>('categoriaProdutoId', { required: true });

const agrupamentoOpcoes = [
  { label: 'Dia', value: 'Dia' },
  { label: 'Mês', value: 'Mes' },
  { label: 'Ano-safra', value: 'AnoSafra' },
];

const { vendedorOpcoes, carregandoVendedores, carregarVendedores } = useVendedoresVisita();
const { produtoOpcoes, carregar: carregarProdutos } = useProdutoOpcoesEstoque();
const { categorias, carregando: carregandoCategorias, carregar } = useCategoriasProduto();

const categoriaOpcoes = computed(() =>
  categorias.value.map((categoria) => ({ label: categoria.nome, value: categoria.id })),
);

function carregarCategorias(): void {
  void carregar({ ativo: true });
}

onMounted(() => {
  void carregarVendedores();
  void carregarProdutos();
  carregarCategorias();
});
</script>

<style scoped>
.filtro {
  min-width: 180px;
}
</style>
