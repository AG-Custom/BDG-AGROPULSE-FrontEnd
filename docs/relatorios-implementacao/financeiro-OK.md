# Financeiro — Gap de implementação

Controle financeiro integrado às operações em três níveis (unidade, CNPJ e consolidado do grupo), com geração automática de títulos, tesouraria, cobrança interna, renegociação, antecipação, orçamento vs realizado e multi-moeda.

**Escopo analisado:** frontend (`new_agropulse_frontend`) + backend (`new_agropulse_backend`)  
**Data:** 2026-07-13  
**Atualizado:** 2026-12-13 (itens bancários: boletos, conciliação e tesouraria)  
**SQL alinhado (BE):** `scripts/20260713_Financeiro_GestaoCompleta.sql` (cópia em `scripts/sql/`)

---

## Já existe (pré-gaps)

| Capacidade | Situação |
|---|---|
| Contas a receber a partir de venda | Geradas no `faturar` do pedido (+ PDV a prazo) |
| Contas a pagar a partir de compra | Geradas ao confirmar recebimento NF-e |
| Condições de pagamento | CRUD BE; FE agora com páginas CRUD |
| Config de formas de pagamento + taxas | CRUD BE/FE (menu Financeiro) |
| Listagem CAP | Já existia sob Compras; movida para Financeiro |
| Limite de crédito + exposição / atraso | Travas de aprovação de pedidos |

---

## O que foi implementado (2026-07-13)

### Funcionalidades core

#### 1. Contas a pagar — ✅ BE/FE
- Baixa (parcial → `ParcialmentePaga`), cancelamento, criar avulso
- Listagem com escopo Unidade/CNPJ/Grupo; menu em Financeiro

#### 2. CR completa operacional — ✅ BE/FE
- Baixa (múltiplas formas), cancelamento, listagem global
- Status `ParcialmentePaga`; PDV já gerava CR no BE

#### 3. Visões por unidade / CNPJ / consolidado — ✅ BE/FE
- Query `escopo` + filtros nas listagens CAP/CR e telas correlatas

#### 4. Fluxo de caixa — ✅ BE/FE
- Diário / semanal / projetado (`GET /financeiro/fluxo-caixa`)

#### 5. Boletos bancários — ✅ BE/FE (Sicoob)
- Tela Financeiro › Boletos: emitir, sincronizar, baixar, PDF e envio por e-mail, com Pix
- Registro real no Sicoob; sem a integração habilitada a API recusa a emissão (não existe mais boleto simulado)
- Baixa automática do título pelo job `BaixarLiquidacoesCobrancaJob` (a cada 15 min); remessa e retorno foram removidos

#### 6. Conciliação bancária — ✅ BE (Sicoob) · FE pronto, tela fora do ar
- Extrato real pela API do Sicoob, sugestões de título, vínculo manual e lançamento de despesa; importação de OFX foi removida
- **Tela fora do ar desde 2026-12-13**, até algum cliente pedir. Página, composable, diálogos, service e API continuam no código. Para reativar:
  - `src/router/routes.ts`: rota `financeiro/conciliacao-bancaria`, name `conciliacao-bancaria`, componente `pages/financeiro/ConciliacaoBancariaPage.vue`, breadcrumb `navegacao.conciliacaoBancaria`, permissão `Financeiro.Visualizar`
  - `src/constants/navegacao-modulos.ts`: item "Conciliação bancária" na seção `financeiro-bancos`, mesma permissão

#### 7. Cheques, cartões e múltiplas formas — ✅ BE/FE
- Cheques: custódia → depositar/compensar/devolver
- Baixa CR com múltiplas formas; cartão continua via config de taxas

#### 8. Contas bancárias e caixas — ✅ BE · FE só caixas
- CRUD + alerta de saldo mínimo na API; o cadastro de contas bancárias foi removido do front em 2026-12-10

#### 9. Centro de custo — ✅ BE/FE
- CRUD; vínculo opcional em títulos

#### 10. Transferências entre unidades — ✅ BE/FE
- Criar / confirmar / cancelar

### Tesouraria

#### 11. Saldo intraday — ⚠️ stub BE · FE sem tela
- `GET /financeiro/tesouraria/saldo-intraday` devolve o saldo cadastrado no sistema, com `stub = true`; não consulta o banco
- `TesourariaPage.vue` (saldo, projeção e aplicações, itens 11 a 14) existe, mas não tem rota nem item de menu

#### 12. Projeção de caixa 30/60/90 — ✅ BE · FE sem rota
- `GET /financeiro/tesouraria/projecao`

#### 13. Aplicações financeiras — ✅ BE · FE sem rota
- CDB/LCI/LCA/Fundo + resgate

#### 14. Alerta de saldo mínimo — ✅ BE · FE sem tela
- Flag / endpoint por conta bancária

#### 15. Conciliação diária com proposta — ⚠️ parcial BE · FE com a tela fora do ar
- `propor-lancamentos` só marca as transações não conciliadas com `propostaLancamento`; não cria lançamento

### Régua de cobrança

#### 16. Escalonamento D+1 … D+30+ — ✅ BE/FE
- Config etapas, painel, `processar-dia` (avisos internos)

### Renegociação e antecipação

#### 17. Renegociação de títulos — ✅ BE/FE
- Criar (mora/multa + novas parcelas), aprovar / rejeitar

#### 18. Antecipação de recebíveis — ✅ BE/FE
- Carteira, simular (deságio), ceder

### Orçamento vs realizado / multi-moeda

#### 19. Orçamento financeiro + DRE — ✅ BE/FE
- Versões R0/R1/R2, DRE orçado vs realizado, alertas 80%/100%

#### 20. PTAX / FX / exposição — ✅ BE/FE (BCB Olinda)
- Sync PTAX real (`POST /cotacoes-moeda/sincronizar-ptax`); cotação manual; exposição agregada por moeda

---

## SQL (sem migration EF)

Aplicar manualmente:

`new_agropulse_backend/scripts/20260713_Financeiro_GestaoCompleta.sql`  
(cópia: `scripts/sql/20260713_Financeiro_GestaoCompleta.sql`)

Inclui ALTER em `contas_receber`/`contas_pagar`, tabelas de tesouraria/cobrança/orçamento/FX e `configs_forma_pagamento` se ausentes.

Contrato API: `new_agropulse_backend/api-contract/financeiro.md`

---

## Mapa rápido

| Capacidade da doc | Backend | Frontend |
|---|---|---|
| **Core** | | |
| CR automática por venda / PDV | ✅ | ✅ listagem + parcelas pedido |
| CAP automática por compra / NF-e | ✅ | ✅ listagem |
| Contas a pagar (baixa/cancelar) | ✅ | ✅ |
| Baixa / quitação / parcial CR | ✅ | ✅ multi-forma |
| Visão por unidade | ✅ | ✅ |
| Visão por CNPJ / consolidado grupo | ✅ | ✅ filtro escopo |
| Fluxo de caixa | ✅ | ✅ |
| Boletos registrados | ✅ Sicoob | ✅ |
| Conciliação bancária (extrato) | ✅ Sicoob, sem OFX | ⚠️ tela fora do ar |
| Cheques pré-datados | ✅ | ✅ |
| Cartões (taxas) + multi-forma na baixa | ✅ | ✅ |
| Contas bancárias / caixas | ✅ | ✅ caixas · contas bancárias removidas do front |
| Centro de custo | ✅ | ✅ |
| Transferências entre unidades | ✅ | ✅ |
| Cond. pagamento + formas/taxas | ✅ | ✅ CRUD |
| **Tesouraria** | | |
| Saldo intraday | ⚠️ stub | ❌ tela sem rota |
| Projeção 30/60/90 | ✅ | ❌ tela sem rota |
| Aplicações financeiras | ✅ | ❌ tela sem rota |
| Alerta saldo mínimo | ✅ | ❌ sem tela |
| Conciliação com proposta | ⚠️ só marca | ⚠️ tela fora do ar |
| **Régua de cobrança** | | |
| D+1 … D+30+ avisos internos | ✅ | ✅ |
| Bloqueio por atraso (aprovação) | ✅ limiar empresa | ✅ badge fila |
| **Renegociação / antecipação** | | |
| Renegociação + mora/multa + aprovação | ✅ | ✅ |
| Simulação / deságio / cedido | ✅ | ✅ |
| **Orçamento vs realizado** | | |
| Orçamento / DRE / R0–R2 / alertas | ✅ | ✅ |
| **Multi-moeda** | | |
| PTAX / FX / exposição | ✅ BCB Olinda | ✅ sync + manual |

**Legenda:** ✅ pronto · ⚠️ parcial/stub · ❌ ausente

### Observações

- Integração bancária real só com o Sicoob (boleto, Pix e extrato). Outros bancos, OFX/Open Finance e CNAB não existem. PTAX Bacen entregue.
- Geração automática de CAP/CR (compras/vendas) foi reutilizada — não duplicada.
- Permissão FE: `financeiro.visualizar` (+ `formas-pagamento-config.visualizar` para formas).
- Rota legado `compras/contas-pagar` redireciona para `financeiro/contas-pagar`.

---

## Pendente para fechar o módulo

| Tipo | Item |
|------|------|
| Sob demanda | Reativar a tela de conciliação bancária, se algum cliente pedir |
| Sob demanda | Proposta de lançamentos que crie o lançamento (hoje só marca a transação) |
| Integração | Saldo intraday real (hoje stub, sem tela) |
| Fora de escopo | — |

**Status:** CAP/CR, fluxo, régua interna, renegociação, antecipação, orçamento/DRE e PTAX cobertos; boleto, Pix e extrato reais pelo Sicoob. Falta saldo intraday real.
