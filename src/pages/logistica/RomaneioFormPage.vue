<template>
  <q-page class="agro-page agro-page--form-wide">
    <app-page-header titulo="Novo romaneio de entrega" :subtitulo="subtitulo" />

    <section class="agro-section">
      <agro-card>
        <agro-form-skeleton v-if="carregandoPedido" :campos="6" />
        <q-form v-else greedy class="agro-formulario" @submit.prevent="salvar">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <q-select
                v-model="form.cargaId"
                outlined
                emit-value
                map-options
                label="Carga"
                class="field-required"
                :options="cargaOpcoes"
                :rules="[obrigatorio]"
                no-option-label="Nenhuma carga programada ou em rota"
              />
            </div>
            <div class="col-12 col-md-6">
              <q-input
                v-model="form.clienteNome"
                outlined
                label="Cliente"
                class="field-required"
                :readonly="!!pedidoVendaId"
                :hint="pedidoVendaId ? 'Vem do pedido de venda' : undefined"
                :rules="[obrigatorio]"
              />
            </div>
            <div class="col-12">
              <q-input v-model="form.endereco" outlined label="Endereço de entrega" class="field-required" :rules="[obrigatorio]" />
            </div>
            <div class="col-12 col-md-6">
              <q-input v-model="form.cidade" outlined label="Cidade" class="field-required" :rules="[obrigatorio]" />
            </div>
            <div class="col-6 col-md-2">
              <q-select
                v-model="form.uf"
                outlined
                emit-value
                map-options
                label="UF"
                class="field-required"
                :options="ufOpcoes"
                :rules="[obrigatorio]"
              />
            </div>
            <div class="col-6 col-md-4">
              <q-input v-model="form.dataPrevista" outlined type="date" label="Entrega prevista" class="field-required" :rules="[obrigatorio]" />
            </div>
            <div class="col-6 col-md-3">
              <q-input v-model="form.pesoKg" outlined type="number" min="0" step="0.01" label="Peso (kg)" />
            </div>
            <div class="col-6 col-md-3">
              <q-input v-model="form.volumes" outlined type="number" min="0" step="1" label="Volumes" />
            </div>
          </div>

          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Voltar" @click="router.back()" />
            <agro-btn color="primary" unelevated label="Criar romaneio" descricao="Criar romaneio de entrega" type="submit" :loading="salvando" />
          </div>
        </q-form>
      </agro-card>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import { useExpedicao } from 'composables/useExpedicao';
import { useLogistica } from 'composables/useLogistica';
import { StatusCargaLogistica } from 'constants/enums';
import { UFS_BRASIL } from 'constants/ufs';
import { obrigatorio } from 'utils/validators';
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { hojeIso } from 'utils/formatters';

const route = useRoute();
const router = useRouter();
const { cargas, salvando, carregarCargas, criarRomaneio } = useLogistica();
const { romaneio: romaneioExpedicao, obterRomaneio } = useExpedicao();

const pedidoVendaId = computed(() => (route.query.pedidoVendaId as string | undefined) ?? null);
const carregandoPedido = ref(false);
const form = reactive({
  cargaId: '',
  clienteNome: '',
  endereco: '',
  cidade: '',
  uf: '',
  dataPrevista: hojeIso(),
  pesoKg: '',
  volumes: '',
});

const subtitulo = computed(() =>
  romaneioExpedicao.value?.numero
    ? `Entrega do pedido de venda #${romaneioExpedicao.value.numero}`
    : 'Informe carga, destino e data prevista.',
);
const ufOpcoes = UFS_BRASIL.map((u) => ({ label: u.value, value: u.value }));
const cargaOpcoes = computed(() =>
  cargas.value
    .filter((c) => c.status === StatusCargaLogistica.Programado || c.status === StatusCargaLogistica.EmRota)
    .map((c) => ({ label: `${c.numero} — ${c.regiao} — ${c.motoristaNome}`, value: c.id })),
);

function numeroOuNulo(valor: string): number | null {
  return valor === '' ? null : Number(valor);
}

async function salvar(): Promise<void> {
  const criado = await criarRomaneio({
    cargaId: form.cargaId,
    clienteNome: form.clienteNome.trim(),
    endereco: form.endereco.trim(),
    cidade: form.cidade.trim(),
    uf: form.uf,
    dataPrevista: form.dataPrevista,
    pesoKg: numeroOuNulo(String(form.pesoKg)),
    volumes: numeroOuNulo(String(form.volumes)),
    pedidoVendaId: pedidoVendaId.value,
  });
  if (criado) await router.push({ name: 'logistica-romaneio-detalhe', params: { id: criado.id } });
}

async function preencherPeloPedido(id: string): Promise<void> {
  carregandoPedido.value = true;
  if (await obterRomaneio(id)) {
    const r = romaneioExpedicao.value!;
    form.clienteNome = r.clienteNome;
    form.endereco = r.endereco ?? '';
    form.cidade = r.cidade ?? '';
    form.uf = r.uf ?? '';
  }
  carregandoPedido.value = false;
}

onMounted(() => {
  void carregarCargas();
  if (pedidoVendaId.value) void preencherPeloPedido(pedidoVendaId.value);
});
</script>
