import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { financeiroService } from 'services/financeiro.service';
import { messageService } from 'services/message.service';
import type { LancamentoRecorrenteDto, LancamentoRecorrenteFormModel } from 'types/dtos/financeiro.dto';
import { formParaRecorrentePayload } from 'utils/mappers/lancamento-recorrente.mapper';
import { ref } from 'vue';

export function useLancamentosRecorrentes() {
  const recorrentes = ref<LancamentoRecorrenteDto[]>([]);
  const carregando = ref(false);
  const salvando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(): Promise<void> {
    carregando.value = true;
    try {
      recorrentes.value = await financeiroService.listarRecorrentes();
    } catch (e) {
      erro(mensagem(e));
      recorrentes.value = [];
    } finally {
      carregando.value = false;
    }
  }

  async function salvar(id: string | null, form: LancamentoRecorrenteFormModel): Promise<boolean> {
    salvando.value = true;
    try {
      const payload = formParaRecorrentePayload(form);
      if (id) await financeiroService.editarRecorrente(id, payload);
      else await financeiroService.criarRecorrente(payload);
      sucesso('Lançamento recorrente salvo.');
      await carregar();
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function alternarAtivo(item: LancamentoRecorrenteDto): Promise<void> {
    if (item.ativo) {
      const confirmou = await messageService.confirmar({
        titulo: 'Inativar lançamento recorrente',
        mensagem: 'Ele deixa de gerar contas a pagar nos próximos meses. As já geradas continuam.',
        textoConfirmar: 'Inativar',
        icone: 'warning',
      });
      if (!confirmou) return;
    }
    salvando.value = true;
    try {
      await financeiroService.definirRecorrenteAtivo(item.id, !item.ativo);
      sucesso(item.ativo ? 'Lançamento inativado.' : 'Lançamento ativado.');
      await carregar();
    } catch (e) {
      erro(mensagem(e));
    } finally {
      salvando.value = false;
    }
  }

  async function gerarMes(mes: number, ano: number): Promise<void> {
    salvando.value = true;
    try {
      const resultado = await financeiroService.gerarRecorrentes(mes, ano);
      const competencia = `${String(mes).padStart(2, '0')}/${ano}`;
      sucesso(
        resultado.geradas > 0
          ? `${resultado.geradas} conta(s) a pagar gerada(s) para ${competencia}.`
          : `Nada novo para ${competencia}: as contas do mês já foram geradas.`,
      );
    } catch (e) {
      erro(mensagem(e));
    } finally {
      salvando.value = false;
    }
  }

  return { recorrentes, carregando, salvando, carregar, salvar, alternarAtivo, gerarMes };
}
