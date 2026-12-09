import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import type { TipoContratoValor } from 'constants/enums';
import { contratoService } from 'services/contrato.service';
import { messageService } from 'services/message.service';
import type {
  AditivoContratoDto,
  ClassificacaoGraoDto,
  SalvarAditivoPayload,
  SalvarClassificacaoGraoPayload,
  VincularPedidoPayload,
  VinculoPedidoContratoDto,
} from 'types/dtos/contrato.dto';
import { type Ref, ref, unref } from 'vue';

export function useContratoComplementos(tipo: Ref<TipoContratoValor> | TipoContratoValor) {
  const aditivos = ref<AditivoContratoDto[]>([]);
  const vinculos = ref<VinculoPedidoContratoDto[]>([]);
  const classificacao = ref<ClassificacaoGraoDto | null>(null);
  const salvando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregarAditivos(contratoId: string): Promise<void> {
    try {
      aditivos.value = await contratoService.listarAditivos(unref(tipo), contratoId);
    } catch {
      aditivos.value = [];
    }
  }

  async function carregarVinculos(contratoId: string): Promise<void> {
    try {
      vinculos.value = await contratoService.vinculos(unref(tipo), contratoId);
    } catch {
      vinculos.value = [];
    }
  }

  async function carregarClassificacao(produtoId: string): Promise<void> {
    try {
      classificacao.value = await contratoService.obterClassificacao(produtoId);
    } catch {
      classificacao.value = null;
    }
  }

  async function executar(acao: () => Promise<unknown>, textoSucesso: string): Promise<boolean> {
    salvando.value = true;
    try {
      await acao();
      sucesso(textoSucesso);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function salvarAditivo(
    contratoId: string,
    payload: SalvarAditivoPayload,
    aditivoId?: string | null,
  ): Promise<boolean> {
    const ok = await executar(
      () =>
        aditivoId
          ? contratoService.editarAditivo(aditivoId, payload)
          : contratoService.criarAditivo(unref(tipo), contratoId, payload),
      'Aditivo salvo.',
    );
    if (ok) await carregarAditivos(contratoId);
    return ok;
  }

  async function removerAditivo(contratoId: string, aditivoId: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Remover aditivo',
      mensagem: 'Deseja remover este aditivo?',
      textoConfirmar: 'Remover',
    });
    if (!confirmou) return false;
    const ok = await executar(() => contratoService.removerAditivo(aditivoId), 'Aditivo removido.');
    if (ok) await carregarAditivos(contratoId);
    return ok;
  }

  async function vincularPedido(contratoId: string, payload: VincularPedidoPayload): Promise<boolean> {
    const ok = await executar(
      () => contratoService.vincularPedido(unref(tipo), contratoId, payload),
      'Pedido vinculado.',
    );
    if (ok) await carregarVinculos(contratoId);
    return ok;
  }

  async function removerVinculo(contratoId: string, vinculoId: string): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Remover vínculo',
      mensagem: 'Deseja remover o vínculo com este pedido?',
      textoConfirmar: 'Remover',
    });
    if (!confirmou) return false;
    const ok = await executar(() => contratoService.removerVinculo(vinculoId), 'Vínculo removido.');
    if (ok) await carregarVinculos(contratoId);
    return ok;
  }

  async function salvarClassificacao(
    produtoId: string,
    payload: SalvarClassificacaoGraoPayload,
  ): Promise<boolean> {
    const ok = await executar(
      async () => {
        classificacao.value = await contratoService.salvarClassificacao(produtoId, payload);
      },
      'Base de classificação salva.',
    );
    return ok;
  }

  return {
    aditivos,
    vinculos,
    classificacao,
    salvando,
    carregarAditivos,
    carregarVinculos,
    carregarClassificacao,
    salvarAditivo,
    removerAditivo,
    vincularPedido,
    removerVinculo,
    salvarClassificacao,
  };
}
