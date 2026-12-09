<template>
  <q-page class="agro-page agro-page--form-wide">
    <app-page-header :titulo="titulo" subtitulo="Informe fornecedor, condições comerciais e itens." />

    <section class="agro-section">
      <agro-card>
        <q-form greedy class="agro-formulario" @submit.prevent="salvar">
          <div class="row q-col-gutter-md q-mb-md">
            <div class="col-12 col-md-6">
              <agro-select-cadastro
                v-model="fornecedorId"
                entidade="fornecedor"
                label="Fornecedor"
                class="field-required"
                :options="fornecedorOpcoes"
                :rules="[obrigatorio]"
                @atualizar="carregarFornecedores()"
              />
            </div>
            <div class="col-12 col-md-6">
              <q-input v-model="observacao" outlined label="Observação" />
            </div>
          </div>

          <pedido-compra-dados-comerciais v-model="dadosComerciais" :responsavel-opcoes="responsavelOpcoes" />

          <div class="header">
            <h3 class="titulo">Itens</h3>
            <agro-btn flat icon="add" label="Item" descricao="Adicionar item" @click="adicionar" />
          </div>

          <div v-for="(item, index) in itens" :key="item.chave" class="row q-col-gutter-md q-mb-sm">
            <div class="col-12 col-md-5">
              <agro-select-cadastro
                v-model="item.produtoId"
                entidade="produto"
                dense
                label="Produto"
                :options="produtoOpcoes"
                :rules="[obrigatorio]"
                @atualizar="carregarProdutos()"
              />
            </div>
            <div class="col-4 col-md-2">
              <q-input v-model="item.quantidade" outlined dense label="Qtd" type="number" :rules="[obrigatorio]" />
            </div>
            <div class="col-6 col-md-3">
              <AgroMoneyInput v-model="item.precoUnitario" dense label="Preço" :rules="[obrigatorio]" />
            </div>
            <div class="col-2 col-md-2">
              <agro-btn
                flat
                round
                dense
                icon="delete"
                color="negative"
                descricao="Remover"
                :disable="itens.length <= 1"
                @click="itens.splice(index, 1)"
              />
            </div>
          </div>

          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Voltar" :to="{ name: 'pedidos-compra' }" />
            <agro-btn
              color="primary"
              unelevated
              :label="editando ? 'Salvar' : 'Criar'"
              :descricao="editando ? 'Salvar alterações do rascunho' : 'Criar pedido'"
              type="submit"
              :loading="salvando"
            />
          </div>
        </q-form>
      </agro-card>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import PedidoCompraDadosComerciais, {
  type DadosComerciaisForm,
} from 'components/compras/PedidoCompraDadosComerciais.vue';
import { useAuth } from 'composables/useAuth';
import { useCompras } from 'composables/useCompras';
import { useFornecedores } from 'composables/useFornecedores';
import { useProdutos } from 'composables/useProdutos';
import { useUsuarios } from 'composables/useUsuarios';
import type { CriarPedidoCompraPayload } from 'types/dtos/compras.dto';
import { formatarMoedaParaInput, parseMascaraMoeda } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

interface ItemForm {
  chave: string;
  produtoId: string;
  quantidade: string;
  precoUnitario: string;
}

const route = useRoute();
const router = useRouter();
const { pedido, salvando, criarPedido, atualizarPedido, obterPedido } = useCompras();
const { usuarios, carregar: carregarUsuarios } = useUsuarios();
const { usuario } = useAuth();
const { fornecedores, carregar: carregarFornecedores } = useFornecedores();
const { produtos, carregar: carregarProdutos } = useProdutos();

const fornecedorId = ref('');
const observacao = ref('');
const itens = ref<ItemForm[]>([
  { chave: crypto.randomUUID(), produtoId: '', quantidade: '1', precoUnitario: '' },
]);
const dadosComerciais = ref<DadosComerciaisForm>({
  previsaoEntrega: '',
  condicaoPagamento: '',
  tipoFrete: null,
  valorFrete: '',
  responsavelUsuarioId: usuario.value?.id ?? null,
});

const pedidoId = computed(() => (route.params.id as string | undefined) ?? null);
const editando = computed(() => pedidoId.value !== null);
const titulo = computed(() =>
  editando.value ? `Editar pedido de compra${pedido.value?.numero ? ` nº ${pedido.value.numero}` : ''}` : 'Novo pedido de compra',
);
const responsavelOpcoes = computed(() =>
  usuarios.value.map((u) => ({ label: `${u.nome} ${u.sobrenome}`.trim(), value: u.id })),
);

const fornecedorOpcoes = computed(() =>
  fornecedores.value.map((f) => ({ label: f.razaoSocial, value: f.id })),
);
const produtoOpcoes = computed(() =>
  produtos.value.map((p) => ({ label: `${p.descricao}`, value: p.id })),
);

function adicionar(): void {
  itens.value.push({
    chave: crypto.randomUUID(),
    produtoId: '',
    quantidade: '1',
    precoUnitario: '',
  });
}

function montarPayload(): CriarPedidoCompraPayload {
  const dados = dadosComerciais.value;
  return {
    fornecedorId: fornecedorId.value,
    cotacaoCompraId: pedido.value?.cotacaoCompraId ?? null,
    observacao: observacao.value.trim() || null,
    previsaoEntrega: dados.previsaoEntrega || null,
    condicaoPagamento: dados.condicaoPagamento.trim() || null,
    tipoFrete: dados.tipoFrete,
    valorFrete: parseMascaraMoeda(dados.valorFrete) ?? 0,
    responsavelUsuarioId: dados.responsavelUsuarioId,
    itens: itens.value.map((i) => ({
      produtoId: i.produtoId,
      quantidade: Number(i.quantidade),
      precoUnitario: parseMascaraMoeda(i.precoUnitario) ?? 0,
    })),
  };
}

async function salvar(): Promise<void> {
  const salvo = pedidoId.value
    ? await atualizarPedido(pedidoId.value, montarPayload())
    : await criarPedido(montarPayload());
  if (salvo) await router.push({ name: 'pedido-compra-detalhe', params: { id: salvo.id } });
}

async function carregarParaEdicao(id: string): Promise<void> {
  if (!(await obterPedido(id)) || !pedido.value) {
    await router.replace({ name: 'pedidos-compra' });
    return;
  }
  const atual = pedido.value;
  fornecedorId.value = atual.fornecedorId;
  observacao.value = atual.observacao ?? '';
  dadosComerciais.value = {
    previsaoEntrega: atual.previsaoEntrega ?? '',
    condicaoPagamento: atual.condicaoPagamento ?? '',
    tipoFrete: atual.tipoFrete,
    valorFrete: atual.valorFrete ? formatarMoedaParaInput(atual.valorFrete) : '',
    responsavelUsuarioId: atual.responsavelUsuarioId,
  };
  itens.value = atual.itens.map((i) => ({
    chave: crypto.randomUUID(),
    produtoId: i.produtoId,
    quantidade: String(i.quantidade),
    precoUnitario: formatarMoedaParaInput(i.precoUnitario),
  }));
}

onMounted(() => {
  void carregarFornecedores();
  void carregarProdutos();
  void carregarUsuarios();
  if (pedidoId.value) void carregarParaEdicao(pedidoId.value);
});
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-3);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
</style>
