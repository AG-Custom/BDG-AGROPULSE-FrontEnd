import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { ExportacaoFormato, type ExportacaoFormatoValor } from 'constants/enums';
import { estoqueService } from 'services/estoque.service';
import { messageService } from 'services/message.service';
import type {
  AjusteEstoqueFormModel,
  EntradaEstoqueFormModel,
  ListarMovimentacoesParams,
  MovimentacaoEstoqueDto,
  SaidaEstoqueFormModel,
} from 'types/dtos/estoque.dto';
import {
  formParaAjustePayload,
  formParaEntradaPayload,
  formParaSaidaPayload,
} from 'utils/mappers/estoque.mapper';
import { baixarArquivo } from 'utils/download';
import { ref } from 'vue';

export function useEstoqueMovimentacoes() {
  const movimentacoes = ref<MovimentacaoEstoqueDto[]>([]);
  const carregando = ref(false);
  const salvando = ref(false);
  const exportando = ref(false);
  const ultimosParams = ref<ListarMovimentacoesParams | undefined>();
  const total = ref(0);
  const pagina = ref(1);
  const tamanho = ref(25);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(params?: ListarMovimentacoesParams): Promise<void> {
    ultimosParams.value = params;
    carregando.value = true;

    try {
      const resposta = await estoqueService.listarMovimentacoes({
        ...params,
        pagina: pagina.value,
        tamanho: tamanho.value,
      });
      movimentacoes.value = resposta.itens;
      total.value = resposta.total;
    } catch (e) {
      erro(mensagem(e));
    } finally {
      carregando.value = false;
    }
  }

  async function exportar(
    formato: ExportacaoFormatoValor,
    params?: ListarMovimentacoesParams,
  ): Promise<void> {
    exportando.value = true;
    try {
      const blob = await estoqueService.exportarMovimentacoes(formato, params);
      baixarArquivo(blob, `movimentacoes-estoque.${formato === ExportacaoFormato.Excel ? 'xlsx' : 'pdf'}`);
      sucesso('Exportação concluída.');
    } catch (e) {
      erro(mensagem(e));
    } finally {
      exportando.value = false;
    }
  }

  async function irParaPagina(novaPagina: number, novoTamanho: number): Promise<void> {
    pagina.value = novaPagina;
    tamanho.value = novoTamanho;
    await carregar(ultimosParams.value);
  }

  async function recarregar(): Promise<void> {
    await carregar(ultimosParams.value);
  }

  async function registrarEntrada(form: EntradaEstoqueFormModel): Promise<boolean> {
    salvando.value = true;

    try {
      await estoqueService.registrarEntrada(formParaEntradaPayload(form));
      await recarregar();
      sucesso('Entrada de estoque registrada com sucesso.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function registrarSaida(form: SaidaEstoqueFormModel): Promise<boolean> {
    salvando.value = true;

    try {
      await estoqueService.registrarSaida(formParaSaidaPayload(form));
      await recarregar();
      sucesso('Saída de estoque registrada com sucesso.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function registrarAjuste(form: AjusteEstoqueFormModel): Promise<boolean> {
    salvando.value = true;

    try {
      await estoqueService.registrarAjuste(formParaAjustePayload(form));
      await recarregar();
      sucesso('Ajuste de estoque registrado com sucesso.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  async function estornar(item: MovimentacaoEstoqueDto): Promise<boolean> {
    const motivo = await messageService.confirmarComJustificativa({
      titulo: 'Estornar movimentação',
      mensagem:
        'Será lançado o movimento inverso no mesmo lote, desfazendo esta movimentação. Informe o motivo.',
      textoConfirmar: 'Estornar',
      textoCancelar: 'Voltar',
      minimoCaracteres: 5,
      maximoCaracteres: 500,
      placeholder: 'Ex.: quantidade digitada errada',
    });

    if (!motivo) {
      return false;
    }

    salvando.value = true;

    try {
      await estoqueService.estornarMovimentacao(item.id, { motivo });
      await recarregar();
      sucesso('Movimentação estornada.');
      return true;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      salvando.value = false;
    }
  }

  return {
    total,
    pagina,
    tamanho,
    irParaPagina,
    estornar,
    exportar,
    exportando,
    movimentacoes,
    carregando,
    salvando,
    carregar,
    registrarEntrada,
    registrarSaida,
    registrarAjuste,
  };
}
