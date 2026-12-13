# Troubleshooting — AgroPulse Frontend

> Registro de problemas conhecidos, sintomas, causas e soluções. Consulte antes de debugar ou ao encontrar comportamento estranho.

Formato de cada entrada:

| Campo | Descrição |
|---|---|
| **ID** | Identificador único |
| **Sintoma** | O que o usuário/dev vê |
| **Causa** | Por que acontece |
| **Solução** | Como corrigir |
| **Prevenção** | Como evitar no futuro |

---

## Navegação e Router

### NAV-001 — Tela branca ao navegar entre páginas (precisa F5)

| | |
|---|---|
| **Sintoma** | Clicar em link interno ou entrar no sistema mostra tela branca. F5 carrega a página corretamente. |
| **Causa** | Vue Router **reutiliza** componentes de layout quando a rota muda mas o componente pai é o mesmo (ou quando duas rotas compartilham `path: '/'`). O `<router-view>` não remonta o filho. Com Quasar `q-layout`, o problema é mais visível. |
| **Solução** | 1. **Nunca** ter dois route records com o mesmo `path` apontando para layouts diferentes.<br>2. Usar paths exclusivos: `/login`, `/confirm-email`, `/primeiro-acesso`, `/` (dashboard).<br>3. Adicionar `:key` nos `router-view`:<br>&nbsp;&nbsp;• `App.vue` → key por `meta.layout` (`auth` \| `main`)<br>&nbsp;&nbsp;• `AuthLayout.vue` / `MainLayout.vue` → key por `$route.name` |
| **Prevenção** | Ao criar rotas, cada layout distinto deve ter path único ou `meta.layout` + key no `App.vue`. Ver `src/router/routes.ts` e `src/App.vue`. |
| **Status** | ✅ Corrigido em 2026-07-05 |

**Referência de código:**

```vue
<!-- App.vue -->
<router-view v-slot="{ Component, route }">
  <component :is="Component" :key="layoutKey(route)" />
</router-view>
```

```typescript
// routes.ts — meta.layout distingue auth vs main
meta: { layout: 'auth' }  // /login, /confirm-email, /primeiro-acesso
meta: { layout: 'main' }  // rota /
```

---

### NAV-002 — Tela branca após login bem-sucedido

| | |
|---|---|
| **Sintoma** | Login retorna 200, tokens salvos, mas dashboard não aparece até F5. |
| **Causa** | Mesma raiz do NAV-001: transição de `AuthLayout` → `MainLayout` com rotas ambíguas em `/`. Também `router.push('/')` pode conflitar quando auth também estava registrado em `/`. |
| **Solução** | 1. Rotas auth em paths dedicados (`/login`, não filho ambíguo de `/`).<br>2. Após login usar `router.replace({ name: 'dashboard' })` em vez de `router.push('/')`.<br>3. `meta.layout` + key em `App.vue`. |
| **Prevenção** | Sempre redirecionar por **nome de rota** (`name: 'dashboard'`) após auth. |
| **Status** | ✅ Corrigido em 2026-07-05 |

---

### NAV-003 — Usuário autenticado acessa /login

| | |
|---|---|
| **Sintoma** | Logado e consegue ver tela de login. |
| **Causa** | Rota pública sem guard de convidado. |
| **Solução** | `meta.convidado: true` + guard em `router/index.ts` redireciona para dashboard se autenticado. |
| **Prevenção** | Toda rota só para visitantes deve ter `meta.convidado: true`. |
| **Status** | ✅ Implementado |

---

## API e HTTP

### API-001 — 404 porque falta `/api` na URL

| | |
|---|---|
| **Sintoma** | A aba Network mostra `/auth/login` em vez de `/api/auth/login`. |
| **Causa** | `VITE_API_URL` sem o sufixo `/api`. |
| **Solução** | Em dev, `VITE_API_URL=/api` no `.env.local`: o proxy do Vite repassa para `https://localhost:7206`. Com URL absoluta, inclua `/api` no fim. |
| **Prevenção** | Nos services o path não repete `/api`. |

---

### API-002 — Erro de conexão, CORS ou certificado em dev

| | |
|---|---|
| **Sintoma** | "Não foi possível conectar à API". Console com CORS ou falha de certificado. |
| **Causa** | Backend parado, ou `VITE_API_URL` com URL absoluta, que pula o proxy. |
| **Solução** | Subir a API e usar `VITE_API_URL=/api`. O proxy do `vite.config.ts` ignora o certificado local (`secure: false`) e evita CORS. |

---

## Autenticação

### AUTH-001 — Tela ou item de menu some para um perfil

| | |
|---|---|
| **Sintoma** | A rota redireciona para o dashboard, ou o item não aparece no menu. |
| **Causa** | O perfil não alcança a permissão. O front calcula os slugs pela matriz de `constants/matriz-permissoes.ts`. |
| **Solução** | Conferir o nível do perfil na área e o slug em `meta.permissao`. Se a matriz do backend mudou, espelhar aqui. |
| **Prevenção** | Alterar as duas matrizes no mesmo trabalho. |

---

### AUTH-002 — Link de e-mail abre a porta errada

| | |
|---|---|
| **Sintoma** | O link de confirmação ou de primeiro acesso abre outro endereço. |
| **Causa** | `Auth:FrontendBaseUrl` do backend não aponta para o front. O padrão é `http://localhost:9000`. |
| **Solução** | Ajustar `Auth:FrontendBaseUrl` no ambiente. |

---

### AUTH-004 — 403 com a área liberada na matriz

| | |
|---|---|
| **Sintoma** | A tela abre, mas a ação responde 403. Ex.: perfil Fiscal ao emitir ou cancelar nota. |
| **Causa** | Algumas operações exigem o papel `Administrador` (perfis Diretor e Administrador), além da área. |
| **Solução** | Conferir a seção "Papel `Administrador`" de `../new_agropulse_backend/api-contract/permissoes.md`. Se a regra deve mudar, é no backend. |

---

### AUTH-003 — Fluxo SuperHost / sistema fechado

| | |
|---|---|
| **Sintoma** | SuperHost sem empresa cai no dashboard ou usuário tenta cadastro público. |
| **Causa** | Cadastro público e onboarding self-service foram removidos. |
| **Solução** | Guard: `precisaConsolePlataforma` → `/plataforma`. Criar empresa via console; acessar com `POST /auth/selecionar-empresa`. |
| **Prevenção** | Não reintroduzir `/cadastro` nem `/onboarding` self-service. |
| **Status** | ✅ Implementado em 2026-08-03 |

**Fluxo esperado (SuperHost):**

1. `/login` → `isSuperHost` + `requiresEmpresaSelection`
2. `/plataforma` → listar/criar empresas
3. Acessar → `selecionar-empresa` → (opcional) unidade → dashboard

---

## UI / Quasar

### UI-001 — q-layout aninhado ou página sem q-page

| | |
|---|---|
| **Sintoma** | Conteúdo não aparece ou layout quebrado. |
| **Causa** | Páginas dentro de `q-layout` devem usar `<q-page>`. |
| **Solução** | Envolver conteúdo em `<q-page class="...">`. |
| **Prevenção** | Seguir padrão das pages em `pages/auth/` e `pages/dashboard/`. |
| **Status** | 📘 Referência |

---

## Ambiente e Build

### ENV-001 — Variáveis de ambiente não aplicam

| | |
|---|---|
| **Sintoma** | API URL errada mesmo após editar `.env`. |
| **Causa** | Vite só carrega `.env.local` / `.env` na **inicialização**. |
| **Solução** | Reiniciar `npm run dev` após alterar env. |
| **Prevenção** | Copiar `.env.example` → `.env.local` no setup inicial. |
| **Status** | 📘 Referência |

---

## Checklist rápido — "Tela branca"

1. [ ] Duas rotas com mesmo `path` e layouts diferentes? → Separar paths
2. [ ] `App.vue` tem `:key` no router-view por layout?
3. [ ] Layouts têm `:key` no router-view interno?
4. [ ] Após login usa `router.replace({ name: 'dashboard' })`?
5. [ ] Console do browser tem erro JavaScript?
6. [ ] Componente da page usa `<q-page>`?

---

## Como registrar novo problema

Ao resolver um bug recorrente, adicione entrada neste arquivo:

```markdown
### CATEG-XXX — Título curto

| | |
|---|---|
| **Sintoma** | ... |
| **Causa** | ... |
| **Solução** | ... |
| **Prevenção** | ... |
| **Status** | ✅ Corrigido em YYYY-MM-DD |
```

Categorias: `NAV`, `API`, `AUTH`, `UI`, `ENV`.

---

## Referências

- [Arquitetura](./architecture.md)
- [Design System](./design-system/README.md)
- Rotas: `src/router/routes.ts`
- Guard: `src/router/index.ts`
