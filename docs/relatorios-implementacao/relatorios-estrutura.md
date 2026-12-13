# Relatórios por categoria — guia de estrutura (BE + FE)

Fundação criada na branch `relatorios-fundacao`. Cada categoria tem seus próprios arquivos, já registrados no DI, nas rotas, no catálogo e no contrato. **Regra de ouro: trabalhe só nos arquivos da sua categoria.** Não edite `DependencyInjection.cs`, `routes.ts`, `relatorios-catalogo.ts`, `RelatorioControllerBase`, `RelatorioContexto`, `relatorios.md`, `README.md` nem `CHANGELOG.md` do contrato. Se precisar de algo compartilhado, avise quem coordena.

Categorias: slug / nome C# / sufixo FE

| Slug | C# (`{X}`) | Catálogo FE |
|---|---|---|
| `vendas` | Vendas | `RELATORIOS_VENDAS` |
| `margem` | Margem | `RELATORIOS_MARGEM` |
| `clientes` | Clientes | `RELATORIOS_CLIENTES` |
| `estoque` | Estoque | `RELATORIOS_ESTOQUE` |
| `logistica` | Logistica | `RELATORIOS_LOGISTICA` |
| `compras` | Compras | `RELATORIOS_COMPRAS` |
| `financeiro` | Financeiro | `RELATORIOS_FINANCEIRO` |
| `fiscal` | Fiscal | `RELATORIOS_FISCAL` |

## Arquivos por categoria — backend (`new_agropulse_backend`)

Substitua `{X}` pelo nome C# e `{slug}` pelo slug.

| Camada | Arquivo |
|---|---|
| Domain | `src/BDG.AGRO.Domain/Relatorios/Repositories/Interfaces/IRelatorio{X}Repository.cs` |
| Domain | `src/BDG.AGRO.Domain/Relatorios/Services/Interfaces/IRelatorio{X}DomainService.cs` |
| Domain | `src/BDG.AGRO.Domain/Relatorios/Services/Relatorio{X}DomainService.cs` |
| Domain | `src/BDG.AGRO.Domain/Relatorios/QueryResults/Relatorio{X}QueryResults.cs` |
| Application | `src/BDG.AGRO.Application/Relatorios/Services/Interfaces/IRelatorio{X}Service.cs` |
| Application | `src/BDG.AGRO.Application/Relatorios/Services/Relatorio{X}Service.cs` |
| Application | `src/BDG.AGRO.Application/Relatorios/DataTransfer/Response/Relatorio{X}Responses.cs` |
| Infra.Data | `src/BDG.AGRO.Infra.Data/Relatorios/Repositories/Relatorio{X}Repository.cs` |
| WebApi | `src/BDG.AGRO.WebApi/Controllers/Relatorios/Relatorios{X}Controller.cs` (rota `api/relatorios/{slug}`) |
| Contrato | `api-contract/relatorios-{slug}.md` |
| Testes | `tests/BDG.AGRO.Tests/Relatorio{X}*Tests.cs` (novos, só da categoria) |

Tudo já está registrado no DI (domain services e services no DI da Application; repositórios e `ICustoReposicaoRepository` no DI do Infra.Data). Requests de query pequenos podem ficar como parâmetros `[FromQuery]` no controller; se precisar de record de request, crie em arquivo novo dentro da pasta da categoria.

## Arquivos por categoria — frontend (`new_agropulse_frontend`)

| Tipo | Arquivo |
|---|---|
| Catálogo (cards da central) | `src/constants/relatorios/{slug}.catalogo.ts` (`RELATORIOS_*`) |
| Rotas | `src/router/relatorios/{slug}.routes.ts` (`relatorios{X}Routes`, já espalhado em `routes.ts`) |
| Service | `src/services/relatorios/{slug}.service.ts` (`relatorio{X}Service`) |
| DTOs | `src/types/dtos/relatorios/{slug}.dto.ts` |
| Composable | `src/composables/relatorios/use{Nome}.ts` (pasta nova por categoria, nomes únicos) |
| Páginas | `src/pages/relatorios/{slug}/Relatorio{Nome}Page.vue` |
| Componentes | `src/components/relatorios/{slug}/{Nome}Tab.vue` |

Relatórios já existentes foram redistribuídos entre os arquivos de rota/catálogo: vendas (Curva ABC, RTV, Barter), margem (Rentabilidade), estoque (Giro), financeiro (Fluxo, Contas, Inadimplência, DRE, DRE por CC, Despesas por CC). Os componentes e páginas antigos continuam em `pages/relatorios/` e `components/relatorios/`.

Rota nova: `path: 'relatorios/{slug}/{relatorio}'`, `name: 'relatorio-{slug}-{relatorio}'`, `meta: { breadcrumb: 'navegacao.relatorio{Nome}', breadcrumbPais: ['navegacao.relatorios'], permissao: Permissoes.Relatorios.Visualizar }`. A chave `navegacao.relatorio{Nome}` precisa existir no i18n de navegação (adicione onde as `navegacao.relatorio*` existentes ficam, em uma linha por relatório, e avise o coordenador se houver conflito).

Card novo: item em `{slug}.catalogo.ts` com `routeName` igual ao `name` da rota e `exigeVerCustos: true` quando o relatório mostra custo/lucro/margem. O campo `permissao` só é usado quando o card aponta para uma tela fora da central.

## Padrão de endpoint (BE)

Controller (herda `RelatorioControllerBase`, que traz `PtBr`, `Valor`, `Quantidade`, `Data`, `EhExportacao` e `ExportarArquivo`):

```csharp
[HttpGet("vendas-por-periodo")]
public async Task<IActionResult> VendasPorPeriodo(
    [FromQuery] DateOnly? de, [FromQuery] DateOnly? ate, [FromQuery] string? anoSafra,
    [FromQuery] string? exportar, CancellationToken cancellationToken)
{
    var result = await service.ObterVendasPorPeriodoAsync(de, ate, anoSafra, cancellationToken);
    if (!result.Success || result.Value is null) return FromResult(result);

    if (EhExportacao(exportar))
    {
        var colunas = new[] { "Periodo", "Receita" };
        var linhas = result.Value.Select(i => (IReadOnlyList<string>)new[] { i.Periodo, Valor(i.Receita) }).ToArray();
        return ExportarArquivo("Vendas por periodo", "vendas-por-periodo", colunas, linhas, exportar!);
    }

    return FromResult(result);
}
```

Service (Application), com `IRelatorioContexto` e `Result<T>`:

```csharp
public async Task<Result<IReadOnlyCollection<VendaPeriodoItemResponse>>> ObterVendasPorPeriodoAsync(
    DateOnly? de, DateOnly? ate, string? anoSafra, CancellationToken ct)
{
    try
    {
        if (!contexto.TryResolveEscopo(out var empresaId, out var unidadeId, out var erro))
            return Result<IReadOnlyCollection<VendaPeriodoItemResponse>>.Fail(erro!);

        var periodo = await contexto.ResolverPeriodoAsync(de, ate, anoSafra, ct);
        var verCustos = await contexto.PodeVerCustosAsync(ct);
        var itens = await domainService.ObterVendasPorPeriodoAsync(empresaId, unidadeId, periodo, ct);
        return Result<IReadOnlyCollection<VendaPeriodoItemResponse>>.Ok(itens.Select(...).ToArray());
    }
    catch (DomainException ex) { return Result<IReadOnlyCollection<VendaPeriodoItemResponse>>.Fail(ex.Message); }
}
```

Domain service: regra, cálculo e agregações que não são só SQL. Repository (Infra.Data): consulta com `AsNoTracking`, sempre filtrando `EmpresaId` (e `UnidadeId`), devolvendo `QueryResults` do Domain. Custos e lucro só saem do service quando `verCustos` (senão `null`, e a resposta leva `verCustos`).

## Filtros comuns e ano-safra

- `de`, `ate` (`DateOnly`, `yyyy-MM-dd`), `anoSafra` (`"2026/27"`), `exportar` (`excel|pdf`).
- `IRelatorioContexto.ResolverPeriodoAsync(de, ate, anoSafra, ct)` devolve `PeriodoRelatorio(De, Ate)` (`DateOnly`) com `DeInicio` e `AteExclusivo` (`DateTime`) prontos para consulta: `data >= p.DeInicio && data < p.AteExclusivo`. `anoSafra` tem precedência; sem filtro = ano-safra atual; só `de` vai até hoje; só `ate` começa no início do ano-safra de `ate`; `ate < de` vira `DomainException` (vira 400 pelo `Result.Fail`).
- O mês de início fica em `empresas.mes_inicio_ano_safra` (padrão 7), editável em `PUT /api/empresas/parametros-comerciais` (`mesInicioAnoSafra`). `IRelatorioContexto.ObterMesInicioAnoSafraAsync` devolve o valor.
- No Domain: `AnoSafra.De(data, mesInicio)`, `AnoSafra.Parse("2026/27", mesInicio)`, `Inicio`, `Fim`, `Rotulo`, `Anteriores(n)`, `AnoSafra.Recentes(hoje, mesInicio, quantidade)`. Para agrupar por safra: `AnoSafra.De(data, mesInicio).Rotulo`.
- `GET /api/relatorios/anos-safra?quantidade=5` alimenta o select do front.

## Custo de reposição (último custo de compra)

`ICustoReposicaoRepository.ObterUltimoCustoCompraAsync(empresaId, unidadeId, IReadOnlyCollection<Guid> produtoIds, ct)` retorna `IReadOnlyDictionary<Guid, CustoReposicaoResult>` (`CustoUnitario`, `Data`). Usa o último recebimento de compra **Confirmado** da unidade (estornados, cancelados e em conferência ficam de fora; itens com quantidade recebida zero também). Injete no Domain Service da categoria (`ICustoReposicaoRepository` no construtor). Produto sem compra não aparece no dicionário. É custo: só exponha com `verCustos`.

## Permissão de custos e exportação

- `verCustos`: `await contexto.PodeVerCustosAsync(ct)`. Sem permissão, campos de custo/lucro/margem vão `null`.
- Exportação: `exportar=excel|pdf` no mesmo endpoint, via `ExportarArquivo(titulo, nomeArquivo, colunas, linhas, exportar)`; valores formatados com `Valor`/`Quantidade`/`Data` da base.
- O contrato `api-contract/relatorios-{slug}.md` (tabela "Rotas" e os Responses) é atualizado por você; o `CHANGELOG.md` do contrato é do coordenador.

## Padrão de página (FE)

Copie `GiroEstoqueTab.vue` + `RelatorioGiroEstoquePage.vue`:

- Page fina: `<relatorio-page-shell titulo subtitulo>` com um único `<...-tab />`.
- Tab: barra `agro-filter-bar` com os filtros, botão "Atualizar" (`agro-btn`) e `RelatorioExportButtons`; `AgroTableSkeleton` no primeiro carregamento, `EmptyState` quando vazio, `q-table` com colunas e `formatarDecimal`/formatters de `utils/formatters`.
- Composable em `composables/relatorios/` chamando o service da categoria, com `carregando`/`exportando`, `useNotificacao` e `useTratarErroFormulario`; download via `baixarArquivo` (`utils/download`).
- Export blob: `exportarBlob(path, formato, params)` de `services/relatorios/exportar.ts` (já usado por `relatorio.service.ts`).
- Componentes até ~150 linhas; tokens `var(--*)`; sem comentários.

### Componentes e utilitários comuns

- `components/relatorios/RelatorioFiltroPeriodo.vue`: `v-model` de `FiltroPeriodoRelatorio` (`{ de?, ate?, anoSafra? }`). Escolher ano-safra preenche e desabilita as datas; limpar volta ao manual.
- `utils/relatorios.ts`: `FiltroPeriodoRelatorio` e `filtroPeriodoParaParams(filtro)` (com `anoSafra` envia só ele). Use no params do service.
- `composables/useAnosSafra.ts`: carrega uma vez (cache de módulo); `opcoes`, `anoSafraAtual`, `buscar(rotulo)`.
- `services/relatorios/comum.service.ts`: `relatorioComumService.listarAnosSafra`.

Selects reutilizáveis para filtros:

- Cliente: `components/relatorios/FiltroClienteSelect.vue` (v-model `string | null`).
- Produto: `AgroSelectCadastro` com `entidade="produto"` (e `useProdutoOpcoesEstoque` para opções/rótulos).
- Unidade, fornecedor, usuário/vendedor: `AgroSelectCadastro` com `entidade="unidade" | "fornecedor" | "usuario"` (`constants/select-cadastro.ts`); vendedores: `useVendedoresVisita`.
- Escopo financeiro (unidade/CNPJ): `components/financeiro/FiltroEscopoSelect.vue`.

## Verificação

- BE: `dotnet build BDG.AGRO.slnx` e `dotnet test tests/BDG.AGRO.Tests --filter "FullyQualifiedName~Relatorio{X}"`. Três testes de integração (`SuperHostFlowIntegrationTests`, `NfeMultiTenantIntegrationTests` x2) já falham antes desta fundação.
- FE: `npm run build` (type-check).
