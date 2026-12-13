import { Permissoes } from 'constants/permissoes';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_CLIENTES: RelatorioCatalogoItem[] = [
  {
    id: 'crm-carteira',
    titulo: 'Carteira de Clientes',
    descricao:
      'Carteira por vendedor, perfil e situação comercial do cliente.',
    icon: 'people',
    routeName: 'crm-carteira',
    categoria: RelatorioCategoria.Clientes,
    permissao: Permissoes.Crm.Visualizar,
  },
  {
    id: 'crm-credito',
    titulo: 'Crédito de Clientes',
    descricao:
      'Limites, utilização e análises de crédito dos clientes.',
    icon: 'credit_score',
    routeName: 'crm-credito',
    categoria: RelatorioCategoria.Clientes,
    permissao: Permissoes.Crm.Visualizar,
  },
  {
    id: 'cobranca-credito',
    titulo: 'Cobrança e Crédito (Aging e Carteira)',
    descricao:
      'Aging da carteira, risco, score e acompanhamento da cobrança ativa.',
    icon: 'request_quote',
    routeName: 'cobranca-credito',
    categoria: RelatorioCategoria.Clientes,
    permissao: Permissoes.CobrancaCredito.Visualizar,
  },
  {
    id: 'clientes-visitas-rtv',
    titulo: 'Visitas planejadas x realizadas por RTV',
    descricao:
      'Agendadas, realizadas, canceladas e atrasadas por vendedor, com % de realização.',
    icon: 'event_available',
    routeName: 'relatorio-clientes-visitas-rtv',
    categoria: RelatorioCategoria.Clientes,
  },
  {
    id: 'clientes-aniversariantes',
    titulo: 'Aniversariantes',
    descricao:
      'Clientes que fazem aniversário no mês ou nos próximos dias, com contato e vendedor.',
    icon: 'cake',
    routeName: 'relatorio-clientes-aniversariantes',
    categoria: RelatorioCategoria.Clientes,
  },
  {
    id: 'clientes-em-risco',
    titulo: 'Clientes em risco de perda',
    descricao:
      'Sem compra recente, queda de compras ou sem visita, com nível de risco.',
    icon: 'warning_amber',
    routeName: 'relatorio-clientes-em-risco',
    categoria: RelatorioCategoria.Clientes,
  },
  {
    id: 'clientes-campanha-tabela',
    titulo: 'Resultado de campanha por tabela de preço',
    descricao:
      'Pedidos, receita, ticket médio e top produtos de uma tabela, comparados ao período anterior.',
    icon: 'sell',
    routeName: 'relatorio-clientes-campanha-tabela',
    categoria: RelatorioCategoria.Clientes,
  },
];
