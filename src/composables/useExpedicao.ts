import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { messageService } from 'services/message.service';
import { expedicaoService } from 'services/expedicao.service';
import type {
  ExpedicaoPedidoDto,
  ListarExpedicaoParams,
  RomaneioDto,
  SepararExpedicaoPayload,
} from 'types/dtos/expedicao.dto';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export function useExpedicao() {
  const pedidos = ref<ExpedicaoPedidoDto[]>([]);
  const romaneio = ref<RomaneioDto | null>(null);
  const carregando = ref(false);
  const salvando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: ListarExpedicaoParams): Promise<void> {
    carregando.value = true;

    try {
      pedidos.value = await expedicaoService.listar(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function obterRomaneio(pedidoId: string): Promise<boolean> {
    carregando.value = true;

    try {
      romaneio.value = await expedicaoService.obterRomaneio(pedidoId);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      carregando.value = false;
    }
  }

  async function alterar(acao: () => Promise<RomaneioDto>, mensagemSucesso: string): Promise<boolean> {
    salvando.value = true;

    try {
      romaneio.value = await acao();
      sucesso(mensagemSucesso);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  function separar(pedidoId: string, payload: SepararExpedicaoPayload): Promise<boolean> {
    return alterar(() => expedicaoService.separar(pedidoId, payload), 'Separação conferida.');
  }

  async function expedir(pedidoId: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Expedir pedido',
      mensagem: 'Confirmar que a mercadoria saiu do pátio?',
      textoConfirmar: 'Expedir',
      icone: 'question',
    });
    if (!confirmou) return false;
    return alterar(() => expedicaoService.expedir(pedidoId), 'Pedido expedido.');
  }

  async function reabrir(pedidoId: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Reabrir separação',
      mensagem: 'A separação volta para pendente e precisará ser conferida de novo. Continuar?',
      textoConfirmar: 'Reabrir',
      icone: 'warning',
    });
    if (!confirmou) return false;
    return alterar(() => expedicaoService.reabrir(pedidoId), 'Separação reaberta.');
  }

  async function baixarPdf(pedidoId: string, numero?: number): Promise<void> {
    salvando.value = true;

    try {
      const blob = await expedicaoService.baixarPdfRomaneio(pedidoId);
      baixarArquivo(blob, `romaneio-${numero || pedidoId}.pdf`);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      salvando.value = false;
    }
  }

  return {
    pedidos,
    romaneio,
    carregando,
    salvando,
    carregar,
    obterRomaneio,
    separar,
    expedir,
    reabrir,
    baixarPdf,
  };
}
