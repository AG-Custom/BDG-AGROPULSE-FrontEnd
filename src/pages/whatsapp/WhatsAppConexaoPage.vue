<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="WhatsApp"
      subtitulo="Conecte o número da empresa para enviar nota fiscal e boleto ao cliente também pelo WhatsApp."
    />

    <section class="agro-section">
      <agro-card>
        <agro-form-skeleton v-if="situacao === 'carregando'" :campos="3" />

        <empty-state
          v-else-if="situacao === 'nao_configurado'"
          icon="sms_failed"
          titulo="WhatsApp não configurado"
          descricao="O serviço de WhatsApp ainda não foi configurado no servidor. Notas e boletos seguem só por e-mail."
        />

        <empty-state
          v-else-if="situacao === 'servico_indisponivel'"
          icon="cloud_off"
          titulo="Serviço do WhatsApp fora do ar"
          descricao="Tentando de novo automaticamente. Enquanto isso, notas e boletos seguem só por e-mail."
        />

        <div v-else-if="situacao === 'conectado'" class="conectado">
          <div class="conectado__info">
            <agro-badge label="Conectado" variant="success" />
            <p class="conectado__numero text-h3">{{ numeroFormatado }}</p>
            <p class="text-body-md text-secondary">
              Notas fiscais autorizadas e o primeiro boleto das vendas vão para o telefone do cliente, além do e-mail.
              Se o WhatsApp estiver desconectado na hora da venda, o envio não é refeito depois.
            </p>
          </div>
          <agro-btn
            outline
            color="negative"
            icon="link_off"
            label="Desconectar"
            :loading="desconectando"
            @click="desconectar"
          />
        </div>

        <template v-else>
          <div class="cabecalho">
            <agro-badge
              :label="situacao === 'aguardando_qr' ? 'Aguardando leitura do QR' : 'Preparando conexão'"
              variant="warning"
            />
          </div>
          <whats-app-pareamento :qr="qr" />
        </template>
      </agro-card>

      <p class="aviso text-body-sm text-secondary">
        Use um número só da empresa, nunca um número pessoal. A conexão usa o WhatsApp Web e não é para envio em massa:
        o WhatsApp pode bloquear o número.
      </p>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import AppPageHeader from 'components/shared/AppPageHeader.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroBtn from 'components/ui/AgroBtn.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import WhatsAppPareamento from 'components/whatsapp/WhatsAppPareamento.vue';
import { useWhatsAppConexao } from 'composables/useWhatsAppConexao';
import { onMounted } from 'vue';

const { qr, situacao, numeroFormatado, desconectando, iniciar, desconectar } = useWhatsAppConexao();

onMounted(() => {
  void iniciar();
});
</script>

<style scoped>
.cabecalho {
  margin-bottom: var(--spacing-4);
}

.conectado {
  align-items: flex-start;
  display: flex;
  gap: var(--spacing-6);
  justify-content: space-between;
}

.conectado__info {
  display: grid;
  gap: var(--spacing-2);
  justify-items: start;
}

.conectado__numero {
  margin: 0;
}

.aviso {
  margin: var(--spacing-4) 0 0;
}

@media (max-width: 767px) {
  .conectado {
    flex-direction: column;
  }
}
</style>
