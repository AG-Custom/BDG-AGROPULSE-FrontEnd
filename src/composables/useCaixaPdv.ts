import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { caixaPdvService } from 'services/caixa-pdv.service';
import type {
  FecharCaixaPayload,
  LancamentoCaixaPayload,
  ListarSessoesCaixaParams,
  ResumoCaixaDto,
  SessaoCaixaDto,
} from 'types/dtos/caixa-pdv.dto';
import { formatarMoeda } from 'utils/formatters';
import { ref } from 'vue';

export function useCaixaPdv() {
  const caixa = ref<ResumoCaixaDto | null>(null);
  const sessoes = ref<SessaoCaixaDto[]>([]);
  const carregando = ref(false);
  const salvando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(): Promise<void> {
    carregando.value = true;

    try {
      caixa.value = await caixaPdvService.obterAtual();
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function executar(
    acao: () => Promise<ResumoCaixaDto | null>,
    mensagemSucesso: string,
  ): Promise<boolean> {
    salvando.value = true;

    try {
      caixa.value = await acao();
      sucesso(mensagemSucesso);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  function abrir(saldoInicial: number): Promise<boolean> {
    return executar(() => caixaPdvService.abrir(saldoInicial), 'Caixa aberto.');
  }

  function suprimento(payload: LancamentoCaixaPayload): Promise<boolean> {
    return executar(() => caixaPdvService.suprimento(payload), 'Suprimento registrado.');
  }

  function sangria(payload: LancamentoCaixaPayload): Promise<boolean> {
    return executar(() => caixaPdvService.sangria(payload), 'Sangria registrada.');
  }

  async function fechar(payload: FecharCaixaPayload): Promise<boolean> {
    salvando.value = true;

    try {
      const resumo = await caixaPdvService.fechar(payload);
      const diferenca = resumo.sessao.diferenca ?? 0;
      sucesso(
        diferenca === 0
          ? 'Caixa fechado sem diferença.'
          : `Caixa fechado com diferença de ${formatarMoeda(diferenca)}.`,
      );
      caixa.value = null;
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function carregarSessoes(params?: ListarSessoesCaixaParams): Promise<void> {
    carregando.value = true;

    try {
      sessoes.value = await caixaPdvService.listarSessoes(params);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function obterSessao(id: string): Promise<void> {
    carregando.value = true;

    try {
      caixa.value = await caixaPdvService.obterSessao(id);
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  return {
    caixa,
    sessoes,
    carregando,
    salvando,
    carregar,
    abrir,
    suprimento,
    sangria,
    fechar,
    carregarSessoes,
    obterSessao,
  };
}
