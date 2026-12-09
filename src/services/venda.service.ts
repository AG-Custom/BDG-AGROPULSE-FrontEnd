import { api } from 'services/api';
import type { ListarVendasParams, VendaConsolidadaDto } from 'types/dtos/pedido-venda.dto';

export const vendaService = {
  listar(params?: ListarVendasParams): Promise<VendaConsolidadaDto[]> {
    return api.get<VendaConsolidadaDto[]>('/vendas', { params }).then((r) => r.data);
  },
};
