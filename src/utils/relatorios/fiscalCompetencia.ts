import type { RelatorioFiscalCompetenciaParams } from 'types/dtos/relatorios/fiscal.dto';

export interface FiltroCompetenciaFiscal {
  competenciaInicio: string;
  competenciaFim: string;
}

function competenciaIso(data: Date): string {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  return `${data.getFullYear()}-${mes}`;
}

export function filtroCompetenciaPadrao(meses = 3, hoje = new Date()): FiltroCompetenciaFiscal {
  const inicio = new Date(hoje.getFullYear(), hoje.getMonth() - (meses - 1), 1);
  return {
    competenciaInicio: competenciaIso(inicio),
    competenciaFim: competenciaIso(hoje),
  };
}

export function filtroCompetenciaParaParams(
  filtro: FiltroCompetenciaFiscal,
): RelatorioFiscalCompetenciaParams {
  return {
    competenciaInicio: filtro.competenciaInicio || undefined,
    competenciaFim: filtro.competenciaFim || undefined,
  };
}

export function rotuloCompetencia(competencia: string): string {
  const [ano, mes] = competencia.split('-');
  return ano && mes ? `${mes}/${ano}` : competencia;
}

export function nomeArquivoFiscal(base: string, formato: string): string {
  return `${base}.${formato === 'excel' ? 'xlsx' : 'pdf'}`;
}
