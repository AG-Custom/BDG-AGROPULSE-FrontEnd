import type {
  DimensaoFreteLogistica,
  SituacaoPontualidadeEntrega,
} from 'types/dtos/relatorios/logistica.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';

type VarianteBadge = 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent';

const SITUACAO_ENTREGA: Record<
  SituacaoPontualidadeEntrega,
  { rotulo: string; variante: VarianteBadge }
> = {
  NoPrazo: { rotulo: 'No prazo', variante: 'success' },
  EntregueComAtraso: { rotulo: 'Entregue com atraso', variante: 'warning' },
  EmAtraso: { rotulo: 'Em atraso', variante: 'error' },
  AVencer: { rotulo: 'A vencer', variante: 'info' },
  Devolvida: { rotulo: 'Devolvida', variante: 'default' },
};

export const DIMENSOES_FRETE: { label: string; value: DimensaoFreteLogistica }[] = [
  { label: 'Rota (região)', value: 'Rota' },
  { label: 'Cliente', value: 'Cliente' },
  { label: 'Veículo', value: 'Veiculo' },
];

export function rotuloSituacaoEntrega(situacao: SituacaoPontualidadeEntrega): string {
  return SITUACAO_ENTREGA[situacao].rotulo;
}

export function varianteSituacaoEntrega(situacao: SituacaoPontualidadeEntrega): VarianteBadge {
  return SITUACAO_ENTREGA[situacao].variante;
}

export function rotuloDimensaoFrete(dimensao: DimensaoFreteLogistica): string {
  return DIMENSOES_FRETE.find((d) => d.value === dimensao)?.label ?? dimensao;
}

export function percentualOuTraco(valor: number | null | undefined): string {
  return valor === null || valor === undefined ? '—' : `${formatarDecimal(valor)}%`;
}

export function moedaOuTraco(valor: number | null | undefined): string {
  return valor === null || valor === undefined ? '—' : formatarMoeda(valor);
}
