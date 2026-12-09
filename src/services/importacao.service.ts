import { api } from 'boot/axios';
import type { ImportacaoTipo, ResultadoImportacaoDto } from 'types/dtos/importacao.dto';

export const importacaoService = {
  importar(tipo: ImportacaoTipo, arquivo: File): Promise<ResultadoImportacaoDto> {
    const formData = new FormData();
    formData.append('arquivo', arquivo);

    return api
      .post<ResultadoImportacaoDto>(`/importacao/${tipo}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  },

  baixarModelo(tipo: ImportacaoTipo): Promise<Blob> {
    return api
      .get<Blob>(`/importacao/${tipo}/modelo`, { responseType: 'blob' })
      .then((r) => r.data);
  },
};
