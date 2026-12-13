import { Permissoes } from 'constants/permissoes';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_FISCAL: RelatorioCatalogoItem[] = [
  {
    id: 'fiscal-notas-fiscais',
    titulo: 'Notas Fiscais',
    descricao:
      'Notas emitidas por status, período e cliente.',
    icon: 'description',
    routeName: 'fiscal-notas-fiscais',
    categoria: RelatorioCategoria.Fiscal,
    permissao: Permissoes.Fiscal.Visualizar,
  },
  {
    id: 'fiscal-nfes-recebidas',
    titulo: 'NF-e Recebidas',
    descricao:
      'Notas de fornecedores recebidas e manifestação do destinatário.',
    icon: 'mark_email_unread',
    routeName: 'fiscal-nfes-recebidas',
    categoria: RelatorioCategoria.Fiscal,
    permissao: Permissoes.Fiscal.Visualizar,
  },
  {
    id: 'fiscal-inutilizacoes',
    titulo: 'Inutilizações',
    descricao:
      'Numerações inutilizadas por série e período.',
    icon: 'block',
    routeName: 'fiscal-inutilizacoes',
    categoria: RelatorioCategoria.Fiscal,
    permissao: Permissoes.Fiscal.Visualizar,
  },
  {
    id: 'fiscal-livro-fiscal',
    titulo: 'Livro Fiscal',
    descricao:
      'Registros de entradas e saídas para escrituração.',
    icon: 'menu_book',
    routeName: 'fiscal-livro-fiscal',
    categoria: RelatorioCategoria.Fiscal,
    permissao: Permissoes.Fiscal.Visualizar,
  },
  {
    id: 'fiscal-apuracao-icms',
    titulo: 'Apuração de ICMS',
    descricao:
      'Débitos, créditos e saldo do ICMS no período.',
    icon: 'calculate',
    routeName: 'fiscal-apuracao-icms',
    categoria: RelatorioCategoria.Fiscal,
    permissao: Permissoes.Fiscal.Visualizar,
  },
  {
    id: 'fiscal-obrigacoes',
    titulo: 'Obrigações Fiscais',
    descricao:
      'Obrigações acessórias, prazos e situação de entrega.',
    icon: 'fact_check',
    routeName: 'fiscal-obrigacoes',
    categoria: RelatorioCategoria.Fiscal,
    permissao: Permissoes.Fiscal.Visualizar,
  },
];
