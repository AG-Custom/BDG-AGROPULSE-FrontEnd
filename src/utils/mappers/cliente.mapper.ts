import {
  PAIS_PADRAO,
  TipoCliente,
  TipoEnderecoCliente,
  TipoPessoaCliente,
} from 'constants/enums';

import type {
  ClienteContatoDto,
  ClienteContatoFormModel,
  ClienteContatoPayload,
  ClienteDto,
  ClienteEnderecoDto,
  ClienteEnderecoFormModel,
  ClienteEnderecoPayload,
  ClienteFormModel,
  CriarClientePayload,
  EditarClientePayload,
} from 'types/dtos/cliente.dto';
import type { EnderecoDto } from 'types/dtos/unidade.dto';
import {
  apenasDigitos,
  formatarCep,
  formatarDocumento,
  formatarMoedaParaInput,
  formatarTelefone,
  parseMascaraMoeda,
} from 'utils/formatters';

export function criarClienteFormVazio(): ClienteFormModel {
  return {
    tipoPessoa: TipoPessoaCliente.PessoaJuridica,
    tipoCliente: TipoCliente.Balcao,
    nomeRazao: '',
    nomeFantasia: '',
    documento: '',
    telefone: '',
    email: '',
    dataNascimento: '',
    dataFundacao: '',
    prazoRecompra: '',
    limiteCredito: '',
    vendedorUsuarioId: null,
    recebeWhatsApp: true,
  };
}

export function clienteDtoParaForm(dto: ClienteDto): ClienteFormModel {
  return {
    tipoPessoa: dto.tipoPessoa,
    tipoCliente: dto.tipoCliente,
    nomeRazao: dto.nomeRazao,
    nomeFantasia: dto.nomeFantasia ?? '',
    documento: formatarDocumento(dto.tipoPessoa, dto.documento),
    telefone: formatarTelefone(dto.telefone ?? ''),
    email: dto.email ?? '',
    dataNascimento: dto.dataNascimento ?? '',
    dataFundacao: dto.dataFundacao ?? '',
    prazoRecompra: dto.prazoRecompra !== null ? String(dto.prazoRecompra) : '',
    limiteCredito: formatarMoedaParaInput(dto.limiteCredito),
    vendedorUsuarioId: dto.vendedorUsuarioId,
    recebeWhatsApp: dto.recebeWhatsApp ?? true,
  };
}

function parseNumeroOpcional(valor: string): number | null {
  const texto = valor.trim();
  if (!texto) {
    return null;
  }

  const numero = Number(texto.replace(',', '.'));
  return Number.isFinite(numero) ? numero : null;
}

function montarPayloadBase(form: ClienteFormModel): CriarClientePayload {
  const ehPf = form.tipoPessoa === TipoPessoaCliente.PessoaFisica;

  return {
    tipoPessoa: form.tipoPessoa,
    tipoCliente: form.tipoCliente,
    grupoComercial: null,
    nomeRazao: form.nomeRazao.trim(),
    nomeFantasia: ehPf ? null : form.nomeFantasia.trim() || null,
    documento: apenasDigitos(form.documento),
    telefone: apenasDigitos(form.telefone) || null,
    email: form.email.trim() || null,
    dataNascimento: ehPf ? form.dataNascimento.trim() || null : null,
    dataFundacao: ehPf ? null : form.dataFundacao.trim() || null,
    prazoRecompra: parseNumeroOpcional(form.prazoRecompra),
    limiteCredito: parseMascaraMoeda(form.limiteCredito),
    vendedorUsuarioId: form.vendedorUsuarioId,
    recebeWhatsApp: form.recebeWhatsApp,
  };
}

export function formParaCriarPayload(form: ClienteFormModel): CriarClientePayload {
  return montarPayloadBase(form);
}

export function formParaEditarPayload(form: ClienteFormModel): EditarClientePayload {
  return montarPayloadBase(form);
}

export function criarContatoFormVazio(): ClienteContatoFormModel {
  return {
    nome: '',
    email: '',
    telefone: '',
    cargo: '',
    principal: false,
  };
}

export function contatoDtoParaForm(dto: ClienteContatoDto): ClienteContatoFormModel {
  return {
    nome: dto.nome,
    email: dto.email,
    telefone: formatarTelefone(dto.telefone),
    cargo: dto.cargo ?? '',
    principal: dto.principal,
  };
}

export function formParaContatoPayload(form: ClienteContatoFormModel): ClienteContatoPayload {
  return {
    nome: form.nome.trim(),
    email: form.email.trim(),
    telefone: apenasDigitos(form.telefone),
    cargo: form.cargo.trim() || null,
    principal: form.principal,
  };
}

export function criarEnderecoFormVazio(): ClienteEnderecoFormModel {
  return {
    tipo: TipoEnderecoCliente.Cobranca,
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    cep: '',
    complemento: '',
    latitude: '',
    longitude: '',
  };
}

export function enderecoDtoParaForm(dto: ClienteEnderecoDto): ClienteEnderecoFormModel {
  return {
    tipo: dto.tipo,
    logradouro: dto.endereco.logradouro,
    numero: dto.endereco.numero,
    bairro: dto.endereco.bairro,
    cidade: dto.endereco.cidade,
    estado: dto.endereco.estado,
    cep: formatarCep(dto.endereco.cep),
    complemento: dto.endereco.complemento ?? '',
    latitude: dto.latitude !== null ? String(dto.latitude) : '',
    longitude: dto.longitude !== null ? String(dto.longitude) : '',
  };
}

function montarEndereco(form: ClienteEnderecoFormModel): EnderecoDto {
  return {
    logradouro: form.logradouro.trim(),
    numero: form.numero.trim(),
    bairro: form.bairro.trim(),
    cidade: form.cidade.trim(),
    estado: form.estado.trim().toUpperCase(),
    cep: apenasDigitos(form.cep),
    pais: PAIS_PADRAO,
    complemento: form.complemento.trim() || null,
  };
}

function parseCoordenada(valor: string): number | null {
  const texto = valor.trim();
  if (!texto) {
    return null;
  }

  const numero = Number(texto.replace(',', '.'));
  return Number.isFinite(numero) ? numero : null;
}

export function formParaEnderecoPayload(form: ClienteEnderecoFormModel): ClienteEnderecoPayload {
  return {
    tipo: form.tipo,
    endereco: montarEndereco(form),
    latitude: parseCoordenada(form.latitude),
    longitude: parseCoordenada(form.longitude),
  };
}
