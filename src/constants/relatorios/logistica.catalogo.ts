import { Permissoes } from 'constants/permissoes';
import {
  RelatorioCategoria,
  type RelatorioCatalogoItem,
} from './tipos';

export const RELATORIOS_LOGISTICA: RelatorioCatalogoItem[] = [
  {
    id: 'logistica-custos',
    titulo: 'Custo de Logística',
    descricao:
      'Custos de frete, frota e abastecimento por carga e período.',
    icon: 'local_shipping',
    routeName: 'logistica-custos',
    categoria: RelatorioCategoria.Logistica,
    permissao: Permissoes.Logistica.Visualizar,
  },
];
