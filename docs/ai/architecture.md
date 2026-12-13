# Arquitetura do frontend

## Fluxo

```
Page/Component → Composable → Service → boot/axios → API
                     ↕
                Store (só estado global)
```

| Camada | Faz | Não faz |
|---|---|---|
| Page (`pages/{dominio}/{Nome}Page.vue`) | Compõe a tela, lê parâmetros da rota, delega ao composable | HTTP, importar `services/`, regra de negócio |
| Component (`components/{dominio}/`) | Renderiza props, emite eventos | Buscar os próprios dados por service |
| Composable (`composables/use{Nome}.ts`) | Chama o service, guarda o estado da feature (`ref`, `carregando`, `salvando`), avisa o usuário e navega | Chamar `api` direto, manipular layout |
| Service (`services/{dominio}.service.ts`) | Uma função por endpoint, retorna `Promise<T>` | Notificação, router, store, engolir erro |
| Store (`stores/`) | Estado compartilhado entre rotas | Notificação, router, dados de uma tela só |
| Util (`utils/`) | Função pura: formatação, rótulo, mapper | Efeito colateral, reatividade |

Stores que existem: `auth`, `notificacao`, `onboarding`, `plataforma`. Uma tela de cadastro ou listagem **não** cria store.

Há pages antigas que importam service direto. Não copie; ao mexer nelas, mova a chamada para um composable.

## Onde colocar

| O quê | Onde |
|---|---|
| DTO da API | `types/dtos/{dominio}.dto.ts` |
| Envelope e erro HTTP | `types/api/api.ts` |
| Tipo de domínio diferente do DTO | `types/entidades/` |
| Conversão DTO ↔ formulário | `utils/mappers/` |
| Enums espelhados da API | `constants/enums.ts` |
| Rota | `router/routes.ts`, com `meta` |
| Rota, catálogo e DTO de relatório | por categoria, ver `docs/relatorios-implementacao/relatorios-estrutura.md` |
| Item de menu | `constants/navegacao-modulos.ts` |
| Componente reutilizável | `components/ui/` ou `components/shared/` |

Não criar `hooks/`, `helpers/`, `features/`, `models/` nem `api/`. Importar sempre por alias (`composables/…`, `types/…`).

Só `AppPageHeader` e `AgroBtn` são globais (`boot/components.ts`). Os demais componentes são importados.

## Feature de exemplo

CFOP, do service à tela:

- `types/dtos/fiscal-gestao.dto.ts`
- `services/fiscal-gestao.service.ts`
- `composables/useCfops.ts`
- `pages/fiscal/CfopListPage.vue`
- `components/fiscal/RelacionarCfopSaidaDialog.vue`

```typescript
export function useCfops() {
  const itens = shallowRef<CfopDto[]>([]);
  const carregando = ref(false);
  const { erro } = useNotificacao();
  const { mensagem } = useTratarErroFormulario();

  async function carregar(): Promise<void> {
    carregando.value = true;
    try {
      itens.value = await fiscalGestaoService.listarCfops();
    } catch (e) {
      erro(mensagem(e));
      itens.value = [];
    } finally {
      carregando.value = false;
    }
  }

  return { itens, carregando, carregar };
}
```

## Permissões

O backend é quem autoriza. O front só esconde o que o usuário não pode usar.

- **Matriz perfil × área:** `constants/matriz-permissoes.ts` espelha `MatrizPermissoesPorPerfil` do backend. Mudou lá, muda aqui no mesmo trabalho. Contrato: `../new_agropulse_backend/api-contract/permissoes.md`.
- **Slugs:** `constants/permissoes.ts`. Exceção pontual por perfil entra em `OverridesSlugPorPerfil` (ex.: Vendedor edita cliente sem editar os outros cadastros).
- **Rota:** `meta.permissao: Permissoes.X.Y`. O guard de `router/index.ts` faz a checagem; não repita na page.
- **Botão ou seção:** `usePermissao()` → `possuiPermissao(slug)` ou `pode(area, nivel)`. Nunca `if (perfil === …)`.
- **Custo e margem:** só `useVerCustos()`, que consulta a permissão granular na API.
- **Carteira e unidade:** a API já devolve filtrado. Não refiltre no front.

Outras chaves de `meta`: `layout`, `publica`, `convidado`, `requerAuth`, `requerUnidade`, `requerSuperHost`, `requerIndustria`, `ocultoRevenda`, `requerMultiUnidade`. Tipos em `router/typed-router.d.ts`.

## Identificadores

Produto, tabela de preço, categoria, condição de pagamento e centro de custo não têm campo de código na tela: mostre nome ou descrição. Unidade de medida e unidade operacional têm código digitado.

Nunca mostre GUID ao usuário. Use nome ou número do registro.

## Tamanho e qualidade

- Componente até ~150 linhas; acima disso, dividir.
- TypeScript `strict`, sem `any`.
- `defineProps<{…}>()` e `defineEmits<{…}>()` tipados, `<style scoped>`.
- Data "de hoje" com `hojeIso()` de `utils/formatters.ts`, nunca `toISOString().slice(0, 10)`: ele usa UTC e vira o dia seguinte à noite.
