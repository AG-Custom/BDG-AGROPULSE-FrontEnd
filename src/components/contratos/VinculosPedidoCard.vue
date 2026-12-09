<template>
  <agro-card class="q-mb-md">
    <div class="cabecalho">
      <div class="text-subtitle2">Pedidos vinculados</div>
      <agro-btn
        v-if="editavel"
        flat
        color="primary"
        icon="link"
        label="Vincular pedido"
        descricao="Vincular pedido de venda ao contrato"
        @click="abrir"
      />
    </div>
    <empty-state v-if="vinculos.length === 0" titulo="Nenhum pedido vinculado." />
    <q-list v-else separator>
      <q-item v-for="vinculo in vinculos" :key="vinculo.id">
        <q-item-section>
          <q-item-label>{{ rotuloPedido(vinculo.pedidoVendaId) }}</q-item-label>
          <q-item-label caption>{{ rotuloPapel(vinculo.papel) }}</q-item-label>
        </q-item-section>
        <q-item-section v-if="editavel" side>
          <agro-icon-btn
            icon="link_off"
            descricao="Remover vínculo"
            @click="$emit('remover', vinculo.id)"
          />
        </q-item-section>
      </q-item>
    </q-list>

    <q-dialog v-model="dialogAberto" persistent>
      <q-card class="dialog">
        <q-card-section>
          <h4 class="titulo">Vincular pedido</h4>
        </q-card-section>
        <q-card-section>
          <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
            <q-select
              v-model="form.pedidoVendaId"
              outlined
              emit-value
              map-options
              label="Pedido de venda"
              class="field-required"
              :options="opcoesPedido"
              :rules="[obrigatorio]"
            />
            <q-select
              v-model="form.papel"
              outlined
              emit-value
              map-options
              label="Papel no contrato"
              :options="opcoesPapel"
            />
            <div class="agro-form-actions">
              <agro-btn flat label="Cancelar" descricao="Fechar" @click="dialogAberto = false" />
              <agro-btn
                color="primary"
                unelevated
                label="Vincular"
                descricao="Confirmar vínculo"
                type="submit"
                :loading="loading"
              />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </agro-card>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import AgroIconBtn from 'components/ui/AgroIconBtn.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import type {
  PapelVinculoPedidoValor,
  VincularPedidoPayload,
  VinculoPedidoContratoDto,
} from 'types/dtos/contrato.dto';
import { obrigatorio } from 'utils/validators';
import { computed, reactive, ref } from 'vue';

const props = defineProps<{
  vinculos: VinculoPedidoContratoDto[];
  pedidos: { id: string; numero: number }[];
  editavel: boolean;
  loading?: boolean;
}>();

const emit = defineEmits<{
  vincular: [payload: VincularPedidoPayload];
  remover: [vinculoId: string];
}>();

const opcoesPapel = [
  { label: 'Pedido de insumos', value: 'Insumos' },
  { label: 'Pedido de grãos', value: 'Graos' },
];

const dialogAberto = ref(false);
const form = reactive<{ pedidoVendaId: string; papel: PapelVinculoPedidoValor }>({
  pedidoVendaId: '',
  papel: 'Insumos',
});

const opcoesPedido = computed(() =>
  props.pedidos.map((p) => ({ label: `Pedido #${p.numero}`, value: p.id })),
);

function rotuloPedido(pedidoId: string): string {
  const pedido = props.pedidos.find((p) => p.id === pedidoId);
  return pedido ? `Pedido #${pedido.numero}` : pedidoId;
}

function rotuloPapel(papel: PapelVinculoPedidoValor): string {
  return opcoesPapel.find((o) => o.value === papel)?.label ?? papel;
}

function abrir(): void {
  form.pedidoVendaId = '';
  form.papel = 'Insumos';
  dialogAberto.value = true;
}

function confirmar(): void {
  emit('vincular', { pedidoVendaId: form.pedidoVendaId, papel: form.papel });
  dialogAberto.value = false;
}
</script>

<style scoped>
.cabecalho {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-2);
}

.dialog {
  max-width: 520px;
  width: 100%;
}

.titulo {
  margin: 0;
}
</style>
