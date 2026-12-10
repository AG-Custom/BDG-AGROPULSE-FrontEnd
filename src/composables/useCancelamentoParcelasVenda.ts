import { useNotificacao } from 'composables/useNotificacao';
import { useTratarErroFormulario } from 'composables/useTratarErroFormulario';
import { messageService } from 'services/message.service';
import { financeiroService } from 'services/financeiro.service';
import type { CancelamentoParcelasVendaDto, ContaReceberGrupoDto } from 'types/dtos/financeiro.dto';
import { descreverVendaReceber } from 'utils/contas-receber-venda';
import { ref } from 'vue';

function plural(quantidade: number, singular: string, varias: string): string {
  return `${quantidade} ${quantidade === 1 ? singular : varias}`;
}

function resumoNaoCanceladas(resultado: CancelamentoParcelasVendaDto): string {
  const porMotivo = new Map<string, number[]>();
  for (const item of resultado.naoCanceladas) {
    porMotivo.set(item.motivo, [...(porMotivo.get(item.motivo) ?? []), item.parcela]);
  }
  return [...porMotivo.entries()]
    .map(([motivo, parcelas]) => `Parcelas ${parcelas.sort((a, b) => a - b).join(', ')}: ${motivo}`)
    .join(' ');
}

export function useCancelamentoParcelasVenda() {
  const cancelando = ref(false);
  const { sucesso, erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function cancelarParcelas(grupo: ContaReceberGrupoDto): Promise<boolean> {
    if (!grupo.origem || !grupo.vendaId) return false;

    const confirmou = await messageService.confirmar({
      titulo: 'Cancelar parcelas em aberto',
      mensagem: `As parcelas em aberto (${descreverVendaReceber(grupo)}) serão canceladas e os boletos registrados no banco serão baixados. Parcelas pagas não mudam.`,
      textoConfirmar: 'Cancelar parcelas',
      textoCancelar: 'Voltar',
      icone: 'warning',
    });
    if (!confirmou) return false;

    cancelando.value = true;
    try {
      const resultado = await financeiroService.cancelarParcelasVenda(grupo.origem, grupo.vendaId);
      if (resultado.canceladas > 0) {
        const boletos = resultado.boletosBaixados > 0
          ? ` e ${plural(resultado.boletosBaixados, 'boleto baixado', 'boletos baixados')} no banco`
          : '';
        sucesso(`${plural(resultado.canceladas, 'parcela cancelada', 'parcelas canceladas')}${boletos}.`);
      }
      if (resultado.naoCanceladas.length > 0) {
        erro(resumoNaoCanceladas(resultado));
      }
      return resultado.canceladas > 0;
    } catch (e) {
      erro(mensagem(e));
      return false;
    } finally {
      cancelando.value = false;
    }
  }

  return { cancelando, cancelarParcelas };
}
