import { copyToClipboard } from 'quasar';
import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { financeiroGestaoService } from 'services/financeiro-gestao.service';
import { messageService } from 'services/message.service';
import type { BoletoDto } from 'types/dtos/financeiro-gestao.dto';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export interface UseBoletosOpcoes {
  aoAlterar?: () => Promise<void>;
}

export function useBoletos(opcoes: UseBoletosOpcoes = {}) {
  const boletos = ref<BoletoDto[]>([]);
  const carregando = ref(false);
  const salvando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(): Promise<void> {
    carregando.value = true;
    try {
      boletos.value = await financeiroGestaoService.listarBoletos();
    } catch (e) {
      erro(mensagem(e));
      boletos.value = [];
    } finally {
      carregando.value = false;
    }
  }

  async function executar(acao: () => Promise<unknown>, textoSucesso: string): Promise<boolean> {
    salvando.value = true;
    try {
      await acao();
      sucesso(textoSucesso);
      await (opcoes.aoAlterar ? opcoes.aoAlterar() : carregar());
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  function emitir(contaReceberId: string): Promise<boolean> {
    return executar(() => financeiroGestaoService.emitirBoleto({ contaReceberId }), 'Boleto emitido.');
  }

  async function confirmarEmissao(contaReceberId: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Emitir boleto',
      mensagem: 'O boleto será registrado no banco com o saldo desta conta. Deseja continuar?',
      textoConfirmar: 'Emitir boleto',
      icone: 'warning',
    });
    if (!confirmou) return false;
    return emitir(contaReceberId);
  }

  function sincronizar(boleto: BoletoDto): Promise<boolean> {
    return executar(() => financeiroGestaoService.sincronizarBoleto(boleto.id), 'Situação atualizada.');
  }

  async function baixar(boleto: BoletoDto): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Cancelar boleto',
      mensagem: 'O boleto deixará de ser cobrado no banco. A conta a receber continua em aberto.',
      textoConfirmar: 'Cancelar boleto',
      icone: 'warning',
    });
    if (!confirmou) return false;
    return executar(() => financeiroGestaoService.baixarBoleto(boleto.id), 'Boleto cancelado no banco.');
  }

  async function enviarPorEmail(boleto: BoletoDto): Promise<boolean> {
    salvando.value = true;
    try {
      const enviado = await financeiroGestaoService.enviarBoletoPorEmail(boleto.id);
      sucesso(`Boleto enviado para ${enviado.emailDestino ?? 'o cliente'}.`);
      await (opcoes.aoAlterar ? opcoes.aoAlterar() : carregar());
      return true;
    } catch (e) {
      erro(mensagem(e));
      await (opcoes.aoAlterar ? opcoes.aoAlterar() : carregar());
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function baixarPdf(boleto: BoletoDto): Promise<void> {
    salvando.value = true;
    try {
      const pdf = await financeiroGestaoService.obterPdfBoleto(boleto.id);
      baixarArquivo(pdf, `boleto-${boleto.nossoNumero}.pdf`);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      salvando.value = false;
    }
  }

  async function copiar(texto: string, descricao: string): Promise<void> {
    try {
      await copyToClipboard(texto);
      sucesso(`${descricao} copiado.`);
    } catch {
      erro('Não foi possível copiar.');
    }
  }

  return {
    boletos,
    carregando,
    salvando,
    carregar,
    emitir,
    confirmarEmissao,
    sincronizar,
    baixar,
    baixarPdf,
    enviarPorEmail,
    copiar,
  };
}
