import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { messageService } from 'services/message.service';
import { comprasService } from 'services/compras.service';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { baixarArquivo } from 'utils/download';
import type {
  ComparativoCotacaoDto,
  CotacaoCompraDto,
  CriarCotacaoCompraPayload,
  CriarPedidoCompraPayload,
  CriarSolicitacaoCompraPayload,
  DefinirVencedorCotacaoPayload,
  EnviarCotacaoPayload,
  ListarCotacoesCompraParams,
  ListarPedidosCompraParams,
  ListarSolicitacoesCompraParams,
  PedidoCompraDto,
  RecebimentoCompraDto,
  ResponderCotacaoPayload,
  SolicitacaoCompraDto,
} from 'types/dtos/compras.dto';
import { ref } from 'vue';

export function useCompras() {
  const solicitacoes = ref<SolicitacaoCompraDto[]>([]);
  const solicitacao = ref<SolicitacaoCompraDto | null>(null);
  const cotacoes = ref<CotacaoCompraDto[]>([]);
  const cotacao = ref<CotacaoCompraDto | null>(null);
  const comparativo = ref<ComparativoCotacaoDto | null>(null);
  const pedidos = ref<PedidoCompraDto[]>([]);
  const pedido = ref<PedidoCompraDto | null>(null);
  const carregando = ref(false);
  const salvando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregarSolicitacoes(
    params?: ListarSolicitacoesCompraParams,
  ): Promise<void> {
    carregando.value = true;

    try {
      solicitacoes.value = await comprasService.listarSolicitacoes(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function obterSolicitacao(id: string): Promise<boolean> {
    carregando.value = true;

    try {
      solicitacao.value = await comprasService.obterSolicitacao(id);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      carregando.value = false;
    }
  }

  async function criarSolicitacao(
    payload: CriarSolicitacaoCompraPayload,
  ): Promise<SolicitacaoCompraDto | null> {
    salvando.value = true;

    try {
      const criada = await comprasService.criarSolicitacao(payload);
      sucesso('Solicitação de compra criada.');
      return criada;
    } catch (e) {
      erro(mensagem(e));
      return null;
    } finally {
      salvando.value = false;
    }
  }

  async function cancelarSolicitacao(id: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Cancelar solicitação',
      mensagem: 'Deseja cancelar esta solicitação de compra?',
      textoConfirmar: 'Cancelar',
      icone: 'warning',
    });

    if (!confirmou) {
      return false;
    }

    salvando.value = true;

    try {
      await comprasService.cancelarSolicitacao(id);
      sucesso('Solicitação cancelada.');
      solicitacao.value = await comprasService.obterSolicitacao(id);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function carregarCotacoes(params?: ListarCotacoesCompraParams): Promise<void> {
    carregando.value = true;

    try {
      cotacoes.value = await comprasService.listarCotacoes(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function obterCotacao(id: string): Promise<boolean> {
    carregando.value = true;

    try {
      cotacao.value = await comprasService.obterCotacao(id);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      carregando.value = false;
    }
  }

  async function carregarComparativo(id: string): Promise<void> {
    try {
      comparativo.value = await comprasService.obterComparativoCotacao(id);
    } catch (e) {
      erro(mensagem(e));
      comparativo.value = null;
    }
  }

  async function criarCotacao(
    payload: CriarCotacaoCompraPayload,
  ): Promise<CotacaoCompraDto | null> {
    salvando.value = true;

    try {
      const criada = await comprasService.criarCotacao(payload);
      sucesso('Cotação criada com sucesso.');
      return criada;
    } catch (e) {
      erro(mensagem(e));
      return null;
    } finally {
      salvando.value = false;
    }
  }

  async function responderCotacao(
    id: string,
    payload: ResponderCotacaoPayload,
  ): Promise<boolean> {
    salvando.value = true;

    try {
      cotacao.value = await comprasService.responderCotacao(id, payload);
      sucesso('Resposta registrada.');
      await carregarComparativo(id);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function encerrarCotacao(id: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Encerrar cotação',
      mensagem: 'Deseja encerrar esta cotação?',
      textoConfirmar: 'Encerrar',
      icone: 'info',
    });

    if (!confirmou) {
      return false;
    }

    salvando.value = true;

    try {
      await comprasService.encerrarCotacao(id);
      sucesso('Cotação encerrada.');
      cotacao.value = await comprasService.obterCotacao(id);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function enviarCotacao(
    id: string,
    payload: EnviarCotacaoPayload,
  ): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Enviar cotação',
      mensagem:
        'Registrar envio interno desta cotação aos fornecedores selecionados? (sem e-mail real)',
      textoConfirmar: 'Enviar',
      icone: 'info',
    });

    if (!confirmou) {
      return false;
    }

    salvando.value = true;

    try {
      cotacao.value = await comprasService.enviarCotacao(id, payload);
      sucesso('Cotação marcada como enviada.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function carregarPedidos(params?: ListarPedidosCompraParams): Promise<void> {
    carregando.value = true;

    try {
      pedidos.value = await comprasService.listarPedidos(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function obterPedido(id: string): Promise<boolean> {
    carregando.value = true;

    try {
      pedido.value = await comprasService.obterPedido(id);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      carregando.value = false;
    }
  }

  async function criarPedido(
    payload: CriarPedidoCompraPayload,
  ): Promise<PedidoCompraDto | null> {
    salvando.value = true;

    try {
      const criado = await comprasService.criarPedido(payload);
      sucesso('Pedido de compra criado.');
      return criado;
    } catch (e) {
      erro(mensagem(e));
      return null;
    } finally {
      salvando.value = false;
    }
  }

  async function enviarPedido(id: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Enviar pedido',
      mensagem: 'Deseja enviar este pedido ao fornecedor?',
      textoConfirmar: 'Enviar',
      icone: 'info',
    });

    if (!confirmou) {
      return false;
    }

    salvando.value = true;

    try {
      pedido.value = await comprasService.enviarPedido(id);
      sucesso(
        pedido.value.status === 'AguardandoAprovacao'
          ? 'Pedido enviado para aprovação.'
          : pedido.value.emailEnviadoPara
            ? `Pedido enviado. PDF enviado por e-mail para ${pedido.value.emailEnviadoPara}.`
            : 'Pedido enviado. O fornecedor não tem e-mail cadastrado: baixe o PDF e envie manualmente.',
      );
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function receberPedido(id: string): Promise<RecebimentoCompraDto | null> {
    salvando.value = true;

    try {
      const recebimento = await comprasService.receberPedido(id);
      sucesso('Recebimento aberto para conferência.');
      return recebimento;
    } catch (e) {
      erro(mensagem(e));
      return null;
    } finally {
      salvando.value = false;
    }
  }

  async function cancelarPedido(id: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Cancelar pedido',
      mensagem: 'Deseja cancelar este pedido de compra?',
      textoConfirmar: 'Cancelar',
      icone: 'warning',
    });

    if (!confirmou) {
      return false;
    }

    salvando.value = true;

    try {
      await comprasService.cancelarPedido(id);
      sucesso('Pedido cancelado.');
      pedido.value = await comprasService.obterPedido(id);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function executar<T>(acao: () => Promise<T>, mensagemSucesso?: string): Promise<T | null> {
    salvando.value = true;

    try {
      const resultado = await acao();
      if (mensagemSucesso) sucesso(mensagemSucesso);
      return resultado;
    } catch (e) {
      erro(mensagem(e));
      return null;
    } finally {
      salvando.value = false;
    }
  }

  async function aprovarSolicitacao(id: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Aprovar solicitação',
      mensagem: 'Aprovar esta solicitação de compra? Ela poderá seguir para cotação.',
      textoConfirmar: 'Aprovar',
      icone: 'question',
    });
    if (!confirmou) return false;

    const atualizada = await executar(() => comprasService.aprovarSolicitacao(id), 'Solicitação aprovada.');
    if (atualizada) solicitacao.value = atualizada;
    return atualizada !== null;
  }

  async function recusarSolicitacao(id: string, motivo: string): Promise<boolean> {
    const atualizada = await executar(() => comprasService.recusarSolicitacao(id, { motivo }), 'Solicitação recusada.');
    if (atualizada) solicitacao.value = atualizada;
    return atualizada !== null;
  }

  async function atenderSolicitacao(id: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Marcar como atendida',
      mensagem: 'Confirmar que esta solicitação já foi atendida?',
      textoConfirmar: 'Confirmar',
      icone: 'question',
    });
    if (!confirmou) return false;

    const atualizada = await executar(() => comprasService.atenderSolicitacao(id), 'Solicitação atendida.');
    if (atualizada) solicitacao.value = atualizada;
    return atualizada !== null;
  }

  async function cancelarCotacao(id: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Cancelar cotação',
      mensagem: 'Deseja cancelar esta cotação?',
      textoConfirmar: 'Cancelar cotação',
      icone: 'warning',
    });
    if (!confirmou) return false;

    const atualizada = await executar(() => comprasService.cancelarCotacao(id), 'Cotação cancelada.');
    if (atualizada) cotacao.value = atualizada;
    return atualizada !== null;
  }

  async function definirVencedor(id: string, payload: DefinirVencedorCotacaoPayload): Promise<boolean> {
    const atualizada = await executar(() => comprasService.definirVencedorCotacao(id, payload));
    if (!atualizada) return false;
    cotacao.value = atualizada;
    comparativo.value = await comprasService.obterComparativoCotacao(id);
    return true;
  }

  async function gerarPedidosDaCotacao(id: string): Promise<PedidoCompraDto[] | null> {
    const confirmou = await messageService.confirmar({
      titulo: 'Gerar pedidos de compra',
      mensagem: 'Será criado um pedido em rascunho para cada fornecedor vencedor. Continuar?',
      textoConfirmar: 'Gerar pedidos',
      icone: 'question',
    });
    if (!confirmou) return null;

    const gerados = await executar(() => comprasService.gerarPedidosDaCotacao(id));
    if (gerados) {
      sucesso(gerados.length === 1 ? '1 pedido de compra gerado.' : `${gerados.length} pedidos de compra gerados.`);
      cotacao.value = await comprasService.obterCotacao(id);
    }
    return gerados;
  }

  async function atualizarPedido(id: string, payload: CriarPedidoCompraPayload): Promise<PedidoCompraDto | null> {
    const atualizado = await executar(() => comprasService.atualizarPedido(id, payload), 'Pedido de compra atualizado.');
    if (atualizado) pedido.value = atualizado;
    return atualizado;
  }

  async function baixarPdfPedido(alvo: PedidoCompraDto): Promise<void> {
    const blob = await executar(() => comprasService.baixarPdfPedido(alvo.id));
    if (blob) baixarArquivo(blob, `pedido-compra-${alvo.numero || alvo.id}.pdf`);
  }

  async function exportarPedidos(formato: ExportacaoFormatoValor, params?: ListarPedidosCompraParams): Promise<void> {
    const blob = await executar(() => comprasService.exportarPedidos(formato, params));
    if (blob) baixarArquivo(blob, `pedidos-compra.${formato === 'pdf' ? 'pdf' : 'xlsx'}`);
  }

  return {
    solicitacoes,
    solicitacao,
    cotacoes,
    cotacao,
    comparativo,
    pedidos,
    pedido,
    carregando,
    salvando,
    carregarSolicitacoes,
    obterSolicitacao,
    criarSolicitacao,
    cancelarSolicitacao,
    carregarCotacoes,
    obterCotacao,
    carregarComparativo,
    criarCotacao,
    responderCotacao,
    encerrarCotacao,
    enviarCotacao,
    carregarPedidos,
    obterPedido,
    criarPedido,
    enviarPedido,
    receberPedido,
    cancelarPedido,
    aprovarSolicitacao,
    recusarSolicitacao,
    atenderSolicitacao,
    cancelarCotacao,
    definirVencedor,
    gerarPedidosDaCotacao,
    atualizarPedido,
    baixarPdfPedido,
    exportarPedidos,
  };
}
