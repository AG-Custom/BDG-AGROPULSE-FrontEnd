# 03 — Componentes

> Base: **Quasar 2** customizado via tokens AgroPulse. Antes de usar `q-btn`, `q-card` ou `q-select` cru, veja se há wrapper em `components/ui/`.

## Padrão de documentação

Cada componente segue: Anatomia → Estados → Variantes → Tamanhos → Comportamento → Quando usar/não usar → Exemplo.

## Estados universais

Todos os componentes interativos suportam os estados definidos em [07-states.md](./07-states.md).

---

## Button (`q-btn`)

### Anatomia
Label + ícone opcional (leading/trailing). Sem gradiente.

### Variantes

| Variante | Quasar | Uso |
|---|---|---|
| Primary | `color="primary" unelevated` | Ação principal (Salvar, Confirmar) |
| Secondary | `color="primary" outline` | Ação secundária (Cancelar fluxo alternativo) |
| Ghost | `flat color="primary"` | Ações terciárias, toolbars |
| Danger | `color="negative" unelevated` | Excluir, ações destrutivas |
| Neutral | `outline color="grey-7"` | Cancelar |

### Tamanhos

| Size | Quasar | Altura |
|---|---|---|
| SM | `size="sm"` | 32px |
| MD | default | 40px |
| LG | `size="lg"` | 48px |

### Estados
Default, Hover (`color.hover`), Active, Focus (ring), Disabled, Loading (`:loading="true"`).

### Comportamento
- **Capitalização:** labels em frase/título (`Criar nova`, `Salvar`) — **nunca** caixa alta automática. Global: `.q-btn { text-transform: none }` + `AgroBtn` com `no-caps`
- Loading substitui label por spinner — **nunca** spinner + label simultâneos
- `:disable="loading"` automático
- Transição: `duration.fast`

### Quando usar
Ações que modificam dados, confirmam fluxos, navegam.

### Quando não usar
Links inline (usar `<router-link>` ou `q-btn flat` com `to`).

### ✅ Exemplo
```vue
<q-btn color="primary" unelevated label="Salvar" :loading="salvando" @click="salvar" />
<q-btn flat label="Cancelar" @click="cancelar" />
```

### ❌ Anti-pattern
```vue
<q-btn style="background: #1e8a4a" label="Salvar" />
<q-btn glossy elevated label="Salvar" />
```

---

## Input (`q-input`)

### Anatomia
Label flutuante + field + hint/error + ícone opcional.

### Variantes
- `outlined` — **padrão AgroPulse**
- `filled` — não usar
- `borderless` — filtros inline, search bars

### Tamanhos
- **Formulários** (`.agro-formulario`): ~40px — densidade compacta padrão
- **Filtros / barras**: `dense` explícito
- Login/auth: altura padrão Quasar (mais respiração)

### Estados
Default, Focus (border `color.border.focus`), Error (`error` + `error-message`), Disabled, Readonly.

### Comportamento
- Label sempre visível ( outlined )
- Error message abaixo do field
- `lazy-rules` para validação on blur/submit

### ✅ Exemplo
```vue
<q-input
  v-model="nome"
  outlined
  label="Nome do cliente"
  hint="Razão social ou nome completo"
  :error="!!erros.nome"
  :error-message="erros.nome"
/>
```

---

## TextArea (`q-input type="textarea"`)

Mesmas regras de Input. `autogrow` para textos variáveis. Min-rows: 3.

---

## Checkbox (`q-checkbox`)

### Variantes
Default, indeterminate (seleção parcial em tabelas).

### Comportamento
Label à direita. Área clicável inclui label. Cor: `color="primary"`.

---

## Radio (`q-radio` / `q-option-group`)

Agrupados via `q-option-group`. Sempre com label visível. Vertical stack em forms.

---

## Switch (`q-toggle`)

Para configurações on/off imediatas (sem submit). Label descritivo à esquerda.

---

## Select (`q-select`)

### Variantes
`outlined`, `emit-value`, `map-options` para objetos.

### Comportamento
- Max visible options: 8 (scroll)
- `use-input` + `filter` para listas > 20 itens
- Loading: `:loading` no select, não overlay

---

## Combobox
Implementado via `q-select` com `use-input` e `@filter`. Ver Select.

---

## DatePicker (`q-date` + `q-popup-proxy`)

### Comportamento
- Input readonly + popup — nunca inline exceto filtros de relatório
- Formato display: `DD/MM/YYYY` (pt-BR)
- Range: `q-date range` para filtros de período de safra

---

## Card (`AgroCard`)

`q-card` flat e com borda, no padding do sistema. Prop `interactive` (hover) e slots `header`, `default` e `footer`.

```vue
<agro-card>
  <template #header>Dados gerais</template>
  <!-- conteúdo -->
</agro-card>
```

Use no lugar de `q-card` em páginas. Sem `shadow-*`.

---

## Menu de ações da linha (`AgroAcoesMenu`)

Botão "Ações" da última coluna das listagens, com visualizar, editar, ativar/inativar e excluir.

| Props | Uso |
|---|---|
| `mostrarVisualizar`, `mostrarEditar`, `mostrarStatus`, `mostrarExcluir` | Quais itens aparecem (excluir vem desligado) |
| `podeVisualizar`, `podeEditar`, `podeAlterarStatus`, `podeExcluir` | Item visível, mas desabilitado |
| `visualizarTo`, `editarTo` | Rota do item |
| `ativo` | Alterna "Inativar" e "Ativar" |
| `loadingStatus`, `loadingExcluir`, `disable` | Estado do botão |
| `visualizarLabel`, `editarLabel`, `desabilitarLabel`, `ativarLabel`, `excluirLabel` | Rótulos |

Eventos: `visualizar`, `editar`, `desabilitar`, `ativar`, `excluir`.

---

## Select de cadastro (`AgroSelectCadastro`)

Select `outlined` ligado a um cadastro. Com a lista vazia, mostra "Cadastrar" (abre em nova aba) e "Atualizar".

```vue
<agro-select-cadastro
  v-model="form.clienteId"
  :entidade="SelectCadastroEntidade.Cliente"
  :options="clienteOpcoes"
  :loading="carregandoClientes"
  label="Cliente"
  @atualizar="carregarClientes"
/>
```

Props: `entidade` (de `constants/select-cadastro.ts`), `options`, `loading`, `label`, `desabilitarCadastro`. O restante vai para o `q-select`. Cadastro novo precisa de entrada em `SelectCadastroEntidadeConfig`.

---

## Dinheiro (`AgroMoneyInput`)

`v-model` em **string** com máscara (`1.234,56`) e prefixo `R$`. Converta para número no mapper ou no composable, com as funções de `utils/formatters.ts`.

---

## Botões AgroPulse (`AgroBtn`, `AgroIconBtn`)

- `AgroBtn` (global): aceita tudo do `q-btn`, com `no-caps`, tooltip e `aria-label` a partir do `label`. `descricao` troca o texto do tooltip, útil em botão só de ícone.
- `AgroIconBtn`: ícone com tooltip. `descricao` é obrigatória; `clicavel` controla o cursor. É um `q-icon`, sem foco de teclado: para ação importante use `AgroBtn`.

---

## Importação por planilha (`ImportacaoPlanilhaDialog`)

`v-model`, `tipo` (ver `ImportacaoTipo` em `types/dtos/importacao.dto.ts`) e evento `importado`. Baixa o modelo, envia e mostra os erros por linha. Fica em `components/shared/`.

---

## Modal (`q-dialog`)

### Anatomia
Overlay sólido + panel centralizado.

### Config
```vue
<q-dialog v-model="aberto" persistent>
  <q-card style="min-width: 400px; max-width: 560px">
    <q-card-section class="text-h6">Título</q-card-section>
    <q-card-section><!-- conteúdo --></q-card-section>
    <q-card-actions align="right">
      <q-btn flat label="Cancelar" v-close-popup />
      <q-btn color="primary" unelevated label="Confirmar" />
    </q-card-actions>
  </q-card>
</q-dialog>
```

### Comportamento
- Overlay: `color.overlay` — **sem backdrop-filter**
- Animação: fade 180ms — sem scale/bounce
- `persistent` para confirmações destrutivas
- Escape fecha (exceto persistent + operação crítica)

---

## Drawer (`q-drawer`)

Sidebar app + drawers contextuais (filtros). Overlay em mobile, persistente em desktop.

Largura: `260px`. Sem animação slide longa — default Quasar OK (240ms max).

Sidebar do app usa fundo verde-floresta escuro (tokens `color.sidebar.*`) — ver [13-navigation.md](./13-navigation.md).

---

## Dialog
Alias de Modal. Mesmas regras.

---

## Aviso (`useNotificacao`)

`useNotificacao()` devolve `sucesso(mensagem)` e `erro(mensagem)`. Dentro do sistema sai pelo `messageService` (SweetAlert2); nas telas de login, pelo `Notify` do Quasar. Nunca chame `Notify.create` nem `Swal` direto.

Confirmações, também pelo `messageService`, sempre num composable:

| Função | Uso |
|---|---|
| `confirmar` | Inativar, cancelar, trocar contexto |
| `confirmarComJustificativa` | Ação que a API exige `justificativa` |
| `confirmarDestrutivo` | Irreversível: pede justificativa e digitação |

---

## Alert (`q-banner`)

Inline, contextual, persistente. Dentro de forms/páginas — não flutuante.

```vue
<q-banner v-if="aviso" class="bg-warning-50 text-warning-700" rounded>
  Safra em período de entressafra — alguns relatórios podem estar incompletos.
</q-banner>
```

---

## Badge (`AgroBadge`)

Props: `label`, `variant?` (`default` | `success` | `warning` | `error` | `info` | `accent`).

Status de registro usa as funções de `utils/status-badge.ts`, nunca o enum cru:

```vue
<agro-badge :label="rotuloStatus(row.status)" :variant="varianteStatus(row.status)" />
```

Legenda de cores: [16-status-badges.md](./16-status-badges.md). `q-badge` só para contador.

---

## Avatar (`q-avatar`)

Círculo (`radius.full`). Fallback: iniciais do nome. Tamanhos: 32, 40, 48px.

---

## Breadcrumb

Vem de `meta.breadcrumb` e `meta.breadcrumbPais` da rota.

---

## Tabs (`q-tabs` + `q-tab-panels`)

### Comportamento
- Horizontal scroll em mobile
- Indicador: linha `color.primary.500`, 2px
- Sem animação de slide entre panels (instant ou fade rápido)
- Ícone + label em desktop, só label em mobile

---

## Accordion (`q-expansion-item`)

Para filtros avançados, FAQs, seções colapsáveis. Um aberto por vez em filtros.

---

## Menu (`q-menu`)

Dropdown de ações. Trigger: botão ghost ou icon button. Sempre com `anchor`/`self` definidos.

---

## Navbar
Implementado via `q-header` + `q-toolbar` em `MainLayout.vue`.

---

## Sidebar
Implementado via `q-drawer` + `AppSidebar.vue`. Ver [13-navigation.md](./13-navigation.md).

---

## Pagination (`q-pagination`)

### Comportamento
- Boundary numbers: 1 ... 5 6 7 ... 20
- Input de página para datasets > 100 páginas
- `max-pages: 7`

---

## Table (`q-table`)

### Anatomia
Header sticky + rows + paginação + slot de filtros acima.

### Config padrão
```vue
<q-table
  flat
  bordered
  row-key="id"
  :rows="rows"
  :columns="columns"
  :loading="loading"
  :pagination="paginacao"
  @request="onRequest"
>
  <template #no-data>
    <empty-state titulo="Nenhum registro" />
  </template>
</q-table>
```

### Comportamento
- Primeiro carregamento: `AgroTableSkeleton` no lugar da tabela — **não** `q-inner-loading`
- Recargas: barra linear no topo (`loading` prop) — **não** overlay opaco
- Hover row: `color.hover` com transição
- Header: fundo `color.bg.subtle`, th uppercase xs semibold letter-spacing wide em `color.text.secondary`
- Células: `tabular-nums`; paginação/bottom em `color.text.secondary` sm
- Seleção: checkbox coluna esquerda
- Ações: coluna fixa direita
- Empty: componente Empty State — nunca tabela vazia sem mensagem

---

## Data Grid
Alias de Table com colunas configuráveis, filtros avançados e export. Mesmas regras + virtual scroll para > 500 rows.

---

## Tooltip (`q-tooltip`)

Delay: 400ms. Max-width: 240px. Apenas informação complementar — nunca conteúdo essencial.

---

## Popover
Implementado via `q-menu` com conteúdo rico. Max-width: 320px.

---

## Skeleton (`q-skeleton`, `AgroTableSkeleton`, `AgroFormSkeleton`)

### Wrappers AgroPulse

| Componente | Props | Uso |
|---|---|---|
| `AgroTableSkeleton` (`components/ui/`) | `linhas` (default 5), `colunas` (default 5) | Primeiro carregamento de listagens — imita tabela com header `bg.subtle` e linhas de 52px |
| `AgroFormSkeleton` (`components/ui/`) | `campos` (default 6) | Primeiro carregamento de formulários — grid 2 colunas ≥960px, label + QInput skeleton |

```vue
<agro-table-skeleton v-if="carregandoInicial" :colunas="4" />
<q-table v-else flat bordered ... />
```

### Quando usar
Carregamento de conteúdo com layout conhecido (cards, tabela, formulário, header).

### Quando não usar
- Ações de botão (usar `:loading`)
- Tela inteira (usar skeleton por seção)
- Dados que carregam < 200ms (não mostrar skeleton)
- Recargas de tabela (usar `:loading` linear do q-table)

### Comportamento
- Animação: fade/pulse sutil — sem shimmer pesado
- Formato espelha conteúdo final (retângulo para texto, quadrado para avatar)

---

## Spinner (`q-spinner`)

### Quando usar
Dentro de botões (`:loading`), inline em estados pontuais de auth (ConfirmEmail, SelecionarUnidade).

### Quando não usar
- Fullscreen overlay — **proibido**
- `q-inner-loading` em páginas de formulário/listagem — usar `AgroFormSkeleton`/`AgroTableSkeleton`
- Substituir skeleton em layouts conhecidos
- Múltiplos spinners na mesma viewport

Tamanho padrão inline: 24px. Cor: `color.primary.500`.

---

## Empty State (`EmptyState`)

Props: `titulo`, `descricao?`, `icon?` (padrão `inbox`). O slot default recebe o botão de ação.

```vue
<empty-state titulo="Nenhuma safra cadastrada" descricao="Cadastre a primeira para começar." icon="agriculture">
  <agro-btn color="primary" unelevated label="Nova safra" :to="{ name: 'safra-nova' }" />
</empty-state>
```

Use em lista vazia, busca sem resultado e módulo não configurado.

---

## MetricTile (`MetricTile.vue`)

Componente existente — tile de KPI para dashboards.

Props: `label`, `value`, `icon`, `trend?`, `accent?`.

- Ícone 24px em container 44px (`icon.bg.primary` ou `icon.bg.accent` com `accent`)
- Valor em JetBrains Mono (`typography.metric.*`) com `tabular-nums`
- Card `flat bordered` com `radius.lg` + `.agro-card-interactive`

---

## AgroLogo (`AgroLogo.vue`)

Marca AgroPulse — quadrado com gradiente `primary.400 → forest.900`, folha translúcida branca (16%) e linha de pulso (ECG) branca; wordmark em Sora com "Pulse" em `primary.600`.

Props: `size` (`sm`/`md`/`lg`), `showText` (default `true`), `inverse` (default `false`).

- `inverse` — para fundos escuros (sidebar, painel de marca): texto em `sidebar.text`, "Pulse" em `primary.300`
- Favicon derivado da marca em `public/favicon.svg`; `<meta name="theme-color" content="#0f2818">` (forest.900)

---

## AppPageHeader (`AppPageHeader.vue`)

Componente existente — título + subtítulo + slot de ações à direita, com barra de destaque `border.width.accent`.

---

## Hierarquia de componentes

```
Quasar primitivo (q-btn, q-input)
  ↓ customização via tokens/quasar.variables
AgroPulse wrapper (AgroCard, AgroBadge, EmptyState…) — quando padrão se repete 3+ vezes
  ↓ composição
Feature component (ClienteForm, SafraTable) — em components/{dominio}/
  ↓ composição
Page
```
