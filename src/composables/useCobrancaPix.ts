import { copyToClipboard } from 'quasar';
import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { StatusCobrancaPix } from 'constants/enums';
import { financeiroGestaoService } from 'services/financeiro-gestao.service';
import { messageService } from 'services/message.service';
import { pdvService } from 'services/pdv.service';
import type { CobrancaPixDto } from 'types/dtos/financeiro-gestao.dto';
import { onBeforeUnmount, ref, watch } from 'vue';

const INTERVALO_CONSULTA_MS = 5000;

export function useCobrancaPix(aoPagar?: () => void) {
  const cobranca = ref<CobrancaPixDto | null>(null);
  const dialogAberto = ref(false);
  const gerando = ref(false);
  const cancelando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();
  let timer: ReturnType<typeof setInterval> | null = null;
  let consultando = false;

  function aplicar(nova: CobrancaPixDto | null): void {
    const estavaAtiva = cobranca.value?.status === StatusCobrancaPix.Ativa;
    cobranca.value = nova;
    if (estavaAtiva && nova?.status === StatusCobrancaPix.Paga) {
      sucesso('Pagamento Pix confirmado pelo banco.');
      aoPagar?.();
    }
  }

  async function gerar(acao: () => Promise<CobrancaPixDto>): Promise<boolean> {
    gerando.value = true;
    try {
      aplicar(await acao());
      dialogAberto.value = true;
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      gerando.value = false;
    }
  }

  function gerarParaContaReceber(contaReceberId: string): Promise<boolean> {
    return gerar(() => financeiroGestaoService.gerarPix({ contaReceberId }));
  }

  function gerarParaVenda(pdvVendaId: string): Promise<boolean> {
    return gerar(() => pdvService.gerarPix(pdvVendaId));
  }

  async function carregarDaVenda(pdvVendaId: string): Promise<void> {
    try {
      cobranca.value = await pdvService.obterPix(pdvVendaId);
    } catch {
      cobranca.value = null;
    }
  }

  async function consultar(): Promise<void> {
    const atual = cobranca.value;
    if (!atual || consultando) return;
    consultando = true;
    try {
      const nova = atual.pdvVendaId
        ? await pdvService.obterPix(atual.pdvVendaId)
        : await financeiroGestaoService.obterPix(atual.id);
      if (nova) aplicar(nova);
    } catch {
      return;
    } finally {
      consultando = false;
    }
  }

  async function cancelar(): Promise<void> {
    const atual = cobranca.value;
    if (!atual || atual.pdvVendaId) return;
    const confirmou = await messageService.confirmar({
      titulo: 'Cancelar Pix',
      mensagem: 'O QR Code deixará de aceitar pagamento. Deseja continuar?',
      textoConfirmar: 'Cancelar Pix',
      icone: 'warning',
    });
    if (!confirmou) return;

    cancelando.value = true;
    try {
      aplicar(await financeiroGestaoService.cancelarPix(atual.id));
      sucesso('Pix cancelado.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      cancelando.value = false;
    }
  }

  async function copiar(): Promise<void> {
    if (!cobranca.value) return;
    try {
      await copyToClipboard(cobranca.value.copiaECola);
      sucesso('Pix copia e cola copiado.');
    } catch {
      erro('Não foi possível copiar.');
    }
  }

  function pararConsulta(): void {
    if (timer) clearInterval(timer);
    timer = null;
  }

  watch(
    [dialogAberto, () => cobranca.value?.status],
    ([aberto, status]) => {
      pararConsulta();
      if (aberto && status === StatusCobrancaPix.Ativa) {
        timer = setInterval(() => void consultar(), INTERVALO_CONSULTA_MS);
      }
    },
  );

  onBeforeUnmount(pararConsulta);

  return {
    cobranca,
    dialogAberto,
    gerando,
    cancelando,
    gerarParaContaReceber,
    gerarParaVenda,
    carregarDaVenda,
    consultar,
    cancelar,
    copiar,
  };
}
