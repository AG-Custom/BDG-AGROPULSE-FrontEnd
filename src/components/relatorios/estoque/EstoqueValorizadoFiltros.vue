<template>
  <div class="agro-filter-bar">
    <agro-select-cadastro
      :model-value="modelValue.categoriaProdutoId ?? null"
      entidade="categoriaProduto"
      label="Categoria"
      dense
      clearable
      class="filtro"
      :options="categoriaOpcoes"
      :loading="carregandoCategorias"
      @update:model-value="atualizar({ categoriaProdutoId: texto($event) })"
      @atualizar="carregarCategorias({ ativo: true })"
    />
    <agro-select-cadastro
      :model-value="modelValue.produtoId ?? null"
      entidade="produto"
      label="Produto"
      dense
      clearable
      class="filtro"
      :options="produtoOpcoes"
      :loading="carregandoProdutos"
      @update:model-value="atualizar({ produtoId: texto($event) })"
      @atualizar="carregarProdutos()"
    />
    <agro-select-cadastro
      :model-value="modelValue.galpaoId ?? null"
      entidade="galpao"
      label="Galpão"
      dense
      clearable
      class="filtro"
      :options="galpaoOpcoes"
      :loading="carregandoGalpoes"
      @update:model-value="atualizar({ galpaoId: texto($event) })"
      @atualizar="carregarGalpoes({ ativo: true })"
    />
    <q-toggle
      :model-value="modelValue.porLote ?? false"
      label="Detalhar por lote"
      @update:model-value="atualizar({ porLote: Boolean($event) })"
    />
  </div>
</template>

<script setup lang="ts">
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useCategoriasProduto } from 'composables/useCategoriasProduto';
import { useGalpoes } from 'composables/useGalpoes';
import { useProdutoOpcoesEstoque } from 'composables/useProdutoOpcoesEstoque';
import type { EstoqueValorizadoParams } from 'types/dtos/relatorios/estoque.dto';
import { computed, onMounted } from 'vue';

const props = defineProps<{ modelValue: EstoqueValorizadoParams }>();
const emit = defineEmits<{ 'update:modelValue': [valor: EstoqueValorizadoParams] }>();

const { categorias, carregando: carregandoCategorias, carregar: carregarCategorias } =
  useCategoriasProduto();
const { galpoes, carregando: carregandoGalpoes, carregar: carregarGalpoes } = useGalpoes();
const {
  produtoOpcoes,
  carregando: carregandoProdutos,
  carregar: carregarProdutos,
} = useProdutoOpcoesEstoque();

const categoriaOpcoes = computed(() =>
  categorias.value.map((c) => ({ label: c.nome, value: c.id })),
);
const galpaoOpcoes = computed(() => galpoes.value.map((g) => ({ label: g.nome, value: g.id })));

function texto(valor: unknown): string | undefined {
  return valor ? String(valor) : undefined;
}

function atualizar(parcial: Partial<EstoqueValorizadoParams>): void {
  emit('update:modelValue', { ...props.modelValue, ...parcial });
}

onMounted(() => {
  void carregarCategorias({ ativo: true });
  void carregarGalpoes({ ativo: true });
});
</script>

<style scoped>
.filtro {
  min-width: 200px;
}
</style>
