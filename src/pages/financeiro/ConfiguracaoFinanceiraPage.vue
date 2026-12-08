<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Configuração financeira"
      subtitulo="Encargos de atraso e credenciais da conta Sicoob desta empresa."
    />

    <section class="agro-section configuracao">
      <agro-card>
        <h3 class="titulo">Encargos de atraso</h3>
        <agro-form-skeleton v-if="carregando && !configuracao" :campos="2" />
        <encargos-atraso-form
          v-else
          v-model:multa="formulario.multaAtrasoPercentual"
          v-model:juros="formulario.jurosMoraMensalPercentual"
          :salvando="salvando"
          @salvar="onSalvar(null)"
        />
      </agro-card>
      <agro-card>
        <h3 class="titulo">Sicoob</h3>
        <agro-form-skeleton v-if="carregando && !configuracao" :campos="6" />
        <configuracao-sicoob-form
          v-else
          v-model="formulario"
          :salvando="salvando"
          :possui-token="!!configuracao?.possuiToken"
          :possui-certificado="!!configuracao?.possuiCertificado"
          :certificado-valido-ate="configuracao?.certificadoValidoAte ?? null"
          :conta-opcoes="contaOpcoes"
          @salvar="onSalvar"
        />
      </agro-card>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import ConfiguracaoSicoobForm from 'components/financeiro/ConfiguracaoSicoobForm.vue';
import EncargosAtrasoForm from 'components/financeiro/EncargosAtrasoForm.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import { useConfiguracaoFinanceira } from 'composables/useConfiguracaoFinanceira';
import { useContasBancarias } from 'composables/useContasBancarias';
import type { ConfiguracaoFinanceiraFormModel } from 'types/dtos/financeiro-gestao.dto';
import { onMounted, ref, watch } from 'vue';

const { configuracao, carregando, salvando, carregar, salvar } = useConfiguracaoFinanceira();
const { contaOpcoes, carregar: carregarContas } = useContasBancarias();

const formulario = ref<ConfiguracaoFinanceiraFormModel>({
  sicoobHabilitado: false,
  sicoobHomologacao: true,
  sicoobClientId: '',
  sicoobNumeroCliente: '',
  sicoobNumeroContaCorrente: '',
  sicoobChavePix: '',
  sicoobToken: '',
  sicoobCertificadoSenha: '',
  removerCertificado: false,
  sicoobContaBancariaId: '',
  multaAtrasoPercentual: '',
  jurosMoraMensalPercentual: '',
});

watch(
  configuracao,
  (cfg) => {
    if (!cfg) return;
    formulario.value = {
      sicoobHabilitado: cfg.sicoobHabilitado,
      sicoobHomologacao: cfg.sicoobHomologacao,
      sicoobClientId: cfg.sicoobClientId ?? '',
      sicoobNumeroCliente: cfg.sicoobNumeroCliente ?? '',
      sicoobNumeroContaCorrente: cfg.sicoobNumeroContaCorrente ?? '',
      sicoobChavePix: cfg.sicoobChavePix ?? '',
      sicoobToken: '',
      sicoobCertificadoSenha: '',
      removerCertificado: false,
      sicoobContaBancariaId: cfg.sicoobContaBancariaId ?? '',
      multaAtrasoPercentual: String(cfg.multaAtrasoPercentual ?? 0).replace('.', ','),
      jurosMoraMensalPercentual: String(cfg.jurosMoraMensalPercentual ?? 0).replace('.', ','),
    };
  },
  { immediate: true },
);

async function onSalvar(certificado: File | null): Promise<void> {
  await salvar(formulario.value, certificado);
}

onMounted(() => {
  void carregar();
  void carregarContas();
});
</script>

<style scoped>
.configuracao {
  display: grid;
  gap: var(--spacing-6);
}
.titulo {
  margin: 0 0 var(--spacing-4);
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
</style>
