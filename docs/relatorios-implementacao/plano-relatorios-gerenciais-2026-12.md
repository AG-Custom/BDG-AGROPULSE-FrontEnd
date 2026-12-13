# Relatórios gerenciais — cobertura atual e plano de implementação

**Data:** 2026-12-13
**Escopo:** lista de relatórios de referência para revenda agro (vendas, margem, CRM, estoque, compras, financeiro, fiscal) cruzada com o que existe no backend (`api-contract/`) e no frontend (`src/pages/`).

Legenda: ✅ existe · 🟡 parcial (dados existem, falta visão/filtro/tela) · ❌ não existe · ⛔ não recomendado agora

---

## 1. Lacunas estruturais (bloqueiam vários relatórios)

Antes dos relatórios, quatro faltas de dado aparecem em toda a lista:

| # | Lacuna | Onde aparece | Proposta |
|---|---|---|---|
| E1 | **Safra comercial**: `PedidoVenda`, `ContaReceber`, `ContaPagar` e `PedidoCompra` não têm safra. Só contratos (CPR/barter/termo) têm `SafraId`, e a safra do módulo Safras é a do produtor (talhão) | "por safra" em vendas, margem, compras, títulos, aging "safra anterior", DRE por safra | **Ano-safra derivado por data** (configuração da empresa: mês de início, ex. julho → 2026/27 = jul/26–jun/27). Regra no Domain (`AnoSafra.De(data)`), sem campo novo nem digitação. Pedido com contrato herda a safra do contrato |
| E2 | **Entrega parcial**: a expedição é por pedido inteiro (`Pendente→Separado→Expedido→Entregue`), sem quantidade entregue por item | Carteira a entregar, pedidos parcialmente atendidos, estoque comprometido | Fase 1 usa o nível pedido (pedido aprovado/faturado sem expedição `Entregue`). Entrega parcial por item fica para depois, se o cliente vender antecipado com entregas fracionadas |
| E3 | **Motivos estruturados**: orçamento só tem `Aberto/Convertido/Cancelado`; devolução só tem `Observacao` livre | Propostas perdidas e motivo; devoluções por motivo | Status `Perdido` + `MotivoPerdaOrcamento` (enum) no orçamento; `MotivoDevolucao` (enum) na devolução |
| E4 | **Custo de reposição**: produto tem só `CustoMedioPonderado` e lote tem `CustoUnitario` | Estoque valorizado, preço médio × tabela × reposição | Usar o **último custo de compra** (histórico de compras / recebimento confirmado) como custo de reposição. Sem campo manual |

---

## 2. Cruzamento item a item

### 2.1 Vendas e Comercial

| Relatório | Situação | O que existe / o que falta |
|---|---|---|
| Vendas por período com filtros (filial, vendedor, cliente, produto, cultura) | 🟡 | `GET /api/vendas` e listagem de pedidos com export; rentabilidade por dimensão. Falta relatório consolidado com agrupamento por período (dia/mês/safra) e filtro por cultura (cultura vem do CRM/fazendas do cliente) |
| Pedidos em aberto, faturados, cancelados, parcialmente atendidos | 🟡 | Lista de pedidos filtra por status. "Parcialmente atendido" depende de E2 |
| Carteira de pedidos a entregar | 🟡 | `GET /api/expedicao` lista aprovados/faturados não entregues. Falta visão de carteira (valor, idade, cliente, produto) e export |
| Orçamentos: emitidos, convertidos, perdidos e motivo | 🟡 | Orçamento tem `ConvertidoEm`. Falta E3 e o relatório de taxa de conversão |
| Devoluções por motivo, cliente e produto | 🟡 | Lista de devoluções existe. Falta E3 e a agregação |
| Vendas por condição de pagamento | ❌ | Dado existe (`CondicaoPagamentoId`, `FormaPagamento` no pedido). Só falta o relatório |

### 2.2 Rentabilidade e Margem

| Relatório | Situação | O que existe / o que falta |
|---|---|---|
| Margem bruta por produto, cliente, vendedor, filial, safra | 🟡 | `rentabilidade` (Produto/Cliente/Canal/Região/Categoria), `margem-por-lote`, `ranking-unidades`, curva ABC. Faltam dimensões **Vendedor**, **Unidade** e **Safra** (E1) |
| Margem de contribuição (impostos, frete, comissão, custo financeiro) | ❌ | Comissão está no item; impostos na NF; frete na logística (por carga). Falta o cálculo no Domain e a taxa de custo financeiro (configuração da empresa, % a.m.) |
| Rentabilidade real da venda a prazo safra (valor presente) | ❌ | Mesmo cálculo acima: trazer as parcelas a VP pela taxa configurada. Entra junto com a margem de contribuição |
| Rentabilidade por cliente com custo de inadimplência e prazo | ❌ | Junta margem de contribuição + PDD (faixas já configuradas em Cobrança e Crédito) + prazo médio do cliente |
| Preço médio de venda × tabela × custo de reposição | ❌ | Dados existem (item do pedido, `TabelaPrecoItem`, E4) |
| DRE por filial, unidade de negócio e vendedor | 🟡 | `dre` (Unidade/CNPJ/Grupo) e `dre-centro-custo`. Falta visão por vendedor (DRE de contribuição: receita − CMV − comissão − impostos) |

### 2.3 CRM e Relacionamento

| Relatório | Situação | O que existe / o que falta |
|---|---|---|
| Carteira de clientes por RTV | ✅ | `GET /api/crm/carteira-agronomica?vendedorId=` + tela |
| Potencial do cliente (ha por cultura × consumo/ha) | ❌ | Área por cultura existe (fazendas/talhões na carteira agronômica). Falta tabela de **consumo médio por ha** (cultura × categoria de produto, R$/ha ou un/ha) |
| Share of wallet | ❌ | Compras do cliente na safra ÷ potencial. Depende do potencial e de E1 |
| Visitas realizadas × planejadas | 🟡 | Visitas têm status `Agendada/Realizada/Cancelada`. Falta o relatório por RTV/período |
| Clientes com risco de perda | ❌ | Dado existe (última compra, queda vs. período anterior, última visita). Regra de risco no Domain |
| Aniversariantes e datas importantes | 🟡 | `Cliente.DataNascimento` e notificação `AniversarioCliente` existem. Falta a lista do mês |
| Campanhas comerciais e resultado | 🟡 | Campanhas do CRM são de disparo (canal). A ideia de usar **tabela de preço especial** funciona: tabela tem vigência e o pedido guarda `TabelaPrecoId` → vendas, margem e clientes por tabela no período da vigência |

### 2.4 Estoque e Logística

| Relatório | Situação | O que existe / o que falta |
|---|---|---|
| Posição por filial, depósito, produto, lote | 🟡 | Saldos e lotes por unidade. Depósito é `Produto.GalpaoId` (por produto, não por lote) e `Lote.Localizacao` é texto. Atende por filial/produto/lote |
| Estoque valorizado (médio, último, reposição) | 🟡 | Saldos trazem CMP e total. Falta último custo / reposição (E4) |
| Giro e cobertura em dias | 🟡 | `giro-estoque` existe. Falta a cobertura (saldo ÷ consumo médio diário) |
| Produtos parados (capital empatado) | ❌ | Dado existe nas movimentações |
| Ruptura (vendas perdidas por falta) | 🟡 | Proxy: pedidos `PendenteEstoque`, e os expirados/cancelados que passaram por esse status. Sem registro de "venda não feita" no balcão |
| Estoque mínimo, ponto de pedido, sugestão de compra | 🟡 | Alertas de mínimo/zerado existem. Falta sugestão = consumo médio × lead time + mínimo − saldo − pedidos de compra em aberto |
| Reservado/comprometido × disponível | 🟡 | Reserva baixa o estoque na aprovação do pedido; falta mostrar o comprometido ainda não expedido junto do saldo |
| Estoque de terceiros e consignado | ⛔ | Não existe o conceito. Só vale se a revenda opera consignado de fabricante — confirmar com o negócio |
| Em trânsito e transferências | 🟡 | Transferências com status existem. Falta visão "em trânsito" consolidada |
| Inventário: divergências, ajustes, acuracidade | 🟡 | Inventário por item existe. Falta o consolidado (acuracidade %, valor ajustado) |
| Kardex | ✅ | `GET /api/estoque/movimentacoes?produtoId=` com `SaldoApos` e export. Só falta saldo inicial do período no cabeçalho |
| Entregas programadas, realizadas e atrasadas | 🟡 | Expedição + romaneios com data prevista. Falta o relatório de pontualidade |
| Custo de frete por entrega, rota e cliente | 🟡 | `GET /api/logistica/relatorios/custo?periodo=` (por período). Faltam as dimensões rota/cliente |
| Produtos próximos do vencimento | ✅ | `GET /api/estoque/alertas/validade` + tela. A "sugestão de ação comercial" pode ser um texto fixo por faixa de dias |

### 2.5 Compras e Fornecedores

| Relatório | Situação | O que existe / o que falta |
|---|---|---|
| Compras por fornecedor, produto, período, safra | 🟡 | `GET /api/compras/historico` + tela. Falta safra (E1) e agregação |
| Pedidos de compra em aberto × recebidos | ✅ | Lista de pedidos com status e export |
| Entradas de NF por período, fornecedor, CFOP | 🟡 | Livro fiscal de entrada e notas de entrada. Falta agrupar por CFOP/fornecedor |
| Divergência pedido × NF | 🟡 | Divergências registradas no recebimento. Falta o consolidado |
| Prazo médio de compra × prazo médio de venda | ❌ | Dado existe (CAP e CR). Entra no ciclo financeiro |
| Metas e rebates com fabricantes | ❌ | Não existe. Módulo novo (meta por fabricante/período, faixas, bonificação a receber) |
| Bonificações e verbas recebidas | ❌ | Não existe. Vai junto com rebates |
| Histórico de preço de compra (com dólar) | 🟡 | `historico/preco-evolucao` existe. Falta a coluna em USD convertida pela PTAX da data (cotações já sincronizam PTAX) |
| Lead time dos fornecedores | ❌ | Dado existe (data do pedido de compra × recebimento confirmado) |

### 2.6 Financeiro

| Relatório | Situação | O que existe / o que falta |
|---|---|---|
| Títulos a receber por vencimento, cliente, vendedor, safra | 🟡 | Listas de CR (agrupada por venda) e `contas-financeiras`. Falta safra (E1) |
| Aging de recebíveis | ✅ | `inadimplencia` (5 faixas) e `cobranca-credito/aging` (7 faixas). Falta a faixa "safra anterior" (E1) |
| Inadimplência por cliente, vendedor, região, cultura | 🟡 | Cliente e vendedor existem. Faltam região e cultura |
| Concentração no vencimento safra | 🟡 | `cobranca-credito/concentracao` é por cliente. Falta a curva de vencimentos por mês |
| Recebimentos por forma (boleto, Pix, cheque, barter, compensação) | ❌ | Dado existe nas baixas (`FormaPagamento`, `ValorAbatido`) |
| Renegociações, prorrogações, acordos | ✅ | Tela de renegociações |
| Cobrança jurídica / protesto | 🟡 | Jurídico existe na Cobrança e Crédito. Protesto não existe (⛔ por ora) |
| Limite × utilizado × disponível | ✅ | `cobranca-credito/carteira` |
| Garantias (CPR, penhor, hipoteca, aval) | 🟡 | Garantias (alienação, penhor, hipoteca, outros) e CPRs existem. Falta relatório único com vencimento e situação |
| Títulos a pagar por vencimento, fornecedor, safra | 🟡 | Lista de CAP. Falta safra (E1) |
| Aging de pagamentos | ❌ | Mesmo cálculo do aging de CR sobre CAP |
| Compromissos em dólar (exposição cambial) | ✅ | `GET /api/financeiro/exposicao-cambial` |
| Fluxo de caixa realizado × projetado | 🟡 | `fluxo-caixa` e `tesouraria/projecao` (30/60/90). Falta comparar realizado × projetado e o corte semanal/mensal/safra |
| Fluxo projetado com sazonalidade da safra | ❌ | Projeção pela curva histórica de recebimentos por mês |
| Ciclo financeiro (PMR, PMP, PME) | ❌ | Dado existe |
| DRE gerencial mensal, por safra, por filial | 🟡 | Mensal e por filial ✅. Por safra depende de E1 |
| DRE por centro de custo | ✅ | `dre-centro-custo` |
| Despesas por categoria, CC, filial | ✅ | `despesas-centro-custo` (não há "categoria" além do CC) |
| Orçado × realizado | ✅ | Orçamento financeiro + `/{id}/dre` |
| Indicadores (EBITDA, margem líquida, liquidez, endividamento, capital de giro) | 🟡 | Margem e lucro saem do DRE. EBITDA aproximado e capital de giro (CR + estoque − CAP) são possíveis. Liquidez e endividamento exigem balanço (ver contábil) |

### 2.7 Fiscal e Contábil

| Relatório | Situação | O que existe / o que falta |
|---|---|---|
| Livros de entrada e saída | ✅ | Escrituração fiscal + tela |
| Apuração ICMS e IPI | ✅ | `apuracoes/{Icms\|Ipi}` + tela |
| Apuração PIS/COFINS | 🟡 | EFD-Contribuições gera o arquivo, mas não há tela de apuração |
| Isenções e reduções de base (Conv. 100/97) | ❌ | Itens da escrituração já têm CST, base e alíquota → agregação por CST 20/30/40/41 e benefício |
| DIFAL e ST | 🟡 | Calculados na apuração e no recebimento. Falta relatório próprio |
| Conferência de NF-e emitidas/recebidas, XML pendente | ✅ | NF-e recebidas (`Pendente`), pendências da escrituração |
| Manifestação do destinatário | ✅ | Tela de NF-e recebidas + manifestação |
| Canceladas, inutilizadas, denegadas | ✅ | Lista de notas por status + inutilizações |
| SPED Fiscal, Contribuições, Sintegra | ✅ | Obrigações fiscais |
| Balancete, razão, diário, balanço | ⛔ | Só existe plano de contas; não há lançamentos contábeis. Contabilidade completa é um produto à parte — manter com o contador (exportação) |
| Impacto da reforma (CBS/IBS) | ❌ | Nada de CBS/IBS no sistema. Ver nota abaixo |

> **Nota CBS/IBS:** em 2026 a NF-e já pode exigir os grupos de IBS/CBS (fase de teste, 0,9% CBS e 0,1% IBS, compensáveis). Antes de um relatório de simulação, vale confirmar se a emissão pela Focus já está preenchendo esses grupos — isso é obrigação, não relatório. A simulação de impacto (alíquota cheia × carga atual por produto/NCM, com os redutores do agro) é um trabalho de P3.

---

## 3. Resumo da cobertura

| Bloco | ✅ | 🟡 | ❌ | ⛔ |
|---|---|---|---|---|
| Vendas | 0 | 5 | 1 | 0 |
| Margem | 0 | 2 | 4 | 0 |
| CRM | 1 | 3 | 3 | 0 |
| Estoque/Logística | 2 | 10 | 1 | 1 |
| Compras | 1 | 4 | 4 | 0 |
| Financeiro | 6 | 9 | 5 | 0 |
| Fiscal/Contábil | 6 | 3 | 2 | 1 |
| **Total (74)** | **16** | **36** | **20** | **2** |

A maior parte (🟡) não exige dado novo: é agregação sobre o que já está gravado. Os ❌ que valem a pena se concentram em margem de contribuição, CRM (potencial/share) e rebates.

---

## 4. O que faz sentido implementar (e o que não)

**Alto valor, baixo custo** — dado existe, só consulta + tela: vendas por período/condição, carteira a entregar, aging de CAP, ciclo financeiro, recebimentos por forma, produtos parados, cobertura, lead time, preço em USD, visitas planejado×realizado, aniversariantes, risco de perda, campanhas por tabela de preço, acuracidade de inventário, isenções por CST.

**Alto valor, custo médio** — diferencial de revenda agro: ano-safra (E1), margem de contribuição + valor presente, rentabilidade por cliente com PDD e prazo, potencial e share of wallet, sugestão de compra, fluxo com sazonalidade.

**Depende do negócio confirmar**: rebates/bonificações de fabricante (muito comum em revenda de defensivos — provavelmente vale), entrega parcial por item, consignado.

**Não fazer agora**: contabilidade completa (balancete/razão/diário/balanço), protesto, indicadores de balanço (liquidez/endividamento).

---

## 5. Plano de implementação

Todos os relatórios novos seguem o padrão existente: rota em `/api/relatorios/...` com `exportar=excel|pdf`, cálculo no `RelatorioDomainService`, consulta no `RelatorioRepository`, máscara de custo por `verCustos`, contrato em `api-contract/relatorios.md` + `CHANGELOG.md`. No front, uma página por relatório em `pages/relatorios/`.

### Fase 0 — Fundação (pré-requisito)

1. **Central de relatórios no front**: hoje `RelatoriosPage` é por abas; com +30 relatórios vira catálogo por bloco (Vendas, Margem, CRM, Estoque, Compras, Financeiro, Fiscal), com busca e favoritos. Cada card abre a página do relatório.
2. **Filtro padrão de relatório** (componente): período, unidade, vendedor, cliente, produto, ano-safra; export Excel/PDF.
3. **Ano-safra (E1)**: configuração `MesInicioAnoSafra` na empresa + `AnoSafra` no Domain + filtro `anoSafra=2026/27` nos relatórios. Pedido vinculado a contrato usa a safra do contrato.
4. **Custo de reposição (E4)**: consulta de último custo de compra por produto/unidade, reutilizável.

### Fase 1 — Quick wins (só agregação, sem schema)

| Bloco | Relatórios |
|---|---|
| Vendas | Vendas por período (agrupamento dia/mês/ano-safra, filtros completos) · Vendas por condição de pagamento · Carteira de pedidos a entregar (nível pedido) |
| Margem | Rentabilidade com dimensões Vendedor, Unidade e Ano-safra · Preço médio × tabela × reposição |
| CRM | Visitas planejadas × realizadas por RTV · Aniversariantes do mês · Clientes em risco (sem compra há N dias, queda ≥ X% vs. período anterior, sem visita há N dias — parâmetros configuráveis) · Resultado de campanha por tabela de preço |
| Estoque | Estoque valorizado (CMP, último custo, reposição) · Cobertura em dias (junto do giro) · Produtos parados com capital empatado · Acuracidade de inventário · Pontualidade de entregas |
| Compras | Lead time por fornecedor · Histórico de preço com USD (PTAX) · Divergências de recebimento consolidadas · Entradas por CFOP/fornecedor |
| Financeiro | Aging de CAP · Ciclo financeiro (PMR, PMP, PME e descasamento) · Recebimentos por forma (incl. barter/abatimento) · Curva de vencimentos por mês (concentração safra) · Garantias e CPRs com vencimento |
| Fiscal | Isenções e reduções por CST/benefício · DIFAL e ST por período · Tela de apuração PIS/COFINS (a partir da escrituração) |

### Fase 2 — Pequenas mudanças de schema

1. **Orçamentos perdidos (E3)**: status `Perdido` + `MotivoPerdaOrcamento` + ação "marcar como perdido" → relatório de funil (emitidos, convertidos, perdidos, motivo, taxa de conversão por vendedor).
2. **Devoluções por motivo (E3)**: `MotivoDevolucao` → relatório por motivo, cliente, produto.
3. **Margem de contribuição e valor presente**: configuração `TaxaCustoFinanceiroMensal`; Domain calcula por item: receita − impostos (NF) − CMV − comissão − frete rateado − custo financeiro do prazo; e margem a VP descontando as parcelas. Relatório por produto/cliente/vendedor/ano-safra + DRE de contribuição por vendedor.
4. **Rentabilidade real do cliente**: margem de contribuição − PDD (faixas da Cobrança e Crédito) − custo do prazo médio efetivo (atraso incluso).
5. **Potencial e share of wallet**: tabela `consumo_medio_ha` (cultura × categoria de produto, R$/ha) com tela de cadastro; potencial = área por cultura da carteira agronômica × consumo; share = compras no ano-safra ÷ potencial. Relatório por cliente e por RTV.
6. **Sugestão de compra**: consumo médio diário × lead time do fornecedor + mínimo − saldo − pedidos de compra em aberto, com botão "gerar solicitação de compra".
7. **Fluxo realizado × projetado e sazonal**: projeção mensal pela curva histórica de recebimento por mês do ano-safra, comparada ao realizado.
8. **Painel de indicadores**: margem líquida, EBITDA gerencial (lucro operacional do DRE + depreciação quando houver), capital de giro, ciclo financeiro.

### Fase 3 — Módulos novos (confirmar com o negócio)

1. **Rebates e verbas de fabricante**: acordo (fabricante, período/ano-safra, produtos/categorias, faixas de volume ou valor, % de bonificação), apuração automática pelas compras, verba a receber e recebida (gera CR contra o fornecedor). Relatório: volume comprado × meta, bonificação projetada e recebida.
2. **Simulação CBS/IBS**: carga atual × carga projetada por NCM/produto ao longo da transição (2026–2033), com redutores do agro. Antes: confirmar o preenchimento dos grupos IBS/CBS na emissão.
3. **Entrega parcial por item (E2)**: quantidade entregue por item na expedição → pedidos parcialmente atendidos e carteira a entregar por produto. Só se a operação de venda antecipada exigir.

### Fora do plano

Contabilidade completa (balancete, razão, diário, balanço patrimonial), protesto de títulos, estoque consignado/de terceiros (reavaliar se o negócio pedir).

---

## 6. Central de relatórios: todos os relatórios num lugar só

Hoje o catálogo (`constants/relatorios-catalogo.ts`) tem só duas categorias (`GerenciaisComerciais` e `Financeiros`) e vários relatórios vivem soltos nos módulos (kardex, livro fiscal, apuração, aging da cobrança, exposição cambial, validade, histórico de compras). Proposta: **todo relatório aparece na central**, inclusive os que já existem nos módulos (o card aponta para a página do módulo, sem duplicar tela).

| Categoria | Relatórios existentes que entram | Novos |
|---|---|---|
| **Vendas** | Curva ABC, Desempenho por RTV, Barter, Comissões por vendedor | Vendas por período, por condição, carteira a entregar, funil de orçamentos, devoluções por motivo |
| **Margem e Rentabilidade** | Rentabilidade, Margem por lote | Rentabilidade por vendedor/unidade/safra, preço médio × tabela × reposição, margem de contribuição, VP, rentabilidade do cliente |
| **Clientes e CRM** | Carteira agronômica, Mapa de inadimplência e risco | Visitas, aniversariantes, risco de perda, campanhas, potencial e share |
| **Estoque e Produtos** | Giro de estoque, Kardex (movimentações), Validade, Saldos | Estoque valorizado, cobertura, parados, acuracidade, sugestão de compra |
| **Logística** | Custo de logística | Pontualidade de entregas, frete por rota/cliente |
| **Compras** | Histórico de compras, Pedidos de compra | Lead time, preço com USD, divergências, entradas por CFOP |
| **Financeiro** | Fluxo de caixa, Contas a pagar e receber, DRE, DRE por CC, Despesas por CC, Aging/carteira da cobrança, Exposição cambial, Orçado × realizado | Aging CAP, ciclo financeiro, recebimentos por forma, curva de vencimentos, garantias, indicadores |
| **Fiscal** | Livro fiscal, Apuração ICMS/IPI, NF-e recebidas, Inutilizações, Obrigações | Isenções por CST, DIFAL/ST, apuração PIS/COFINS |

## 7. Execução em paralelo (subagentes por categoria)

Todos os relatórios compartilham os mesmos arquivos (`RelatorioRepository.cs` com 1.500 linhas, `RelatorioService`, `RelatoriosController`, `relatorio.service.ts`, `relatorio.dto.ts`, `routes.ts`, catálogo, contrato). Vários agentes escrevendo neles ao mesmo tempo se sobrescreveriam. Por isso:

1. **Fundação (um agente só, antes):** cria a estrutura **por categoria** — no BE, um serviço de domínio, serviço de aplicação, repositório e controller por categoria (`RelatoriosVendasController`, `IRelatorioVendasRepository`...), já registrados no DI; contrato `api-contract/relatorios-{categoria}.md`; no FE, `services/relatorios/{categoria}.service.ts`, `types/dtos/relatorios/{categoria}.dto.ts`, `router/relatorios/{categoria}.routes.ts` e `constants/relatorios/{categoria}.catalogo.ts`, todos já importados no lugar certo. Também entrega as 8 categorias na central, ano-safra, custo de reposição e o filtro padrão.
2. **Um subagente por categoria**, cada um num **worktree próprio dos dois repositórios** (branch `relatorios-{categoria}` a partir da fundação), mexendo **só nos arquivos da sua categoria**. Assim não há disputa de arquivo.
3. **Integração (um agente só, depois):** junta as branches, escreve o `CHANGELOG.md` do contrato, roda `dotnet build`/testes e `npm run build`.

O trabalho com WhatsApp ainda não commitado em `whatsapp-documentos-cliente` não é tocado: os worktrees partem do último commit.

## 8. Ordem sugerida de entrega

| Ordem | Entrega | Branch sugerida (BE e FE) |
|---|---|---|
| 1 | Fase 0 (central, filtro, ano-safra, custo de reposição) | `relatorios-fundacao` |
| 2 | Fase 1 — Financeiro + Vendas | `relatorios-fin-vendas` |
| 3 | Fase 1 — Estoque + Compras | `relatorios-estoque-compras` |
| 4 | Fase 1 — CRM + Margem + Fiscal | `relatorios-crm-margem-fiscal` |
| 5 | Fase 2 — margem de contribuição, VP, rentabilidade do cliente | `relatorios-margem-contribuicao` |
| 6 | Fase 2 — orçamentos perdidos, devoluções, potencial/share, sugestão de compra, fluxo sazonal, indicadores | `relatorios-fase2` |
| 7 | Fase 3 — rebates; CBS/IBS | um branch por módulo |

Cada entrega: contrato → Domain/Application/Infra/WebApi (+ script SQL em `scripts/` e no `000_banco_novo_completo.sql` quando houver schema) → DTOs/services/composables/páginas no front → permissão `relatorios.visualizar` (e `verCustos` nas colunas de custo).
