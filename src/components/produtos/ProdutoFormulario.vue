<template>
  <q-form ref="formRef" class="produto-formulario agro-formulario" greedy :class="{ 'agro-formulario--bloqueado': somenteLeitura }">
    <fieldset class="agro-formulario__fieldset">
<h3 class="produto-formulario__secao-titulo">Identificação</h3>
    <div class="row q-col-gutter-md">
      <div v-if="numero != null" class="col-12 col-md-3">
        <q-input
          outlined
          readonly
          label="Código"
          class="text-metric"
          :model-value="String(numero)"
        />
      </div>
      <div class="col-12" :class="{ 'col-md-9': numero != null }">
        <q-input
          v-model="formulario.descricao"
          outlined
          label="Nome"
          class="field-required"
          maxlength="300"
          aria-required="true"
          :rules="[obrigatorio]"
          :readonly="somenteLeitura"
        />
      </div>
      <div class="col-12 col-md-4">
        <agro-select-cadastro
          v-model="formulario.categoriaProdutoId"
          entidade="categoriaProduto"
          label="Categoria"
          class="field-required"
          aria-required="true"
          :options="categoriaOpcoes"
          :loading="carregandoCategorias"
          :readonly="somenteLeitura"
          :desabilitar-cadastro="somenteLeitura"
          :rules="[obrigatorio]"
          @atualizar="carregarCategorias({ ativo: true })"
        />
      </div>
      <div class="col-12 col-md-4">
        <q-input
          v-model="formulario.marca"
          outlined
          label="Marca"
          maxlength="120"
          hint="Opcional"
          :readonly="somenteLeitura"
        />
      </div>
      <div class="col-12 col-md-4">
        <agro-select-cadastro
          v-model="formulario.galpaoId"
          entidade="galpao"
          label="Galpão"
          clearable
          hint="Opcional"
          :options="galpaoOpcoes"
          :loading="carregandoGalpoes"
          :readonly="somenteLeitura"
          :desabilitar-cadastro="somenteLeitura"
          @atualizar="carregarGalpoes({ ativo: true })"
        />
      </div>
      <div class="col-12 col-md-4">
        <q-select
          v-model="formulario.tipoProduto"
          outlined
          label="Tipo de produto"
          class="field-required"
          emit-value
          map-options
          aria-required="true"
          :options="TipoProdutoOpcoes"
          :readonly="somenteLeitura"
          :rules="[obrigatorio]"
        />
      </div>
      <div class="col-12 col-md-4">
        <q-select
          v-model="formulario.unidadeMedidaId"
          outlined
          label="Unidade de medida"
          class="field-required"
          emit-value
          map-options
          aria-required="true"
          :options="unidadeMedidaOpcoes"
          :loading="carregandoUnidadesMedida"
          :readonly="somenteLeitura"
          :rules="[obrigatorio]"
        />
      </div>
    </div>

    <h3 class="produto-formulario__secao-titulo">Controle de estoque</h3>
    <div class="row q-col-gutter-md">
      <div v-if="quantidadeEstoque != null" class="col-12 col-md-4">
        <q-input
          outlined
          readonly
          label="Quantidade em estoque"
          class="text-metric"
          :model-value="quantidadeEstoqueFormatada"
          hint="Saldo atual na unidade"
        />
      </div>
      <div class="col-12 col-md-4">
        <q-toggle
          v-model="formulario.exigeLote"
          label="Exige lote"
          :disable="somenteLeitura"
        />
      </div>
      <div class="col-12 col-md-4">
        <q-toggle
          v-model="formulario.exigeValidade"
          label="Exige validade"
          :disable="somenteLeitura"
        />
      </div>
      <div class="col-12 col-md-4">
        <q-toggle
          v-model="formulario.exigeFabricacao"
          label="Exige fabricação"
          :disable="somenteLeitura"
        />
      </div>
      <div class="col-12 col-md-4">
        <q-input
          v-model="formulario.diasAlertaValidade"
          outlined
          label="Dias alerta validade"
          type="number"
          min="0"
          step="1"
          hint="Vazio usa a janela global de alertas"
          :readonly="somenteLeitura"
        />
      </div>
    </div>

    <h3 class="produto-formulario__secao-titulo">Comercial</h3>
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-3">
        <AgroMoneyInput
          v-model="formulario.precoVenda"
          label="Preço de venda"
          class="field-required"
          aria-required="true"
          :rules="[obrigatorio]"
          :readonly="somenteLeitura"
        />
      </div>
      <div class="col-12 col-md-3">
        <q-input
          v-model="formulario.fatorDivisaoNfe"
          outlined
          label="Fator divisão NF-e"
          type="number"
          min="0"
          step="any"
          hint="Ex.: 20 se a nota vem em CX de 20 L e o estoque é em L. Nota já na unidade de estoque não é convertida."
          :readonly="somenteLeitura"
        />
      </div>
      <div v-if="verCustos" class="col-12 col-md-3">
        <q-input
          v-model="formulario.margemMinimaPercentual"
          outlined
          label="Margem mínima (%)"
          type="number"
          min="0"
          step="0.01"
          :readonly="somenteLeitura"
        />
      </div>
      <div class="col-12 col-md-3">
        <q-input
          v-model="formulario.comissaoPercentual"
          outlined
          label="Comissão (%)"
          type="number"
          min="0"
          step="0.01"
          hint="Vazio usa comissão padrão da empresa"
          :readonly="somenteLeitura"
        />
      </div>
      <div v-if="verCustos && modo === 'editar' && custoMedioPonderado != null" class="col-12 col-md-3">
        <q-input
          outlined
          label="Custo médio ponderado"
          :model-value="formatarMoeda(custoMedioPonderado)"
          readonly
          class="text-metric"
        />
      </div>
      <div v-if="verCustos && modo === 'editar'" class="col-12 col-md-3">
        <q-select
          v-model="formulario.metodoCusteio"
          outlined
          label="Método de custeio"
          emit-value
          map-options
          clearable
          :options="MetodoCusteioOpcoes"
          :readonly="somenteLeitura"
        />
      </div>
      <div v-if="verCustos && modo === 'editar' && !somenteLeitura" class="col-12 col-md-6">
        <q-toggle
          v-model="formulario.recalcularMargemAPartirDoPreco"
          label="Recalcular margem a partir do preço"
        />
      </div>
    </div>
  </fieldset>
</q-form>
</template>

<script setup lang="ts">
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useCategoriasProduto } from 'composables/useCategoriasProduto';
import { useGalpoes } from 'composables/useGalpoes';
import { useUnidadesMedida } from 'composables/useUnidadesMedida';
import { useVerCustos } from 'composables/useVerCustos';
import { MetodoCusteioOpcoes, TipoProdutoOpcoes } from 'constants/enums';
import type { QForm } from 'quasar';
import type { ProdutoFormModel } from 'types/dtos/produto.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { computed, onMounted, ref } from 'vue';

const props = defineProps<{
  modo: 'criar' | 'editar';
  somenteLeitura?: boolean;
  custoMedioPonderado?: number | null;
  numero?: number | null;
  quantidadeEstoque?: number | null;
}>();

const formulario = defineModel<ProdutoFormModel>('formulario', { required: true });
const { verCustos } = useVerCustos();

const formRef = ref<QForm | null>(null);

const {
  categorias,
  carregando: carregandoCategorias,
  carregar: carregarCategorias,
  rotuloCategoria,
} = useCategoriasProduto();

const {
  galpoes,
  carregando: carregandoGalpoes,
  carregar: carregarGalpoes,
  rotuloGalpao,
} = useGalpoes();

const {
  unidadesMedida,
  carregando: carregandoUnidadesMedida,
  carregar: carregarUnidadesMedida,
  rotuloUnidadeMedida,
} = useUnidadesMedida();

const categoriaOpcoes = computed(() =>
  categorias.value
    .filter((categoria) => categoria.ativo || categoria.id === formulario.value.categoriaProdutoId)
    .map((categoria) => ({
      label: rotuloCategoria(categoria),
      value: categoria.id,
    })),
);

const galpaoOpcoes = computed(() =>
  galpoes.value
    .filter((galpao) => galpao.ativo || galpao.id === formulario.value.galpaoId)
    .map((galpao) => ({
      label: rotuloGalpao(galpao),
      value: galpao.id,
    })),
);

const unidadeMedidaOpcoes = computed(() =>
  unidadesMedida.value
    .filter(
      (unidade) => unidade.ativo || unidade.id === formulario.value.unidadeMedidaId,
    )
    .map((unidade) => ({
      label: rotuloUnidadeMedida(unidade),
      value: unidade.id,
    })),
);

const quantidadeEstoqueFormatada = computed(() => {
  if (props.quantidadeEstoque == null) {
    return '';
  }

  const unidade = unidadesMedida.value.find((u) => u.id === formulario.value.unidadeMedidaId);
  const quantidade = formatarDecimal(props.quantidadeEstoque, 4);
  return unidade ? `${quantidade} ${unidade.codigo}` : quantidade;
});

async function validar(): Promise<boolean> {
  return (await formRef.value?.validate()) ?? false;
}

onMounted(() => {
  void carregarCategorias({ ativo: true });
  void carregarGalpoes({ ativo: true });
  void carregarUnidadesMedida({ ativo: true });
});

defineExpose({ validar });
</script>

<style scoped>

.agro-formulario__fieldset {
  border: 0;
  margin: 0;
  min-width: 0;
  padding: 0;
}

.agro-formulario__fieldset:disabled {
  opacity: 1;
}

.produto-formulario {
  display: grid;
  gap: var(--spacing-4);
}

.produto-formulario__secao-titulo {
  color: var(--color-text-primary);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  margin: var(--spacing-2) 0 0;
}
</style>
