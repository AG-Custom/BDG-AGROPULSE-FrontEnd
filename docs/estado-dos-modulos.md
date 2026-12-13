# Estado dos módulos

O que é real, o que ainda é simulado e o que não entra no produto. Conferido no código em 2026-12-13. Ao ligar uma integração ou tirar uma tela do ar, atualize aqui no mesmo trabalho.

Todos os módulos da especificação têm cadastro, fluxo e tela funcionando: vendas, PDV, compras, estoque, financeiro, fiscal, produção, safras, logística, manutenção, CRM, contratos, cobrança e relatórios. As exceções estão abaixo.

## Integrações reais

| Integração | Cobre |
|---|---|
| Focus NFe | NF-e, NFC-e (pedido e PDV), CT-e, MDF-e, devolução, cancelamento, carta de correção, inutilização, manifestação e documentos destinados |
| Sicoob | Boleto, Pix, baixa automática e extrato. Sem a integração habilitada, a API recusa; não há boleto simulado. Nenhum outro banco |
| Banco Central | Cotação PTAX; também aceita cotação manual |
| CBOT e ESALQ | Cotação indicativa, de fonte pública |
| Cloudflare R2 | Fotos de visita e anexos do jurídico |
| E-mail (SMTP) | Nota e 1º boleto ao cliente, cotação ao fornecedor |
| WhatsApp (Baileys) | PDF da nota e do boleto, um número por empresa. Serviço `agropulse-whatsapp` |
| `wa.me` | Botão que abre a conversa com o cliente, sem API |

## Ainda simulado

Não trate como pronto nem apresente como real. O nome do campo ou da mensagem costuma ter `stub`.

| Onde | Situação |
|---|---|
| Cobrança: consulta Serasa/SPC | Resposta fixa. Depende de contrato com o bureau |
| Contratos: NF-e na entrega (CPR, barter, termo) | Grava número `STUB-…`. Mantido assim por decisão |
| Estoque: NF de transferência | Grava só um identificador, sem emissão |
| Fiscal: envio do SPED ao escritório | Registra o pedido e não manda e-mail. Os arquivos SPED e SINTEGRA são gerados de verdade |
| Financeiro: saldo intraday | Devolve o saldo cadastrado, sem consultar o banco |
| Financeiro: proposta de lançamentos da conciliação | Só marca a transação; não cria o lançamento |
| Safras: OEE de campo | Estimativa a partir das ordens de serviço |
| Safras: importação geográfica | Não processa o arquivo |

## Código sem tela no menu

Existe no repositório, mas sem rota. Não é bug e não deve voltar sem pedido.

- **Conciliação bancária** (`ConciliacaoBancariaPage.vue`): fora do ar desde 2026-12-13, até um cliente pedir. Para reativar:
  - `src/router/routes.ts`: rota `financeiro/conciliacao-bancaria`, name `conciliacao-bancaria`, componente `pages/financeiro/ConciliacaoBancariaPage.vue`, breadcrumb `navegacao.conciliacaoBancaria`, permissão `Financeiro.Visualizar`;
  - `src/constants/navegacao-modulos.ts`: item "Conciliação bancária" na seção `financeiro-bancos`, mesma permissão.
- **Renegociações** (`RenegociacoesListPage.vue`) e **Funrural** (`FunruralPage.vue`): ocultadas do menu a pedido.
- **Tesouraria** (`TesourariaPage.vue`): saldo, projeção e aplicações.
- **Documentos de transporte** (`DocsTransporteListPage.vue`) e **onboarding** (`OnboardingPage.vue`): sem rota.
- **Importação geográfica** (`GeoImportPage.vue`).
- **Cadastro de contas bancárias:** removido do front em 2026-12-10. A API continua.

## Adiado

- **Crédito e CRM** (2ª rodada): acordo judicial com parcelas em contas a receber, tela de garantias, renegociação validada.
- **Fiscal que depende do contador:** Funrural de produtor PF, remessa para armazém, NF complementar, DIFAL/ST, IBS/CBS.
- **Relatórios gerenciais, Fases 2 e 3:** ver `relatorios-implementacao/plano-relatorios-gerenciais-2026-12.md`.

## Fora do produto

RH e folha · bonificação por volume · aplicativo móvel de vendedor · uso offline · mapa e KML/Shapefile · Power BI · GPS, telemetria e IoT · balança integrada · crédito bancário por API · disparo de campanha em massa · importação de OFX.

Decisões de negócio: `../new_agropulse_backend/docs/decisoes-de-negocio.md`.
