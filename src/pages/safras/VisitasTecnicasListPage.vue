<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Visitas técnicas"
      subtitulo="Visitas do vendedor ao produtor: agende, faça e marque como realizada."
    >
      <agro-btn
        color="primary"
        unelevated
        icon="add"
        label="Nova visita"
        descricao="Registrar visita"
        @click="abrirDialog()"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-card>
        <div class="filtros row q-col-gutter-md q-mb-md">
          <div v-if="!carteiraRestrita" class="col-12 col-md-4">
            <q-select
              v-model="filtroVendedorId"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Vendedor"
              :options="vendedorOpcoes"
              :loading="carregandoVendedores"
              @update:model-value="carregar()"
            />
          </div>
          <div class="col-12 col-md-4 filtros__toggle">
            <q-toggle v-model="somenteAtrasadas" label="Só atrasadas" />
          </div>
        </div>
        <div v-if="totalAtrasadas > 0" class="aviso-atraso q-mb-md">
          <q-icon name="warning" />
          <span>
            {{ totalAtrasadas }} visita(s) atrasada(s): faça a visita e marque como realizada, ou reagende a data.
          </span>
        </div>
        <agro-table-skeleton v-if="carregando && visitas.length === 0" :colunas="6" />
        <empty-state
          v-else-if="!carregando && visitas.length === 0"
          titulo="Nenhuma visita"
          descricao="Registre a primeira visita técnica."
          icon="support_agent"
        />
        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="visitasFiltradas"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-dataVisita="props">
            <q-td :props="props">{{ formatarData(props.row.dataVisita) }}</q-td>
          </template>
          <template #body-cell-tipo="props">
            <q-td :props="props">{{ rotuloTipo(props.row.tipo) }}</q-td>
          </template>
          <template #body-cell-status="props">
            <q-td :props="props">
              <agro-badge
                v-if="props.row.atrasada"
                variant="error"
                :label="`Atrasada há ${props.row.diasAtraso} dia(s)`"
              />
              <span v-else>{{ rotuloStatus(props.row.status) }}</span>
            </q-td>
          </template>
          <template #body-cell-vendedorUsuarioId="props">
            <q-td :props="props">{{ nomeVendedor(props.row.vendedorUsuarioId) }}</q-td>
          </template>
          <template #body-cell-fazendaId="props">
            <q-td :props="props">{{ rotuloFazenda(props.row.fazendaId) }}</q-td>
          </template>
          <template #body-cell-checkinEm="props">
            <q-td :props="props">
              {{ props.row.checkinEm ? formatarDataHora(props.row.checkinEm) : '—' }}
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props" class="acoes">
              <agro-acoes-menu
                :ativo="true"
                :mostrar-status="false"
                :mostrar-excluir="true"
                excluir-label="Remover"
                :loading-excluir="salvando"
                @editar="abrirDialog(props.row)"
                @excluir="remover(props.row.id)"
               @visualizar="abrirDialogVisualizar(props.row)">
                <q-item
                  v-if="props.row.status === StatusVisitaTecnica.Agendada"
                  v-close-popup
                  clickable
                  class="agro-acoes-menu__item"
                  @click="marcarRealizada(props.row.id)"
                >
                  <q-item-section avatar><q-icon name="task_alt" class="agro-acoes-menu__icon" /></q-item-section>
                  <q-item-section>Marcar como realizada</q-item-section>
                </q-item>
                <q-item v-close-popup clickable class="agro-acoes-menu__item" @click="abrirCheckIn(props.row)">
                  <q-item-section avatar><q-icon name="my_location" class="agro-acoes-menu__icon" /></q-item-section>
                  <q-item-section>Check-in</q-item-section>
                </q-item>
                <q-item v-close-popup clickable class="agro-acoes-menu__item" @click="abrirFoto(props.row)">
                  <q-item-section avatar><q-icon name="photo_camera" class="agro-acoes-menu__icon" /></q-item-section>
                  <q-item-section>Fotos</q-item-section>
                </q-item>
              </agro-acoes-menu>
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>

    <q-dialog v-model="dialog" persistent>
      <q-card class="dialog">
        <q-card-section>
          <h4 class="titulo">{{ somenteLeitura ? 'Visualizar visita' : editandoId ? 'Editar visita' : 'Nova visita' }}</h4>
        </q-card-section>
        <q-card-section>
          <q-form greedy class="agro-formulario" :class="{ 'agro-formulario--bloqueado': somenteLeitura }" @submit.prevent="salvar">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  v-model="formulario.dataVisita"
                  outlined
                  label="Data"
                  type="date"
                  class="field-required"
                  :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-6">
                <q-select
                  v-model="formulario.tipo"
                  outlined
                  label="Tipo"
                  class="field-required"
                  emit-value
                  map-options
                  :options="TipoVisitaTecnicaOpcoes"
                  :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-6">
                <q-select
                  v-model="formulario.status"
                  outlined
                  label="Status"
                  emit-value
                  map-options
                  :options="StatusVisitaTecnicaOpcoes" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  v-model="formulario.duracaoMin"
                  outlined
                  label="Duração (min)"
                  type="number" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-6">
                <agro-select-cadastro
                  v-model="formulario.fazendaId"
                  entidade="fazenda"
                  label="Fazenda"
                  clearable
                  :options="fazendaOpcoes"
                  :readonly="somenteLeitura"
                  @atualizar="carregarFazendas()"
                />
              </div>
              <div class="col-12 col-md-6">
                <agro-select-cadastro
                  v-model="formulario.talhaoId"
                  entidade="talhao"
                  label="Talhão"
                  clearable
                  :options="talhaoOpcoes"
                  :readonly="somenteLeitura"
                  @atualizar="carregarTalhoes()"
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  v-if="carteiraRestrita"
                  :model-value="nomeVendedor(formulario.vendedorUsuarioId)"
                  outlined
                  label="Vendedor"
                  readonly
                  hint="A visita fica na sua agenda"
                />
                <q-select
                  v-else
                  v-model="formulario.vendedorUsuarioId"
                  outlined
                  label="Vendedor"
                  class="field-required"
                  emit-value
                  map-options
                  :options="vendedorOpcoes"
                  :loading="carregandoVendedores"
                  :rules="[obrigatorio]"
                  :readonly="somenteLeitura"
                />
              </div>
              <div class="col-12 col-md-6">
                <agro-select-cadastro
                  v-model="formulario.clienteId"
                  entidade="cliente"
                  label="Cliente"
                  clearable
                  :options="clienteOpcoes"
                  :loading="carregandoClientes"
                  :readonly="somenteLeitura"
                  @atualizar="carregarClientes()"
                />
              </div>
              <div class="col-12">
                <q-input
                  v-model="formulario.observacoes"
                  outlined
                  label="Observações"
                  type="textarea"
                  autogrow :readonly="somenteLeitura" />
              </div>
            </div>
            <div class="agro-form-actions">
              <template v-if="somenteLeitura">
                <agro-btn flat label="Fechar" descricao="Fechar" @click="dialog = false" />
              </template>
              <template v-else>
                <agro-btn flat label="Cancelar" descricao="Fechar" @click="dialog = false" />
                <agro-btn color="primary" unelevated label="Salvar" type="submit" :loading="salvando" />
              </template>
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

    <q-dialog v-model="dialogCheckIn" persistent>
      <q-card class="dialog">
        <q-card-section>
          <h4 class="titulo">Check-in</h4>
        </q-card-section>
        <q-card-section>
          <q-form greedy @submit.prevent="salvarCheckIn">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  v-model="formCheckIn.latitude"
                  outlined
                  label="Latitude"
                  type="number"
                  step="any"
                  class="field-required"
                  :rules="[obrigatorio]"
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  v-model="formCheckIn.longitude"
                  outlined
                  label="Longitude"
                  type="number"
                  step="any"
                  class="field-required"
                  :rules="[obrigatorio]"
                />
              </div>
            </div>
            <div class="agro-form-actions">
              <agro-btn
                flat
                label="Usar GPS"
                descricao="Obter localização"
                @click="usarGps"
              />
              <agro-btn flat label="Cancelar" descricao="Fechar" @click="dialogCheckIn = false" />
              <agro-btn
                color="primary"
                unelevated
                label="Confirmar"
                type="submit"
                :loading="salvando"
              />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

    <q-dialog v-model="dialogFoto" persistent>
      <q-card class="dialog dialog--fotos">
        <q-card-section>
          <h4 class="titulo">Fotos da visita</h4>
        </q-card-section>
        <q-card-section>
          <empty-state
            v-if="fotosVisita.length === 0"
            titulo="Nenhuma foto"
            descricao="Envie a primeira foto do check-in."
            icon="photo_camera"
          />
          <div v-else class="fotos-lista">
            <div v-for="foto in fotosVisita" :key="foto.id" class="fotos-lista__item">
              <a
                :href="foto.urlOuBlobRef"
                target="_blank"
                rel="noopener noreferrer"
                class="fotos-lista__link"
              >
                <img
                  v-if="ehImagem(foto.urlOuBlobRef)"
                  :src="foto.urlOuBlobRef"
                  :alt="foto.legenda || 'Foto da visita'"
                  class="fotos-lista__thumb"
                />
                <span v-else>{{ foto.legenda || 'Abrir arquivo' }}</span>
              </a>
              <div class="fotos-lista__meta">
                <span class="fotos-lista__legenda">{{ foto.legenda || 'Sem legenda' }}</span>
                <agro-btn
                  flat
                  dense
                  round
                  icon="delete"
                  color="negative"
                  descricao="Remover foto"
                  :loading="salvando"
                  @click="removerFotoVisita(foto.id)"
                />
              </div>
            </div>
          </div>

          <q-separator class="q-my-md" />

          <q-form greedy @submit.prevent="salvarFoto">
            <q-file
              v-model="formFoto.arquivo"
              outlined
              label="Arquivo"
              accept="image/*"
              clearable
              class="field-required q-mb-md"
              :disable="salvando"
              :rules="[(v) => !!v || 'Selecione um arquivo']"
            />
            <q-input v-model="formFoto.legenda" outlined label="Legenda" class="q-mb-md" />
            <div class="agro-form-actions">
              <agro-btn flat label="Fechar" descricao="Fechar" @click="dialogFoto = false" />
              <agro-btn
                color="primary"
                unelevated
                icon="upload"
                label="Enviar"
                type="submit"
                :loading="salvando"
                :disable="!formFoto.arquivo"
              />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useClientes } from 'composables/useClientes';
import { useFazendas } from 'composables/useFazendas';
import { useNotificacao } from 'composables/useNotificacao';
import { useRastreabilidade } from 'composables/useRastreabilidade';
import { useVendedoresVisita } from 'composables/useVendedoresVisita';
import { useVisitasTecnicas, visitaVazia } from 'composables/useVisitasTecnicas';
import {
  StatusVisitaTecnica,
  StatusVisitaTecnicaOpcoes,
  TipoVisitaTecnicaOpcoes,
} from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type {
  AdicionarFotoVisitaFormModel,
  CheckInVisitaTecnicaFormModel,
  VisitaTecnicaDto,
  VisitaTecnicaFotoDto,
  VisitaTecnicaFormModel,
} from 'types/dtos/safras.dto';
import { formatarData, formatarDataHora, hojeIso } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';


const {
  visitas,
  carregando,
  salvando,
  filtroVendedorId,
  carregar,
  marcarRealizada,
  criar,
  editar,
  remover,
  checkIn,
  adicionarFoto,
  removerFoto,
} = useVisitasTecnicas();
const { fazendas, fazendaOpcoes, carregar: carregarFazendas } = useFazendas();
const {
  clientes,
  carregando: carregandoClientes,
  carregar: carregarClientes,
} = useClientes();
const { talhoes, carregarTalhoes } = useRastreabilidade();
const { erro: notificarErro } = useNotificacao();
const {
  usuarioId,
  carteiraRestrita,
  vendedorOpcoes,
  carregandoVendedores,
  carregarVendedores,
  nomeVendedor,
} = useVendedoresVisita();
const route = useRoute();

const somenteAtrasadas = ref(false);
const totalAtrasadas = computed(() => visitas.value.filter((v) => v.atrasada).length);
const visitasFiltradas = computed(() =>
  somenteAtrasadas.value ? visitas.value.filter((v) => v.atrasada) : visitas.value,
);

const dialog = ref(false);
const somenteLeitura = ref(false);
const dialogCheckIn = ref(false);
const dialogFoto = ref(false);
const editandoId = ref<string | null>(null);
const visitaAcaoId = ref<string | null>(null);
const formulario = ref<VisitaTecnicaFormModel>(visitaVazia());
const formCheckIn = ref<CheckInVisitaTecnicaFormModel>({ latitude: '', longitude: '' });
const formFoto = ref<AdicionarFotoVisitaFormModel>({ arquivo: null, legenda: '' });

const fotosVisita = computed<VisitaTecnicaFotoDto[]>(() => {
  if (!visitaAcaoId.value) return [];
  return visitas.value.find((v) => v.id === visitaAcaoId.value)?.fotos ?? [];
});

const talhaoOpcoes = computed(() =>
  talhoes.value.filter((t) => t.ativo).map((t) => ({ label: t.nome, value: t.id })),
);

const clienteOpcoes = computed(() =>
  clientes.value.map((c) => ({
    label: c.nomeFantasia || c.nomeRazao,
    value: c.id,
  })),
);

const mapaFazendas = computed(() => {
  const m = new Map<string, string>();
  for (const f of fazendas.value) m.set(f.id, f.nome);
  return m;
});

const mapaTipos = computed(() => {
  const m = new Map<string, string>();
  for (const o of TipoVisitaTecnicaOpcoes) m.set(o.value, o.label);
  return m;
});

const mapaStatus = computed(() => {
  const m = new Map<string, string>();
  for (const o of StatusVisitaTecnicaOpcoes) m.set(o.value, o.label);
  return m;
});

const colunas: QTableColumn<VisitaTecnicaDto>[] = [
  { name: 'dataVisita', label: 'Data', field: 'dataVisita', align: 'left', sortable: true },
  { name: 'tipo', label: 'Tipo', field: 'tipo', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'vendedorUsuarioId', label: 'Vendedor', field: 'vendedorUsuarioId', align: 'left' },
  { name: 'fazendaId', label: 'Fazenda', field: 'fazendaId', align: 'left' },
  { name: 'checkinEm', label: 'Check-in', field: 'checkinEm', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

function rotuloFazenda(id: string | null): string {
  if (!id) return '—';
  return mapaFazendas.value.get(id) ?? id;
}

function rotuloTipo(tipo: string): string {
  return mapaTipos.value.get(tipo) ?? tipo;
}

function rotuloStatus(status: string): string {
  return mapaStatus.value.get(status) ?? status;
}

function abrirDialog(item?: VisitaTecnicaDto): void {
  somenteLeitura.value = false;
  editandoId.value = item?.id ?? null;
  formulario.value = item
    ? {
        clienteId: item.clienteId ?? '',
        fazendaId: item.fazendaId ?? '',
        talhaoId: item.talhaoId ?? '',
        dataVisita: item.dataVisita?.slice(0, 10) ?? hojeIso(),
        tipo: item.tipo ?? '',
        status: item.status,
        vendedorUsuarioId: item.vendedorUsuarioId ?? '',
        observacoes: item.observacoes ?? '',
        duracaoMin: item.duracaoMin != null ? String(item.duracaoMin) : '',
      }
    : { ...visitaVazia(), vendedorUsuarioId: usuarioId.value };
  dialog.value = true;
}

function abrirCheckIn(item: VisitaTecnicaDto): void {
  visitaAcaoId.value = item.id;
  formCheckIn.value = {
    latitude: item.checkinLat != null ? String(item.checkinLat) : '',
    longitude: item.checkinLng != null ? String(item.checkinLng) : '',
  };
  dialogCheckIn.value = true;
}

function abrirFoto(item: VisitaTecnicaDto): void {
  visitaAcaoId.value = item.id;
  formFoto.value = { arquivo: null, legenda: '' };
  dialogFoto.value = true;
}

function ehImagem(url: string): boolean {
  return /\.(jpe?g|png|gif|webp|bmp|svg)(\?|$)/i.test(url) || url.startsWith('https://');
}

function usarGps(): void {
  if (!navigator.geolocation) {
    notificarErro('Geolocalização não disponível neste dispositivo.');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      formCheckIn.value.latitude = String(pos.coords.latitude);
      formCheckIn.value.longitude = String(pos.coords.longitude);
    },
    () => {
      notificarErro('Não foi possível obter a localização. Informe manualmente.');
    },
  );
}

async function salvar(): Promise<void> {
  const ok = editandoId.value
    ? await editar(editandoId.value, formulario.value)
    : await criar(formulario.value);
  if (ok) dialog.value = false;
}

async function salvarCheckIn(): Promise<void> {
  if (!visitaAcaoId.value) return;
  const ok = await checkIn(visitaAcaoId.value, formCheckIn.value);
  if (ok) dialogCheckIn.value = false;
}

async function salvarFoto(): Promise<void> {
  if (!visitaAcaoId.value) return;
  const ok = await adicionarFoto(visitaAcaoId.value, formFoto.value);
  if (ok) formFoto.value = { arquivo: null, legenda: '' };
}

async function removerFotoVisita(fotoId: string): Promise<void> {
  if (!visitaAcaoId.value) return;
  await removerFoto(visitaAcaoId.value, fotoId);
}

function abrirDialogVisualizar(item: VisitaTecnicaDto): void {
  abrirDialog(item);
  somenteLeitura.value = true;
}

/** Vindo da notificação ou do painel (?visita=id), abre a visita direto. */
async function abrirVisitaDaRota(): Promise<void> {
  const id = typeof route.query.visita === 'string' ? route.query.visita : null;
  if (!id) return;
  const visita = visitas.value.find((v) => v.id === id);
  if (visita) abrirDialog(visita);
}

onMounted(async () => {
  if (route.query.atrasadas === '1') somenteAtrasadas.value = true;
  void carregarVendedores();
  void carregarFazendas();
  void carregarClientes();
  void carregarTalhoes();
  await carregar();
  await abrirVisitaDaRota();
});
</script>

<style scoped>
.dialog {
  min-width: min(560px, 94vw);
}
.dialog--fotos {
  min-width: min(640px, 94vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.acoes {
  white-space: nowrap;
}
.filtros__toggle {
  align-items: center;
  display: flex;
}
.aviso-atraso {
  align-items: center;
  background: var(--color-error-50);
  border-radius: var(--radius-md);
  color: var(--color-error-700);
  display: flex;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-3);
}
.fotos-lista {
  display: grid;
  gap: var(--spacing-3);
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
}
.fotos-lista__item {
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  overflow: hidden;
}
.fotos-lista__link {
  color: var(--color-primary-500);
  display: block;
  text-decoration: none;
}
.fotos-lista__thumb {
  display: block;
  height: 120px;
  object-fit: cover;
  width: 100%;
}
.fotos-lista__meta {
  align-items: center;
  display: flex;
  gap: var(--spacing-2);
  justify-content: space-between;
  padding: var(--spacing-2);
}
.fotos-lista__legenda {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
