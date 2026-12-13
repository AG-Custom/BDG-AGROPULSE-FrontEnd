<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Relatórios"
      subtitulo="Central de análises: todos os relatórios do sistema por categoria."
    />

    <section class="agro-section">
      <div class="agro-filter-bar relatorios-hub__filtro">
        <q-input
          v-model="busca"
          outlined
          dense
          clearable
          debounce="200"
          placeholder="Buscar relatório por título ou descrição"
          class="relatorios-hub__busca"
        >
          <template #prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>

      <q-tabs
        v-model="categoria"
        dense
        no-caps
        align="left"
        inline-label
        mobile-arrows
        outside-arrows
        active-color="primary"
        indicator-color="primary"
        class="relatorios-hub__tabs"
      >
        <q-tab
          v-for="op in RelatorioCategoriaOpcoes"
          :key="op.value"
          :name="op.value"
          :icon="op.icon"
          :label="op.label"
        />
      </q-tabs>

      <div class="relatorios-hub__grid">
        <relatorio-catalogo-card
          v-for="item in itensVisiveis"
          :key="item.id"
          :item="item"
          @abrir="abrir"
        />
      </div>

      <empty-state
        v-if="itensVisiveis.length === 0"
        titulo="Nenhum relatório disponível"
        descricao="Não há relatórios para este filtro com o seu perfil."
        icon="assessment"
      />
    </section>
  </q-page>
</template>

<script setup lang="ts">
import RelatorioCatalogoCard from 'components/relatorios/RelatorioCatalogoCard.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAuth } from 'composables/useAuth';
import { useVerCustos } from 'composables/useVerCustos';
import {
  REDIRECT_ABA_RELATORIO,
  RELATORIOS_CATALOGO,
  RelatorioCategoria,
  RelatorioCategoriaOpcoes,
  type RelatorioCategoriaValor,
} from 'constants/relatorios-catalogo';
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const { verCustos } = useVerCustos();
const { possuiPermissao } = useAuth();

const categoria = ref<RelatorioCategoriaValor>(RelatorioCategoria.Vendas);
const busca = ref('');

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

const itensVisiveis = computed(() => {
  const termo = normalizar(busca.value ?? '').trim();

  return RELATORIOS_CATALOGO.filter((item) => {
    if (item.exigeVerCustos && !verCustos.value) {
      return false;
    }

    if (item.permissao && !possuiPermissao(item.permissao)) {
      return false;
    }

    if (termo) {
      return normalizar(`${item.titulo} ${item.descricao}`).includes(termo);
    }

    return item.categoria === categoria.value;
  });
});

function abrir(routeName: string): void {
  void router.push({ name: routeName });
}

onMounted(() => {
  const aba = route.query.aba;
  if (typeof aba !== 'string' || !aba) {
    return;
  }

  const destino = REDIRECT_ABA_RELATORIO[aba] ?? 'relatorios';
  if (destino === 'relatorios') {
    void router.replace({ name: 'relatorios' });
    return;
  }

  void router.replace({ name: destino });
});
</script>

<style scoped lang="scss">
.relatorios-hub__filtro {
  margin-bottom: var(--spacing-4);
}

.relatorios-hub__busca {
  width: 100%;
  max-width: 420px;
}

.relatorios-hub__tabs {
  margin-bottom: var(--spacing-6);
}

.relatorios-hub__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-4);
}
</style>
