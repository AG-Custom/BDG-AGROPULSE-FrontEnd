import { Permissoes } from 'constants/permissoes';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_FINANCEIRO: RelatorioCatalogoItem[] = [
  {
    id: 'fluxo-caixa',
    titulo: 'Fluxo de Caixa',
    descricao:
      'Visão diária, semanal e projetada de entradas e saídas no ciclo de safra.',
    icon: 'account_balance_wallet',
    routeName: 'relatorio-fluxo-caixa',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'contas',
    titulo: 'Contas a Pagar e a Receber',
    descricao:
      'Títulos em aberto, baixados e renegociados com totais e aging resumido.',
    icon: 'receipt_long',
    routeName: 'relatorio-contas',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'inadimplencia',
    titulo: 'Mapa de Inadimplência e Risco',
    descricao:
      'Atrasos por cliente, limite comprometido e risco para novas vendas.',
    icon: 'warning',
    routeName: 'relatorio-inadimplencia',
    categoria: RelatorioCategoria.Financeiro,
    exigeVerCustos: true,
  },
  {
    id: 'dre',
    titulo: 'DRE Gerencial',
    descricao:
      'Apuração do resultado da operação com custos, despesas e lucro líquido.',
    icon: 'summarize',
    routeName: 'relatorio-dre',
    categoria: RelatorioCategoria.Financeiro,
    exigeVerCustos: true,
  },
  {
    id: 'dre-centro-custo',
    titulo: 'DRE por Centro de Custo',
    descricao:
      'Receitas e despesas baixadas no mês por centro de custo (regime de caixa), com filtro por centro e seus filhos.',
    icon: 'account_tree',
    routeName: 'relatorio-dre-centro-custo',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'centro-custo',
    titulo: 'Despesas por Centro de Custo',
    descricao:
      'Rateio de gastos por frota, equipe técnica, logística e infraestrutura.',
    icon: 'account_tree',
    routeName: 'relatorio-centro-custo',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'cotacoes-moeda',
    titulo: 'Cotações e Exposição Cambial',
    descricao:
      'Cotações de moedas e exposição em operações em moeda estrangeira.',
    icon: 'currency_exchange',
    routeName: 'cotacoes-moeda',
    categoria: RelatorioCategoria.Financeiro,
    permissao: Permissoes.Financeiro.Visualizar,
  },
  {
    id: 'orcamento-financeiro',
    titulo: 'Orçamento Financeiro',
    descricao:
      'Orçado versus realizado por conta e centro de custo.',
    icon: 'savings',
    routeName: 'orcamento-financeiro',
    categoria: RelatorioCategoria.Financeiro,
    permissao: Permissoes.Financeiro.Visualizar,
  },
  {
    id: 'financeiro-aging-contas-pagar',
    titulo: 'Aging de Contas a Pagar',
    descricao:
      'Saldo a pagar por faixa de vencimento (a vencer e vencido) e por fornecedor.',
    icon: 'hourglass_bottom',
    routeName: 'relatorio-financeiro-aging-contas-pagar',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'financeiro-ciclo-financeiro',
    titulo: 'Ciclo Financeiro',
    descricao:
      'PMR, PMP, PME e descasamento entre recebimento e pagamento.',
    icon: 'autorenew',
    routeName: 'relatorio-financeiro-ciclo-financeiro',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'financeiro-recebimentos-forma',
    titulo: 'Recebimentos por Forma',
    descricao:
      'Baixas por boleto, Pix, cheque e outras formas, com barter e compensação.',
    icon: 'account_balance_wallet',
    routeName: 'relatorio-financeiro-recebimentos-forma',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'financeiro-curva-vencimentos',
    titulo: 'Curva de Vencimentos',
    descricao:
      'Concentração mensal de vencimentos a receber e a pagar, com picos de safra.',
    icon: 'stacked_line_chart',
    routeName: 'relatorio-financeiro-curva-vencimentos',
    categoria: RelatorioCategoria.Financeiro,
  },
  {
    id: 'financeiro-garantias-cprs',
    titulo: 'Garantias e CPRs',
    descricao:
      'Garantias de crédito e CPRs com valor, saldo e prazo para vencer.',
    icon: 'verified_user',
    routeName: 'relatorio-financeiro-garantias-cprs',
    categoria: RelatorioCategoria.Financeiro,
  },
];
