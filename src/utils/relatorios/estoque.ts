import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import type {
  FaixaProdutoParado,
  SituacaoCoberturaEstoque,
} from 'types/dtos/relatorios/estoque.dto';

export type VarianteBadge = 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent';

const SITUACAO_COBERTURA: Record<SituacaoCoberturaEstoque, { rotulo: string; variante: VarianteBadge }> = {
  Ruptura: { rotulo: 'Ruptura', variante: 'error' },
  Critica: { rotulo: 'Crítica', variante: 'warning' },
  Adequada: { rotulo: 'Adequada', variante: 'success' },
  Excesso: { rotulo: 'Excesso', variante: 'info' },
  SemGiro: { rotulo: 'Sem giro', variante: 'default' },
};

const FAIXA_PARADO: Record<FaixaProdutoParado, { rotulo: string; variante: VarianteBadge }> = {
  Ate180Dias: { rotulo: 'Até 180 dias', variante: 'warning' },
  De181a365Dias: { rotulo: '181 a 365 dias', variante: 'error' },
  Acima365Dias: { rotulo: 'Acima de 365 dias', variante: 'error' },
};

export function rotuloSituacaoCobertura(situacao: SituacaoCoberturaEstoque): string {
  return SITUACAO_COBERTURA[situacao].rotulo;
}

export function varianteSituacaoCobertura(situacao: SituacaoCoberturaEstoque): VarianteBadge {
  return SITUACAO_COBERTURA[situacao].variante;
}

export function rotuloFaixaParado(faixa: FaixaProdutoParado): string {
  return FAIXA_PARADO[faixa].rotulo;
}

export function varianteFaixaParado(faixa: FaixaProdutoParado): VarianteBadge {
  return FAIXA_PARADO[faixa].variante;
}

export function varianteAcuracidade(percentual: number | null): VarianteBadge {
  if (percentual === null) {
    return 'default';
  }
  if (percentual >= 98) {
    return 'success';
  }
  return percentual >= 90 ? 'warning' : 'error';
}

export function moedaOuTraco(valor: number | null | undefined): string {
  return valor === null || valor === undefined ? '—' : formatarMoeda(valor);
}

export function decimalOuTraco(valor: number | null | undefined, casas = 2): string {
  return valor === null || valor === undefined ? '—' : formatarDecimal(valor, casas);
}
