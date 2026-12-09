import * as enums from 'constants/enums';

export type AgroBadgeVariant =
  | 'default'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'accent';

const LEGENDA: Record<Exclude<AgroBadgeVariant, 'default' | 'accent'>, readonly string[]> = {
  success: [
    'aberta', 'aberto', 'ativa', 'ativo', 'aprovada', 'aprovado', 'paga', 'pago', 'concluida', 'concluido',
    'entregue', 'emitida', 'confirmada', 'confirmado', 'liquidado', 'resolvida', 'realizada', 'recebido',
    'adimplente', 'operacional', 'disponivel', 'cumprido', 'compensado', 'ok', 'convertida', 'convertido',
    'aplicada', 'faturado', 'autorizado', 'regular', 'resgatada', 'cedida', 'vencedora', 'vinculado',
    'configurado', 'ajustado', 'normal', 'sim',
  ],
  info: [
    'emandamento', 'processando', 'emcotacao', 'emconferencia', 'emanalise', 'emrevisao', 'emrota',
    'enviada', 'enviado', 'encaminhado', 'separado', 'programado', 'planejada', 'agendada', 'registrado',
    'depositado', 'parcialmentepaga', 'parcialmenteentregue', 'recebidoparcial', 'emresposta', 'emcustodia',
    'emavaliacao', 'expedido', 'info', 'aprovadoressalvas',
  ],
  warning: [
    'pendente', 'aguardando', 'aguardandoaprovacao', 'aguardandopeca', 'pendenteestoque', 'pendenteconfirmacao',
    'simulada', 'pausada', 'proximo', 'ematraso', 'alerta', 'aviso', 'ocorrencia', 'gerado', 'resultadodesconhecido',
    'contingencia', 'manutencao', 'media', 'rascunhopendente', 'semcadastro',
  ],
  error: [
    'fechada', 'fechado', 'encerrada', 'encerrado', 'cancelada', 'cancelado', 'recusada', 'recusado',
    'rejeitada', 'rejeitado', 'reprovado', 'erro', 'expirada', 'expirado', 'estornada', 'estornado',
    'inadimplido', 'devolvido', 'critico', 'critica', 'bloqueante', 'alta', 'vencido', 'vencida', 'sucateado',
    'parado', 'descartada', 'inutilizada', 'nao',
  ],
};

const INDICE = new Map<string, AgroBadgeVariant>(
  (Object.entries(LEGENDA) as [AgroBadgeVariant, readonly string[]][]).flatMap(([variante, termos]) =>
    termos.map((termo): [string, AgroBadgeVariant] => [termo, variante]),
  ),
);

function normalizar(status: string): string {
  return status
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}

export function varianteStatus(status: string | null | undefined): AgroBadgeVariant {
  if (!status) return 'default';
  return INDICE.get(normalizar(status)) ?? 'default';
}

export function varianteAtivo(ativo: boolean): AgroBadgeVariant {
  return ativo ? 'success' : 'default';
}

const ROTULOS = new Map<string, string>();

for (const [nome, lista] of Object.entries(enums)) {
  if (!nome.endsWith('Opcoes') || !nome.includes('Status') || !Array.isArray(lista)) continue;
  for (const opcao of lista as { label?: unknown; value?: unknown }[]) {
    if (typeof opcao.label !== 'string' || typeof opcao.value !== 'string') continue;
    const chave = normalizar(opcao.value);
    if (!ROTULOS.has(chave)) ROTULOS.set(chave, opcao.label);
  }
}

function separarPalavras(texto: string): string {
  const palavras = texto.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim();
  if (!palavras) return texto;
  return palavras.charAt(0).toUpperCase() + palavras.slice(1).toLowerCase();
}

export function rotuloStatus(status: string | null | undefined): string {
  if (!status) return '—';
  return ROTULOS.get(normalizar(status)) ?? separarPalavras(status);
}
