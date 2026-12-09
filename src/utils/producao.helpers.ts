import type { OrdemProducaoDto } from 'types/dtos/producao.dto';
import { formatarData } from 'utils/formatters';
import { rotuloStatus } from 'utils/status-badge';

export function rotuloOrdemProducao(
  ordem: Pick<OrdemProducaoDto, 'dataPrevista' | 'status'>,
  nomeProduto: string,
): string {
  const partes = [nomeProduto];
  if (ordem.dataPrevista) partes.push(`prevista ${formatarData(ordem.dataPrevista)}`);
  partes.push(rotuloStatus(ordem.status));
  return partes.join(' · ');
}
