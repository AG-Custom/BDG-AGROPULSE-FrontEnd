import type { ParamsPeriodoRelatorio } from 'utils/relatorios';

export type StatusVisitaRelatorio = 'Agendada' | 'Realizada' | 'Cancelada';
export type NivelRiscoCliente = 'Medio' | 'Alto';
export type MotivoRiscoCliente = 'SemCompraRecente' | 'QuedaDeCompra' | 'SemVisitaRecente';

export interface VisitasPlanejadasRealizadasParams extends ParamsPeriodoRelatorio {
  vendedorUsuarioId?: string;
  clienteId?: string;
  detalhar?: boolean;
}

export interface VisitasVendedorDto {
  vendedorUsuarioId: string | null;
  vendedorNome: string | null;
  agendadas: number;
  realizadas: number;
  canceladas: number;
  atrasadas: number;
  planejadas: number;
  percentualRealizacao: number;
}

export interface VisitaDetalheDto {
  id: string;
  vendedorUsuarioId: string | null;
  vendedorNome: string | null;
  clienteId: string | null;
  clienteNome: string | null;
  dataVisita: string;
  status: StatusVisitaRelatorio;
  atrasada: boolean;
  diasAtraso: number;
}

export interface VisitasPlanejadasRealizadasDto {
  de: string;
  ate: string;
  total: VisitasVendedorDto;
  vendedores: VisitasVendedorDto[];
  detalhes: VisitaDetalheDto[];
}

export interface AniversariantesParams {
  mes?: number;
  dias?: number;
  vendedorUsuarioId?: string;
}

export interface AniversarianteDto {
  clienteId: string;
  nome: string;
  dataNascimento: string;
  dataAniversario: string;
  idade: number;
  vendedorUsuarioId: string | null;
  vendedorNome: string | null;
  telefone: string | null;
  email: string | null;
}

export interface ClientesEmRiscoParams {
  diasSemCompra?: number;
  quedaPercentual?: number;
  janelaDias?: number;
  diasSemVisita?: number;
  vendedorUsuarioId?: string;
}

export interface ClienteRiscoDto {
  clienteId: string;
  clienteNome: string;
  vendedorUsuarioId: string | null;
  vendedorNome: string | null;
  ultimaCompra: string;
  diasSemCompra: number;
  valorJanelaAtual: number;
  valorJanelaAnterior: number;
  variacaoPercentual: number | null;
  ultimaVisita: string | null;
  diasSemVisita: number | null;
  motivos: MotivoRiscoCliente[];
  nivel: NivelRiscoCliente;
}

export interface ResultadoCampanhaParams extends ParamsPeriodoRelatorio {
  tabelaPrecoId: string;
  topProdutos?: number;
}

export interface CampanhaProdutoDto {
  produtoId: string;
  codigo: string | null;
  descricao: string | null;
  quantidade: number;
  receita: number;
  custo: number | null;
  margemPercentual: number | null;
}

export interface CampanhaTabelaPrecoDto {
  tabelaPrecoId: string;
  tabelaNome: string;
  de: string;
  ate: string;
  quantidadePedidos: number;
  clientesDistintos: number;
  receita: number;
  ticketMedio: number;
  custo: number | null;
  lucro: number | null;
  margemPercentual: number | null;
  topProdutos: CampanhaProdutoDto[];
  anteriorDe: string;
  anteriorAte: string;
  receitaAnteriorMesmosProdutos: number;
  variacaoPercentual: number | null;
  verCustos: boolean;
}
