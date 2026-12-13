import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { messageService } from 'services/message.service';
import { whatsappService } from 'services/whatsapp.service';
import type { WhatsAppStatusDto } from 'types/dtos/whatsapp.dto';
import { formatarNumeroWhatsApp } from 'utils/formatters';
import { computed, onBeforeUnmount, ref } from 'vue';

/** O QR do WhatsApp muda a cada ~20 s: a tela consulta a cada 3 s enquanto espera o pareamento. */
const INTERVALO_PAREAMENTO_MS = 3000;
const INTERVALO_CONECTADO_MS = 15000;

export type SituacaoWhatsApp =
  | 'carregando'
  | 'nao_configurado'
  | 'servico_indisponivel'
  | 'conectado'
  | 'aguardando_qr'
  | 'conectando';

export function useWhatsAppConexao() {
  const status = ref<WhatsAppStatusDto | null>(null);
  const qr = ref<string | null>(null);
  const carregando = ref(false);
  const desconectando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();
  let timer: ReturnType<typeof setTimeout> | null = null;
  let ativo = false;

  const situacao = computed<SituacaoWhatsApp>(() => {
    const atual = status.value;
    if (!atual) return 'carregando';
    if (!atual.configurado) return 'nao_configurado';
    if (!atual.servicoDisponivel) return 'servico_indisponivel';
    if (atual.conectado) return 'conectado';
    if (atual.aguardandoQr && qr.value) return 'aguardando_qr';
    return 'conectando';
  });

  const numeroFormatado = computed(() => formatarNumeroWhatsApp(status.value?.numero ?? null));

  async function atualizar(): Promise<void> {
    try {
      status.value = await whatsappService.obterStatus();
      qr.value = status.value.aguardandoQr ? ((await whatsappService.obterQr())?.qr ?? null) : null;
    } catch (e) {
      if (!status.value) erro(mensagem(e));
    }
  }

  function agendar(): void {
    if (!ativo) return;
    const pareando = situacao.value === 'aguardando_qr' || situacao.value === 'conectando';
    timer = setTimeout(
      () => void atualizar().finally(agendar),
      pareando ? INTERVALO_PAREAMENTO_MS : INTERVALO_CONECTADO_MS,
    );
  }

  async function iniciar(): Promise<void> {
    if (ativo) return;
    ativo = true;
    carregando.value = true;
    try {
      await atualizar();
    } finally {
      carregando.value = false;
    }
    agendar();
  }

  function parar(): void {
    ativo = false;
    if (timer) clearTimeout(timer);
    timer = null;
  }

  async function desconectar(): Promise<void> {
    const confirmou = await messageService.confirmar({
      titulo: 'Desconectar o WhatsApp?',
      mensagem:
        'Notas fiscais e boletos deixam de ir pelo WhatsApp até um número ser conectado de novo. O e-mail continua.',
      textoConfirmar: 'Desconectar',
    });
    if (!confirmou) return;

    desconectando.value = true;
    try {
      await whatsappService.desconectar();
      sucesso('WhatsApp desconectado.');
      qr.value = null;
      await atualizar();
    } catch (e) {
      erro(mensagem(e));
    } finally {
      desconectando.value = false;
    }
  }

  onBeforeUnmount(parar);

  return { status, qr, situacao, numeroFormatado, carregando, desconectando, iniciar, desconectar };
}
