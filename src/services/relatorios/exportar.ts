import type { ExportacaoFormatoValor } from 'constants/enums';
import { api } from 'services/api';

export function exportarBlob(
  path: string,
  formato: ExportacaoFormatoValor,
  params?: Record<string, unknown>,
): Promise<Blob> {
  return api
    .get<Blob>(path, {
      params: { ...params, exportar: formato },
      responseType: 'blob',
    })
    .then((r) => r.data);
}
