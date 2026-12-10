import { ExportacaoFormato, FormaPagamento, type ExportacaoFormatoValor } from 'constants/enums';
import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { messageService } from 'services/message.service';
import { financeiroService } from 'services/financeiro.service';
import type {
  BaixarContaReceberPayload,
  ContaReceberDto,
  ListarContasReceberParams,
  NovoTituloPayload,
} from 'types/dtos/financeiro.dto';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export interface UseContasReceberOpcoes {
  aoAlterar?: () => Promise<void>;
}

export function useContasReceber(opcoes: UseContasReceberOpcoes = {}) {
  const contas = ref<ContaReceberDto[]>([]);
  const carregando = ref(false);
  const salvando = ref(false);
  const exportando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: ListarContasReceberParams): Promise<void> {
    carregando.value = true;

    try {
      contas.value = await financeiroService.listarContasReceber(params);
    } catch (e) {
      erro(mensagem(e));
      contas.value = [];
    } finally {
      carregando.value = false;
    }
  }

  async function recarregar(params?: ListarContasReceberParams): Promise<void> {
    if (opcoes.aoAlterar) {
      await opcoes.aoAlterar();
      return;
    }
    await carregar(params);
  }

  async function baixar(
    id: string,
    payload: BaixarContaReceberPayload,
    paramsRecarregar?: ListarContasReceberParams,
  ): Promise<boolean> {
    salvando.value = true;

    try {
      await financeiroService.baixarContaReceber(id, payload);
      sucesso('Baixa registrada com sucesso.');
      await recarregar(paramsRecarregar);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function estornarBaixa(
    item: ContaReceberDto,
    paramsRecarregar?: ListarContasReceberParams,
  ): Promise<boolean> {
    const motivo = await messageService.confirmarComJustificativa({
      titulo: 'Estornar baixa',
      mensagem: 'O título volta para "Aberta" e todas as baixas registradas nele são desfeitas. Informe o motivo.',
      textoConfirmar: 'Estornar baixa',
      textoCancelar: 'Voltar',
      minimoCaracteres: 5,
      maximoCaracteres: 500,
      placeholder: 'Ex.: pagamento lançado no título errado',
    });

    if (!motivo) {
      return false;
    }

    salvando.value = true;

    try {
      await financeiroService.estornarBaixaContaReceber(item.id, { motivo });
      sucesso('Baixa estornada. O título voltou para aberto.');
      await recarregar(paramsRecarregar);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function cancelar(
    item: ContaReceberDto,
    paramsRecarregar?: ListarContasReceberParams,
  ): Promise<boolean> {
    const confirmou = await messageService.confirmar({
      titulo: 'Cancelar conta a receber',
      mensagem: 'Deseja cancelar este título?',
      textoConfirmar: 'Cancelar título',
      icone: 'warning',
    });

    if (!confirmou) {
      return false;
    }

    salvando.value = true;

    try {
      await financeiroService.cancelarContaReceber(item.id);
      sucesso('Conta cancelada.');
      await recarregar(paramsRecarregar);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function criar(
    dados: NovoTituloPayload,
    paramsRecarregar?: ListarContasReceberParams,
  ): Promise<boolean> {
    salvando.value = true;

    try {
      await financeiroService.criarContaReceber({
        clienteId: dados.pessoaId ?? '',
        parcela: 1,
        valor: dados.valor,
        vencimento: dados.vencimento,
        formaPagamento: dados.formaPagamento ?? FormaPagamento.Pix,
        descricao: dados.descricao,
        centroCustoId: dados.centroCustoId,
      });
      sucesso('Conta a receber lançada.');
      await recarregar(paramsRecarregar);
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function exportar(formato: ExportacaoFormatoValor, params?: ListarContasReceberParams): Promise<void> {
    exportando.value = true;

    try {
      const blob = await financeiroService.exportarContasReceber(formato, params);
      const extensao = formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf';
      baixarArquivo(blob, `contas-receber.${extensao}`);
      sucesso('Exportação concluída.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  function limpar(): void {
    contas.value = [];
  }

  return {
    contas,
    carregando,
    salvando,
    exportando,
    exportar,
    carregar,
    baixar,
    cancelar,
    criar,
    estornarBaixa,
    limpar,
  };
}
