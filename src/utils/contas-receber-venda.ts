import { OrigemVendaReceber } from 'constants/enums';
import type { ContaReceberGrupoDto } from 'types/dtos/financeiro.dto';

export function descreverVendaReceber(grupo: Pick<ContaReceberGrupoDto, 'origem' | 'numeroVenda'>): string {
  if (grupo.origem === OrigemVendaReceber.PedidoVenda) {
    return grupo.numeroVenda ? `Pedido nº ${grupo.numeroVenda}` : 'Pedido de venda';
  }
  if (grupo.origem === OrigemVendaReceber.Pdv) return 'Venda do PDV';
  return 'Título avulso';
}

export function ehGrupoDeVenda(grupo: ContaReceberGrupoDto): boolean {
  return grupo.origem !== null && grupo.vendaId !== null && grupo.quantidadeParcelas > 1;
}

export function resumoParcelasVenda(grupo: ContaReceberGrupoDto): string {
  const total = `${grupo.parcelasPagas}/${grupo.quantidadeParcelas} pagas`;
  return grupo.parcelasVencidas > 0 ? `${total} · ${grupo.parcelasVencidas} vencida(s)` : total;
}

export type AcaoContaReceber = 'visualizar' | 'baixar' | 'historico' | 'pix' | 'boleto' | 'estornar' | 'cancelar';

export function rotaVendaReceber(grupo: Pick<ContaReceberGrupoDto, 'origem' | 'vendaId'>) {
  return {
    name: 'contas-receber-venda',
    params: { origem: grupo.origem ?? '', vendaId: grupo.vendaId ?? '' },
  };
}
