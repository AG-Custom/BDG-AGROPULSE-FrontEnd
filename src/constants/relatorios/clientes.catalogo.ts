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
];
