<template>
  <agro-card>
    <div class="pix-card">
      <div class="pix-card__info">
        <div class="text-caption">Pix {{ formatarMoeda(valorPix) }}</div>
        <agro-badge
          :label="cobranca ? rotuloStatusPix(cobranca.status) : 'Não gerado'"
          :variant="cobranca ? varianteStatusPix(cobranca.status) : 'default'"
        />
      </div>
      <agro-btn
        v-if="cobranca?.status === StatusCobrancaPix.Ativa || cobranca?.status === StatusCobrancaPix.Paga"
        flat
        icon="qr_code_2"
        label="Ver Pix"
        descricao="Mostrar o QR Code do Pix"
        @click="emit('abrir')"
      />
      <agro-btn
        v-else-if="podeGerar"
        color="primary"
        unelevated
        icon="pix"
        :label="cobranca ? 'Gerar novo Pix' : 'Gerar Pix'"
        descricao="Gerar QR Code Pix da venda"
        :loading="gerando"
        @click="emit('gerar')"
      />
    </div>
  </agro-card>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import { StatusCobrancaPix } from 'constants/enums';
import type { CobrancaPixDto } from 'types/dtos/financeiro-gestao.dto';
import { rotuloStatusPix, varianteStatusPix } from 'utils/cobranca-pix';
import { formatarMoeda } from 'utils/formatters';

defineProps<{
  cobranca: CobrancaPixDto | null;
  valorPix: number;
  podeGerar: boolean;
  gerando: boolean;
}>();
const emit = defineEmits<{ gerar: []; abrir: [] }>();
</script>

<style scoped>
.pix-card {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
}
.pix-card__info {
  display: grid;
  gap: var(--spacing-1);
}
</style>
