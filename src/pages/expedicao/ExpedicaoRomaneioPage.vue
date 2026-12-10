<template>
  <q-page class="agro-page">
    <app-page-header :titulo="titulo" subtitulo="Romaneio cego: produtos, lotes e quantidades, sem valores.">
      <div class="acoes">
        <agro-btn
          flat
          icon="print"
          label="Imprimir"
          descricao="Baixar o romaneio em PDF para a separação"
          :loading="salvando"
          @click="baixarPdf(pedidoId, romaneio?.numero)"
        />
        <template v-if="romaneio?.statusExpedicao === 'Separado'">
          <agro-btn flat label="Reabrir" descricao="Voltar a separação para pendente" :loading="salvando" @click="reabrir(pedidoId)" />
          <agro-btn
            v-if="perfilCarregado && !isRevenda"
            flat
            icon="local_shipping"
            label="Romaneio de entrega"
            descricao="Montar o romaneio de entrega na logística"
            :to="{ name: 'logistica-romaneio-novo', query: { pedidoVendaId: pedidoId } }"
          />
          <agro-btn color="primary" unelevated label="Expedir" descricao="Registrar a saída do pátio" :loading="salvando" @click="expedir(pedidoId)" />
        </template>
        <agro-btn
          v-if="romaneio?.statusExpedicao === 'Pendente'"
          color="primary"
          unelevated
          label="Confirmar separação"
          descricao="Conferir as quantidades separadas"
          :loading="salvando"
          @click="confirmarSeparacao"
        />
      </div>
    </app-page-header>

    <section class="agro-section detalhe">
      <agro-form-skeleton v-if="carregando && !romaneio" :campos="4" />

      <template v-else-if="romaneio">
        <agro-card>
          <div class="row q-col-gutter-md">
            <div class="col-md-4">
              <div class="text-caption">Cliente</div>
              <div>{{ romaneio.clienteNome }}</div>
            </div>
            <div class="col-md-5">
              <div class="text-caption">Entrega</div>
              <div>{{ destino }}</div>
            </div>
            <div class="col-md-3">
              <div class="text-caption">Expedição</div>
              <agro-badge :label="rotuloStatusExpedicao(romaneio.statusExpedicao)" :variant="varianteStatusExpedicao(romaneio.statusExpedicao)" />
            </div>
            <div v-if="romaneio.observacao" class="col-12">
              <div class="text-caption">Observação da separação</div>
              <div>{{ romaneio.observacao }}</div>
            </div>
          </div>
        </agro-card>

        <agro-card>
          <expedicao-conferencia-itens v-model:conferidos="conferidos" :itens="romaneio.itens" :conferindo="conferindo" />
          <q-input
            v-if="conferindo"
            v-model="observacao"
            outlined
            class="q-mt-md"
            label="Observação da separação"
            maxlength="500"
            counter
          />
        </agro-card>
      </template>

      <div class="agro-form-actions">
        <agro-btn flat label="Voltar" descricao="Voltar à expedição" :to="{ name: 'expedicao' }" />
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import ExpedicaoConferenciaItens from 'components/expedicao/ExpedicaoConferenciaItens.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import { useExpedicao } from 'composables/useExpedicao';
import { usePerfilSafras } from 'composables/usePerfilSafras';
import { rotuloStatusExpedicao, varianteStatusExpedicao } from 'utils/compras.helpers';
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const { romaneio, carregando, salvando, obterRomaneio, separar, expedir, reabrir, baixarPdf } = useExpedicao();
const { isRevenda, perfilCarregado, carregarPerfil } = usePerfilSafras();

const pedidoId = computed(() => route.params.pedidoId as string);
const conferidos = ref<Record<string, string>>({});
const observacao = ref('');

const conferindo = computed(() => romaneio.value?.statusExpedicao === 'Pendente');
const titulo = computed(() => (romaneio.value?.numero ? `Romaneio do pedido #${romaneio.value.numero}` : 'Romaneio'));
const destino = computed(() => {
  const r = romaneio.value;
  if (!r) return '';
  const cidade = [r.cidade, r.uf].filter(Boolean).join(' / ');
  return [r.endereco, cidade].filter(Boolean).join(' — ') || 'Cliente sem endereço cadastrado';
});

async function confirmarSeparacao(): Promise<void> {
  const ok = await separar(pedidoId.value, {
    itens: (romaneio.value?.itens ?? []).map((i) => ({
      produtoId: i.produtoId,
      quantidade: Number(conferidos.value[i.produtoId] || 0),
    })),
    observacao: observacao.value.trim() || null,
  });
  if (ok) {
    conferidos.value = {};
    observacao.value = '';
  }
}

onMounted(async () => {
  void carregarPerfil();
  const ok = await obterRomaneio(pedidoId.value);
  if (!ok) await router.replace({ name: 'expedicao' });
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
