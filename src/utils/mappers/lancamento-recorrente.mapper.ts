import type { FormaPagamentoValor } from 'constants/enums';
import type {
  LancamentoRecorrenteDto,
  LancamentoRecorrenteFormModel,
  SalvarLancamentoRecorrentePayload,
} from 'types/dtos/financeiro.dto';
import { dataLocalIso, formatarMoedaParaInput, parseMascaraMoedaObrigatorio } from 'utils/formatters';

export function criarRecorrenteFormVazio(): LancamentoRecorrenteFormModel {
  const hoje = new Date();
  const inicioMes = dataLocalIso(new Date(hoje.getFullYear(), hoje.getMonth(), 1));
  return {
    descricao: '',
    valor: '',
    diaVencimento: '10',
    vigenciaInicio: inicioMes,
    vigenciaFim: '',
    fornecedorId: '',
    centroCustoId: '',
    formaPagamento: '',
    custoFixo: true,
  };
}

export function recorrenteParaForm(dto: LancamentoRecorrenteDto): LancamentoRecorrenteFormModel {
  return {
    descricao: dto.descricao,
    valor: formatarMoedaParaInput(dto.valor),
    diaVencimento: String(dto.diaVencimento),
    vigenciaInicio: dto.vigenciaInicio.slice(0, 10),
    vigenciaFim: dto.vigenciaFim?.slice(0, 10) ?? '',
    fornecedorId: dto.fornecedorId ?? '',
    centroCustoId: dto.centroCustoId ?? '',
    formaPagamento: dto.formaPagamento ?? '',
    custoFixo: dto.custoFixo,
  };
}

export function formParaRecorrentePayload(form: LancamentoRecorrenteFormModel): SalvarLancamentoRecorrentePayload {
  return {
    descricao: form.descricao.trim(),
    valor: parseMascaraMoedaObrigatorio(form.valor),
    diaVencimento: Number(form.diaVencimento),
    vigenciaInicio: form.vigenciaInicio,
    vigenciaFim: form.vigenciaFim || null,
    fornecedorId: form.fornecedorId || null,
    centroCustoId: form.centroCustoId || null,
    formaPagamento: (form.formaPagamento || null) as FormaPagamentoValor | null,
    custoFixo: form.custoFixo,
  };
}
