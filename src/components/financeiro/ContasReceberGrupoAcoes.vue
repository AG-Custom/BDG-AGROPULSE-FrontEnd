<template>
  <agro-acoes-menu
    :mostrar-editar="false"
    :mostrar-status="false"
    visualizar-label="Ver parcelas"
    :visualizar-to="rotaVendaReceber(grupo)"
  >
    <q-item
      v-if="podeLancar && grupo.podeCancelarParcelas"
      v-close-popup
      clickable
      dense
      class="agro-acoes-menu__item"
      :disable="cancelando"
      @click="emit('cancelar-parcelas')"
    >
      <q-item-section avatar>
        <span class="agro-acoes-menu__icon agro-acoes-menu__icon--danger"><q-icon name="cancel" size="16px" /></span>
      </q-item-section>
      <q-item-section>Cancelar parcelas em aberto</q-item-section>
      <q-item-section v-if="cancelando" side><q-spinner size="16px" color="primary" /></q-item-section>
    </q-item>
  </agro-acoes-menu>
</template>

<script setup lang="ts">
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import type { ContaReceberGrupoDto } from 'types/dtos/financeiro.dto';
import { rotaVendaReceber } from 'utils/contas-receber-venda';

defineProps<{ grupo: ContaReceberGrupoDto; podeLancar: boolean; cancelando?: boolean }>();

const emit = defineEmits<{ 'cancelar-parcelas': [] }>();
</script>
