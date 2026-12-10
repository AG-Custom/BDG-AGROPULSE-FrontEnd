import { FormaPagamento } from 'constants/enums';
import type {
  CriarPedidoVendaPayload,
  EditarPedidoVendaPayload,
  PedidoVendaDto,
  PedidoVendaFormModel,
  PedidoVendaItemFormModel,
} from 'types/dtos/pedido-venda.dto';
import { formatarMoedaParaInput, parseMascaraMoeda } from 'utils/formatters';

function parseNumeroObrigatorio(valor: string): number {
  return Number(valor.replace(',', '.'));
}

function parseNumeroOpcional(valor: string): number {
  const texto = valor.trim();

  if (!texto) {
    return 0;
  }

  return Number(texto.replace(',', '.'));
}

function parsePrecoOpcional(valor: string): number | undefined {
  const numero = parseMascaraMoeda(valor);
  return numero !== null && numero > 0 ? numero : undefined;
}

let chaveSequencia = 0;

export function criarChaveItem(): string {
  chaveSequencia += 1;
  return `item-${chaveSequencia}-${Date.now()}`;
}

export function criarItemFormVazio(): PedidoVendaItemFormModel {
  return {
    chave: criarChaveItem(),
    produtoId: '',
    quantidade: '',
    precoUnitario: '',
    descontoPercentual: '0',
  };
}

export function criarPedidoVendaFormVazio(): PedidoVendaFormModel {
  return {
    clienteId: '',
    vendedorUsuarioId: '',
    formaPagamento: '',
    numeroParcelas: '1',
    observacao: '',
    tabelaPrecoId: '',
    contratoId: '',
    itens: [],
  };
}

export function pedidoDtoParaForm(dto: PedidoVendaDto): PedidoVendaFormModel {
  return {
    clienteId: dto.clienteId,
    vendedorUsuarioId: dto.vendedorUsuarioId,
    formaPagamento: dto.formaPagamento,
    numeroParcelas: String(dto.numeroParcelas || 1),
    observacao: dto.observacao ?? '',
    tabelaPrecoId: dto.tabelaPrecoId ?? '',
    contratoId: dto.contratoId ?? '',
    itens: dto.itens.map((item) => ({
      chave: item.id,
      produtoId: item.produtoId,
      quantidade: String(item.quantidade),
      precoUnitario: formatarMoedaParaInput(item.precoUnitario),
      descontoPercentual: String(item.descontoPercentual ?? 0),
    })),
  };
}

export function formParaCriarPayload(form: PedidoVendaFormModel): CriarPedidoVendaPayload {
  return {
    clienteId: form.clienteId,
    vendedorUsuarioId: form.vendedorUsuarioId || null,
    formaPagamento: form.formaPagamento as CriarPedidoVendaPayload['formaPagamento'],
    numeroParcelas: form.formaPagamento === FormaPagamento.Boleto ? Number(form.numeroParcelas) || 1 : null,
    observacao: form.observacao.trim() || null,
    tabelaPrecoId: form.tabelaPrecoId || null,
    contratoId: form.contratoId || null,
    itens: form.itens.map((item) => ({
      produtoId: item.produtoId,
      quantidade: parseNumeroObrigatorio(item.quantidade),
      precoUnitario: parsePrecoOpcional(item.precoUnitario) ?? null,
      descontoPercentual: parseNumeroOpcional(item.descontoPercentual),
    })),
  };
}

export function formParaEditarPayload(form: PedidoVendaFormModel): EditarPedidoVendaPayload {
  return formParaCriarPayload(form);
}

export function subtotalItem(item: PedidoVendaItemFormModel): number {
  const quantidade = Number(item.quantidade.replace(',', '.'));
  const preco = parseMascaraMoeda(item.precoUnitario) ?? 0;
  const desconto = parseNumeroOpcional(item.descontoPercentual);

  if (Number.isNaN(quantidade) || Number.isNaN(preco) || Number.isNaN(desconto)) {
    return 0;
  }

  return quantidade * preco * (1 - desconto / 100);
}

export function totalPedidoPreview(itens: PedidoVendaItemFormModel[]): number {
  return itens.reduce((acc, item) => acc + subtotalItem(item), 0);
}
