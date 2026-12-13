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
  {
    id: 'logistica-pontualidade-entregas',
    titulo: 'Pontualidade de Entregas',
    descricao:
      'Romaneios entregues no prazo, com atraso e em atraso, com atraso médio em dias.',
    icon: 'schedule',
    routeName: 'relatorio-logistica-pontualidade-entregas',
    categoria: RelatorioCategoria.Logistica,
  },
  {
    id: 'logistica-custo-frete',
    titulo: 'Custo de Frete',
    descricao:
      'Frete por rota, cliente ou veículo, frete médio por entrega e % sobre o vendido.',
    icon: 'route',
    routeName: 'relatorio-logistica-custo-frete',
    categoria: RelatorioCategoria.Logistica,
  },
];
