<template>
  <q-page class="agro-page">
    <app-page-header :titulo="pedido?.numero ? `Pedido de compra nº ${pedido.numero}` : 'Pedido de compra'" :subtitulo="subtitulo">
      <div class="acoes">
        <agro-btn
          v-if="pedido"
          flat
          icon="picture_as_pdf"
          label="PDF"
          descricao="Baixar o pedido de compra em PDF"
          :loading="salvando"
          @click="baixarPdfPedido(pedido)"
        />
        <agro-btn
          v-if="pedido?.status === 'Rascunho'"
          flat
          icon="edit"
          label="Editar"
          descricao="Editar o rascunho do pedido"
          :to="{ name: 'pedido-compra-editar', params: { id } }"
        />
        <agro-btn
          v-if="pedido?.status === 'Rascunho'"
          color="primary"
          unelevated
          label="Enviar"
          descricao="Enviar pedido ao fornecedor"
          :loading="salvando"
          @click="enviar"
        />
        <agro-btn
          v-if="pedido?.status === 'Enviado' || pedido?.status === 'RecebidoParcial'"
          color="primary"
          unelevated
          label="Receber"
          descricao="Abrir recebimento do pedido"
          :loading="salvando"
          @click="receber"
        />
        <agro-btn
          v-if="pedido?.status === 'Rascunho' || pedido?.status === 'Enviado' || pedido?.status === 'AguardandoAprovacao'"
          color="negative"
          unelevated
          label="Cancelar"
          descricao="Cancelar pedido"
          :loading="salvando"
          @click="cancelar"
        />
      </div>
    </app-page-header>

    <section class="agro-section detalhe">
      <agro-form-skeleton v-if="carregando && !pedido" :campos="5" />
      <template v-else-if="pedido">
        <agro-card>
          <div class="row q-col-gutter-md">
            <div class="col-md-3">
              <div class="text-caption">Status</div>
              <agro-badge :label="rotuloStatus(pedido.status)" :variant="varianteStatus(pedido.status)" />
            </div>
            <div class="col-md-3">
              <div class="text-caption">Fornecedor</div>
              <div>{{ pedido.fornecedorNome ?? '—' }}</div>
            </div>
            <div class="col-md-3">
              <div class="text-caption">Total (com frete)</div>
              <div class="text-metric">{{ formatarMoeda(pedido.valorTotal + pedido.valorFrete) }}</div>
            </div>
            <div class="col-md-3">
              <div class="text-caption">Criado em</div>
              <div>{{ formatarDataHora(pedido.createdAt) }}</div>
            </div>
            <div class="col-md-3">
              <div class="text-caption">Previsão de entrega</div>
              <div>{{ pedido.previsaoEntrega ? formatarData(pedido.previsaoEntrega) : '—' }}</div>
            </div>
            <div class="col-md-3">
              <div class="text-caption">Condição de pagamento</div>
              <div>{{ pedido.condicaoPagamento ?? '—' }}</div>
            </div>
            <div class="col-md-3">
              <div class="text-caption">Frete</div>
              <div>{{ rotuloTipoFrete(pedido.tipoFrete) }}</div>
            </div>
            <div class="col-md-3">
              <div class="text-caption">Valor do frete</div>
              <div class="text-metric">{{ formatarMoeda(pedido.valorFrete) }}</div>
            </div>
            <div v-if="pedido.observacao" class="col-12">
              <div class="text-caption">Observação</div>
              <div>{{ pedido.observacao }}</div>
            </div>
          </div>
        </agro-card>
        <agro-card>
          <q-table
            flat
            bordered
            row-key="id"
            hide-pagination
            :rows="pedido.itens"
            :columns="colunas"
            :pagination="{ rowsPerPage: 0 }"
          >
            <template #body-cell-produtoId="props">
              <q-td :props="props">{{ rotuloProduto(props.row.produtoId) }}</q-td>
            </template>
            <template #body-cell-quantidade="props">
              <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.quantidade) }}</q-td>
            </template>
            <template #body-cell-precoUnitario="props">
              <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.precoUnitario) }}</q-td>
            </template>
            <template #body-cell-subtotal="props">
              <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.subtotal) }}</q-td>
            </template>
          </q-table>
        </agro-card>
      </template>
      <div class="agro-form-actions">
        <agro-btn flat label="Voltar" descricao="Voltar" :to="{ name: 'pedidos-compra' }" />
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import { varianteStatus } from 'utils/status-badge';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import { useCompras } from 'composables/useCompras';
import { useProdutos } from 'composables/useProdutos';
import type { QTableColumn } from 'quasar';
import type { PedidoCompraItemDto } from 'types/dtos/compras.dto';
import { rotuloPedidoCompraStatus as rotuloStatus, rotuloTipoFrete } from 'utils/compras.helpers';
import { formatarData, formatarDataHora, formatarDecimal, formatarMoeda } from 'utils/formatters';
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const {
  pedido,
  carregando,
  salvando,
  obterPedido,
  enviarPedido,
  cancelarPedido,
  baixarPdfPedido,
} = useCompras();
const { produtos, carregar: carregarProdutos } = useProdutos();

const id = computed(() => route.params.id as string);
const subtitulo = computed(() =>
  pedido.value ? `Status: ${rotuloStatus(pedido.value.status)}` : 'Carregando...',
);

const mapaProdutos = computed(() => {
  const m = new Map<string, string>();
  for (const p of produtos.value) m.set(p.id, `${p.descricao}`);
  return m;
});

const colunas: QTableColumn<PedidoCompraItemDto>[] = [
  { name: 'produtoId', label: 'Produto', field: 'produtoId', align: 'left' },
  { name: 'quantidade', label: 'Qtd', field: 'quantidade', align: 'right' },
  { name: 'precoUnitario', label: 'Preço', field: 'precoUnitario', align: 'right' },
  { name: 'subtotal', label: 'Subtotal', field: 'subtotal', align: 'right' },
];

function rotuloProduto(pid: string): string {
  return mapaProdutos.value.get(pid) ?? pid;
}

async function enviar(): Promise<void> {
  await enviarPedido(id.value);
}

async function receber(): Promise<void> {
  await router.push({
    name: 'recebimento-compra-novo',
    query: { pedidoCompraId: id.value },
  });
}

async function cancelar(): Promise<void> {
  await cancelarPedido(id.value);
}

onMounted(async () => {
  void carregarProdutos();
  const ok = await obterPedido(id.value);
  if (!ok) await router.replace({ name: 'pedidos-compra' });
});
</script>

<style scoped>
.detalhe {
  display: grid;
  gap: var(--spacing-6);
}
.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}
</style>
