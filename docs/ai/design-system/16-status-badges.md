# Legenda de cores dos badges de status

Fonte única: `src/utils/status-badge.ts` (`varianteStatus(status)`). Toda tela que mostra status em `AgroBadge` deve usar essa função, direta ou por um helper que delegue a ela. Nunca escolher a cor por tela.

| Cor | Variante | Significado | Status que usam |
|---|---|---|---|
| Verde | `success` | Em aberto, ativo ou concluído com sucesso | Aberta/Aberto, Ativo/Ativa, Aprovada/o, Paga, Concluída/o, Entregue, Emitida, Confirmada/o, Liquidado, Resolvida, Realizada, Recebido, Adimplente, Operacional, Disponível, Cumprido, Compensado, Ok, Convertida/o, Aplicada, Faturado, Autorizado, Regular |
| Azul | `info` | Em andamento | Em andamento, Processando, Em cotação, Em conferência, Em análise, Em rota, Enviada/o, Encaminhado, Separado, Programado, Planejada, Agendada, Registrado, Depositado, Parcialmente paga/entregue, Expedido |
| Amarelo | `warning` | Aguardando ou requer atenção | Pendente, Aguardando (aprovação/peça), Pendente de estoque, Simulada, Pausada, Próximo, Em atraso, Alerta, Aviso, Ocorrência, Gerado, Resultado desconhecido, Contingência, Manutenção, Média |
| Vermelho | `error` | Fechado, negativo ou com falha | Fechada/o, Encerrada/o, Cancelada/o, Recusada/o, Rejeitada/o, Reprovado, Erro, Expirada/o, Estornada/o, Inadimplido, Devolvido, Crítico, Bloqueante, Alta, Vencido, Parado, Sucateado, Descartada, Inutilizada |
| Cinza | `default` | Neutro ou sem estado | Rascunho, Orçamento, Inativo/a, Baixado, qualquer status não listado |
| Roxo | `accent` | Rótulo de categoria, não status | Principal, Origem PDV, Entrada/Saída, Débito |

Regras:

- Status novo: acrescentar o termo (sem acento, minúsculo, sem espaços) na lista da cor em `LEGENDA`.
- Ativo/Inativo booleano: `varianteAtivo(ativo)`.
- Rótulos de categoria (tipo, origem, "Principal") usam `accent` ou `default` e ficam fora da função de status.

## Texto do badge

- O texto mostrado vem de `rotuloStatus(status)` (`utils/status-badge.ts`), nunca do enum cru: `:label="rotuloStatus(row.status)"`. Isso evita "EmAndamento" e "Concluida" na tela.
- `rotuloStatus` aproveita os rótulos dos arrays `*Status*Opcoes` de `constants/enums.ts` (com acento). Para valor sem rótulo, separa o CamelCase em palavras.
- Status novo com acento ou nome composto: garanta que o enum tenha o `*Opcoes` com o `label`.
