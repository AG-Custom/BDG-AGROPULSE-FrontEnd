import {
  FormaPagamentoOpcoes,
  TipoMovimentoCaixa,
  type FormaPagamentoValor,
  type TipoMovimentoCaixaValor,
} from 'constants/enums';

const ROTULOS_TIPO: Record<TipoMovimentoCaixaValor, string> = {
  [TipoMovimentoCaixa.Suprimento]: 'Suprimento',
  [TipoMovimentoCaixa.Sangria]: 'Sangria',
  [TipoMovimentoCaixa.Venda]: 'Venda',
  [TipoMovimentoCaixa.CancelamentoVenda]: 'Cancelamento de venda',
};

export function rotuloTipoMovimentoCaixa(tipo: TipoMovimentoCaixaValor): string {
  return ROTULOS_TIPO[tipo] ?? tipo;
}

export function rotuloFormaCaixa(forma: FormaPagamentoValor | null): string {
  if (!forma) {
    return 'A prazo';
  }

  return FormaPagamentoOpcoes.find((o) => o.value === forma)?.label ?? forma;
}

export function movimentoCaixaReduzSaldo(tipo: TipoMovimentoCaixaValor): boolean {
  return tipo === TipoMovimentoCaixa.Sangria || tipo === TipoMovimentoCaixa.CancelamentoVenda;
}
