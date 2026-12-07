import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { financeiroGestaoService } from 'services/financeiro-gestao.service';
import { messageService } from 'services/message.service';
import type {
  ConciliacaoBancariaDto,
  ImportarExtratoPayload,
  LancarDespesaExtratoPayload,
  SugestaoConciliacaoDto,
} from 'types/dtos/financeiro-gestao.dto';
import { computed, ref } from 'vue';

export function useConciliacaoBancaria() {
  const conciliacao = ref<ConciliacaoBancariaDto | null>(null);
  const historico = ref<ConciliacaoBancariaDto[]>([]);
  const sugestoes = ref<SugestaoConciliacaoDto[]>([]);
  const carregando = ref(false);
  const salvando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  const sugestoesPorTransacao = computed(() => {
    const mapa = new Map<string, SugestaoConciliacaoDto[]>();
    for (const s of sugestoes.value) mapa.set(s.transacaoId, [...(mapa.get(s.transacaoId) ?? []), s]);
    return mapa;
  });

  const fortes = computed(() => sugestoes.value.filter((s) => s.confianca === 'Forte'));

  async function carregarUltima(): Promise<void> {
    carregando.value = true;
    try {
      const lista = await financeiroGestaoService.listarConciliacoes();
      historico.value = lista;
      conciliacao.value = lista.find((c) => c.id === conciliacao.value?.id) ?? lista[0] ?? null;
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function executar(
    acao: () => Promise<ConciliacaoBancariaDto | void>,
    textoSucesso: string,
  ): Promise<boolean> {
    salvando.value = true;
    try {
      const resultado = await acao();
      if (resultado) conciliacao.value = resultado;
      else await carregarUltima();
      sucesso(textoSucesso);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  function importarExtrato(payload: ImportarExtratoPayload): Promise<boolean> {
    return executar(() => financeiroGestaoService.importarExtrato(payload), 'Extrato importado.');
  }

  function selecionar(id: string): void {
    conciliacao.value = historico.value.find((c) => c.id === id) ?? conciliacao.value;
    sugestoes.value = [];
  }

  async function buscarSugestoes(): Promise<void> {
    const atual = conciliacao.value;
    if (!atual) return;
    salvando.value = true;
    try {
      sugestoes.value = await financeiroGestaoService.obterSugestoesConciliacao(atual.id);
      if (sugestoes.value.length === 0) {
        messageService.aviso('Nenhuma sugestão encontrada. Os lançamentos pendentes podem ser vinculados manualmente.');
      }
    } catch (e) {
      erro(mensagem(e));
    } finally {
      salvando.value = false;
    }
  }

  async function atualizarApos(texto: string): Promise<void> {
    await carregarUltima();
    sugestoes.value = conciliacao.value
      ? await financeiroGestaoService.obterSugestoesConciliacao(conciliacao.value.id)
      : [];
    sucesso(texto);
  }

  async function vincular(transacaoId: string, sugestao: SugestaoConciliacaoDto): Promise<boolean> {
    const atual = conciliacao.value;
    if (!atual) return false;
    salvando.value = true;
    try {
      await financeiroGestaoService.vincularTransacao(atual.id, transacaoId, {
        contaReceberId: sugestao.contaReceberId,
        contaPagarId: sugestao.contaPagarId,
      });
      await atualizarApos('Lançamento vinculado.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function lancarDespesa(transacaoId: string, payload: LancarDespesaExtratoPayload): Promise<boolean> {
    const atual = conciliacao.value;
    if (!atual) return false;
    salvando.value = true;
    try {
      await financeiroGestaoService.lancarDespesaDoExtrato(atual.id, transacaoId, payload);
      await atualizarApos('Despesa lançada e vinculada.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function desvincular(transacaoId: string): Promise<boolean> {
    const atual = conciliacao.value;
    if (!atual) return false;
    salvando.value = true;
    try {
      await financeiroGestaoService.vincularTransacao(atual.id, transacaoId, {
        contaReceberId: null,
        contaPagarId: null,
      });
      await atualizarApos('Vínculo desfeito.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function confirmarFortes(): Promise<void> {
    const atual = conciliacao.value;
    if (!atual || fortes.value.length === 0) return;
    const quantidade = fortes.value.length;
    const confirmou = await messageService.confirmar({
      titulo: 'Confirmar sugestões fortes',
      mensagem: `${quantidade} lançamento(s) serão vinculados ao título sugerido. Nenhuma conta será baixada.`,
      textoConfirmar: 'Vincular',
      icone: 'question',
    });
    if (!confirmou) return;
    salvando.value = true;
    try {
      for (const s of fortes.value) {
        await financeiroGestaoService.vincularTransacao(atual.id, s.transacaoId, {
          contaReceberId: s.contaReceberId,
          contaPagarId: s.contaPagarId,
        });
      }
      await atualizarApos(quantidade === 1 ? '1 lançamento vinculado.' : `${quantidade} lançamentos vinculados.`);
    } catch (e) {
      erro(mensagem(e));
      await carregarUltima();
    } finally {
      salvando.value = false;
    }
  }

  function propor(): Promise<boolean> {
    const atual = conciliacao.value;
    if (!atual) return Promise.resolve(false);
    return executar(() => financeiroGestaoService.proporLancamentos(atual.id), 'Propostas geradas.');
  }

  return {
    conciliacao,
    historico,
    selecionar,
    sugestoes,
    sugestoesPorTransacao,
    fortes,
    carregando,
    salvando,
    carregarUltima,
    importarExtrato,
    buscarSugestoes,
    vincular,
    desvincular,
    lancarDespesa,
    confirmarFortes,
    propor,
  };
}
