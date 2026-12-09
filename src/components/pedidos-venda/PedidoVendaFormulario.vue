<template>
  <q-form
    ref="formRef"
    class="pedido-venda-formulario agro-formulario"
    greedy
    :class="{ 'agro-formulario--bloqueado': somenteLeitura }"
  >
    <fieldset class="agro-formulario__fieldset">
      <h3 class="pedido-venda-formulario__secao-titulo">Cabeçalho</h3>
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-6">
          <agro-select-cadastro
            v-model="formulario.clienteId"
            entidade="cliente"
            label="Cliente"
            class="field-required"
            aria-required="true"
            :options="clienteOpcoes"
            :loading="carregandoClientes"
            :rules="[obrigatorio]"
            :readonly="somenteLeitura"
            :desabilitar-cadastro="somenteLeitura"
            @atualizar="carregarClientes({ ativo: true })"
            @update:model-value="onClienteChange"
          />
        </div>
        <div class="col-12 col-md-6">
          <agro-select-cadastro
            v-model="formulario.vendedorUsuarioId"
            entidade="usuario"
            label="Vendedor"
            hint="Opcional — se vazio, usa o usuário autenticado"
            clearable
            :options="vendedorOpcoes"
            :loading="carregandoUsuarios"
            :readonly="somenteLeitura"
            :desabilitar-cadastro="somenteLeitura"
            @atualizar="carregarUsuarios()"
          />
        </div>
        <div class="col-12 col-md-6">
          <agro-select-cadastro
            v-model="formulario.tabelaPrecoId"
            entidade="tabelaPreco"
            label="Tabela de preço"
            hint="Tabelas exclusivas do cliente só aparecem após selecionar o cliente"
            clearable
            :options="tabelaOpcoes"
            :loading="carregandoTabelas"
            :readonly="somenteLeitura"
            :desabilitar-cadastro="somenteLeitura"
            @atualizar="carregarTabelasPermitidas({ clienteId: formulario.clienteId || null })"
          />
        </div>
        <div v-if="podeVerContratos" class="col-12 col-md-6">
          <q-select
            v-model="formulario.contratoId"
            outlined
            label="Contrato (trava de preço)"
            hint="Opcional — CPR/Barter/Termo trava o preço do produto do contrato"
            emit-value
            map-options
            clearable
            :options="contratoOpcoes"
            :loading="carregandoContratos"
            :readonly="somenteLeitura"
            :disable="!formulario.clienteId"
          />
        </div>
        <div class="col-12 col-md-6">
          <agro-select-cadastro
            v-model="formulario.condicaoPagamentoId"
            entidade="condicaoPagamento"
            label="Condição de pagamento"
            class="field-required"
            aria-required="true"
            :options="condicaoOpcoes"
            :loading="carregandoCondicoes"
            :rules="[obrigatorio]"
            :readonly="somenteLeitura"
            :desabilitar-cadastro="somenteLeitura"
            @atualizar="carregarCondicoes()"
          />
        </div>
        <div class="col-12 col-md-6">
          <q-select
            v-model="formulario.formaPagamento"
            outlined
            label="Forma de pagamento"
            class="field-required"
            emit-value
            map-options
            aria-required="true"
            :options="FormaPagamentoOpcoes"
            :rules="[obrigatorio]"
            :readonly="somenteLeitura"
          />
        </div>
        <div class="col-12">
          <q-input
            v-model="formulario.observacao"
            outlined
            label="Observação"
            type="textarea"
            maxlength="1000"
            counter
            autogrow
            :readonly="somenteLeitura"
          />
        </div>
      </div>
    </fieldset>
  </q-form>
</template>

<script setup lang="ts">
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useAuth } from 'composables/useAuth';
import { useClientes } from 'composables/useClientes';
import { useCondicoesPagamento } from 'composables/useCondicoesPagamento';
import {
  listarContratosAbertosPorCliente,
  type ContratoComTipo,
} from 'composables/useContratos';
import { usePrecificacao } from 'composables/usePrecificacao';
import { useUsuarios } from 'composables/useUsuarios';
import {
  FormaPagamentoOpcoes,
  isPerfilCarteiraVendedor,
  UsuarioStatus,
} from 'constants/enums';
import { Permissoes } from 'constants/permissoes';
import type { QForm } from 'quasar';
import type { PedidoVendaFormModel } from 'types/dtos/pedido-venda.dto';
import { formatarData, formatarDecimal, formatarMoeda } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { computed, onMounted, ref, watch } from 'vue';

defineProps<{
  somenteLeitura?: boolean;
}>();

const formulario = defineModel<PedidoVendaFormModel>('formulario', { required: true });

const formRef = ref<QForm | null>(null);
const contratosCliente = ref<ContratoComTipo[]>([]);
const carregandoContratos = ref(false);
const { possuiPermissao } = useAuth();
const podeVerContratos = computed(() =>
  possuiPermissao(Permissoes.Contratos.Visualizar),
);

const {
  clientes,
  carregando: carregandoClientes,
  carregar: carregarClientes,
} = useClientes();

const {
  usuarios,
  carregando: carregandoUsuarios,
  carregar: carregarUsuarios,
  nomeCompleto,
} = useUsuarios();

const {
  condicaoOpcoes,
  carregando: carregandoCondicoes,
  carregar: carregarCondicoes,
} = useCondicoesPagamento();

const {
  tabelaOpcoes,
  tabelaPadraoId,
  carregandoTabelas,
  carregarTabelasPermitidas,
} = usePrecificacao();

const clienteOpcoes = computed(() =>
  clientes.value
    .filter((cliente) => cliente.ativo || cliente.id === formulario.value.clienteId)
    .map((cliente) => ({
      label: cliente.nomeRazao,
      value: cliente.id,
    })),
);

const vendedorOpcoes = computed(() =>
  usuarios.value
    .filter(
      (usuario) =>
        usuario.status === UsuarioStatus.Ativo &&
        (isPerfilCarteiraVendedor(usuario.perfil) ||
          usuario.id === formulario.value.vendedorUsuarioId),
    )
    .map((usuario) => ({
      label: nomeCompleto(usuario),
      value: usuario.id,
    })),
);

const contratoOpcoes = computed(() =>
  contratosCliente.value.map((contrato) => ({
    label: `${contrato.tipoRotulo} — ${formatarDecimal(contrato.quantidade)} un — ${formatarMoeda(contrato.preco)} — início ${formatarData(contrato.dataInicio)}`,
    value: contrato.id,
  })),
);

async function carregarContratosCliente(clienteId: string): Promise<void> {
  if (!clienteId || !podeVerContratos.value) {
    contratosCliente.value = [];
    return;
  }

  carregandoContratos.value = true;

  try {
    contratosCliente.value = await listarContratosAbertosPorCliente(clienteId);
  } catch {
    contratosCliente.value = [];
  } finally {
    carregandoContratos.value = false;
  }
}

async function onClienteChange(clienteId: unknown): Promise<void> {
  const id = typeof clienteId === 'string' ? clienteId : '';
  formulario.value.contratoId = '';
  await Promise.all([
    carregarTabelasPermitidas({ clienteId: id || null }),
    carregarContratosCliente(id),
  ]);

  const tabelaAtual = formulario.value.tabelaPrecoId;
  if (tabelaAtual && !tabelaOpcoes.value.some((opcao) => opcao.value === tabelaAtual)) {
    formulario.value.tabelaPrecoId = '';
  }

  if (!formulario.value.tabelaPrecoId && tabelaPadraoId.value) {
    formulario.value.tabelaPrecoId = tabelaPadraoId.value;
  }
}

async function validar(): Promise<boolean> {
  return (await formRef.value?.validate()) ?? false;
}

watch(
  () => formulario.value.clienteId,
  (clienteId) => {
    if (clienteId) {
      void carregarTabelasPermitidas({ clienteId }).then(() => {
        const tabelaAtual = formulario.value.tabelaPrecoId;
        if (tabelaAtual && !tabelaOpcoes.value.some((opcao) => opcao.value === tabelaAtual)) {
          formulario.value.tabelaPrecoId = '';
        }
      });
      void carregarContratosCliente(clienteId);
    } else {
      contratosCliente.value = [];
      void carregarTabelasPermitidas({ clienteId: null }).then(() => {
        const tabelaAtual = formulario.value.tabelaPrecoId;
        if (tabelaAtual && !tabelaOpcoes.value.some((opcao) => opcao.value === tabelaAtual)) {
          formulario.value.tabelaPrecoId = '';
        }
      });
    }
  },
);

onMounted(() => {
  void carregarClientes({ ativo: true });
  void carregarUsuarios();
  void carregarCondicoes();
  void carregarTabelasPermitidas({
    clienteId: formulario.value.clienteId || null,
  });
  if (formulario.value.clienteId) {
    void carregarContratosCliente(formulario.value.clienteId);
  }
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

.pedido-venda-formulario__secao-titulo {
  color: var(--color-text-primary);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  margin: 0 0 var(--spacing-4);
}
</style>
