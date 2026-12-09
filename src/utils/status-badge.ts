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
