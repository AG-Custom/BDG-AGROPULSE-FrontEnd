<template>
  <q-table
    v-if="relatorio.visao === 'Pedido'"
    flat
    bordered
    row-key="pedidoId"
    :rows="relatorio.pedidos"
    :columns="colunasPedido"
    :rows-per-page-options="[10, 25, 50, 0]"
  />
  <q-table
    v-else-if="relatorio.visao === 'Cliente'"
    flat
    bordered
    row-key="clienteId"
    :rows="relatorio.clientes"
    :columns="colunasCliente"
    :rows-per-page-options="[10, 25, 50, 0]"
  />
  <q-table
    v-else
    flat
    bordered
    row-key="produtoId"
    :rows="relatorio.produtos"
    :columns="colunasProduto"
    :rows-per-page-options="[10, 25, 50, 0]"
  />
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type {
  CarteiraClienteLinhaDto,
  CarteiraPedidoLinhaDto,
  CarteiraPedidosDto,
  CarteiraProdutoLinhaDto,
} from 'types/dtos/relatorios/vendas.dto';
import { formatarData, formatarDecimal, formatarMoeda } from 'utils/formatters';

defineProps<{ relatorio: CarteiraPedidosDto }>();

const moeda = (v: number): string => formatarMoeda(v);

const colunasPedido: QTableColumn<CarteiraPedidoLinhaDto>[] = [
  { name: 'numero', label: 'Pedido', field: 'numero', align: 'left' },
  { name: 'cliente', label: 'Cliente', field: 'clienteNome', align: 'left' },
  { name: 'vendedor', label: 'Vendedor', field: 'vendedorNome', align: 'left' },
  { name: 'aprovadoEm', label: 'Aprovação', field: 'aprovadoEm', align: 'left', format: (v: string | null) => formatarData(v) },
  { name: 'faturadoEm', label: 'Faturamento', field: 'faturadoEm', align: 'left', format: (v: string | null) => formatarData(v) },
  { name: 'dias', label: 'Dias em carteira', field: 'diasEmCarteira', align: 'right' },
  { name: 'faixa', label: 'Faixa', field: 'faixaIdade', align: 'left' },
  { name: 'expedicao', label: 'Expedição', field: 'statusExpedicao', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right', format: moeda },
];

const colunasCliente: QTableColumn<CarteiraClienteLinhaDto>[] = [
  { name: 'cliente', label: 'Cliente', field: 'clienteNome', align: 'left' },
  { name: 'pedidos', label: 'Pedidos', field: 'quantidadePedidos', align: 'right' },
  { name: 'valor', label: 'Valor a entregar', field: 'valor', align: 'right', format: moeda },
  { name: 'idade', label: 'Maior idade (dias)', field: 'maiorIdadeDias', align: 'right' },
];

const colunasProduto: QTableColumn<CarteiraProdutoLinhaDto>[] = [
  { name: 'codigo', label: 'Código', field: 'produtoCodigo', align: 'left' },
  { name: 'produto', label: 'Produto', field: 'produtoDescricao', align: 'left' },
  { name: 'pedidos', label: 'Pedidos', field: 'quantidadePedidos', align: 'right' },
  { name: 'quantidade', label: 'Quantidade a entregar', field: 'quantidade', align: 'right', format: (v: number) => formatarDecimal(v, 4) },
  { name: 'valor', label: 'Valor a entregar', field: 'valor', align: 'right', format: moeda },
];
</script>
