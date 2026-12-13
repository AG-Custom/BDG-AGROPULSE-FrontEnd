# API e HTTP

Contrato: `../new_agropulse_backend/api-contract/`. Comece pelo `README.md` (índice) e leia o `.md` do módulo antes de criar ou mudar service ou DTO. Se o campo não existe no contrato, ele nasce primeiro no backend.

## Cliente (`boot/axios.ts`)

- `baseURL` = `VITE_API_URL ?? '/api'`. Nos services o path **não** repete `/api`: `api.get('/clientes')`.
- `withCredentials: true`. Os tokens ficam em cookies HttpOnly; não há header `Authorization` nem JWT no storage.
- O interceptor abre o envelope `{ success, data, error }`: `response.data` já é o `data`. Nunca `.data.data`.
- Resposta 204 passa sem corpo: use `.then(() => undefined)`.
- 401 fora das rotas de auth chama `/auth/refresh` uma única vez, mesmo com várias requisições em paralelo, e repete a original.
- A sessão vem de `GET /auth/session`, chamada pela `auth.store`. Não existe `/auth/me`.

## Service

```typescript
import { api } from 'boot/axios';

export const clienteService = {
  listar(params?: ListarClientesParams): Promise<ClienteDto[]> {
    return api.get<ClienteDto[]>('/clientes', { params }).then((r) => r.data);
  },

  inativar(id: string, payload: InativarDto): Promise<void> {
    return api.patch(`/clientes/${id}/inativar`, payload).then(() => undefined);
  },
};
```

- Objeto literal, um arquivo por domínio. Sem classe.
- Só `services/` e `boot/` importam `boot/axios`.
- Arquivo para baixar: `responseType: 'blob'` no service e `baixarArquivo()` de `utils/download.ts` no composable.
- Upload: `FormData`.

## Erros

Toda falha chega ao composable como `ApiError` (`types/api/api.ts`):

```typescript
interface ApiError {
  code?: ApiErrorCode;
  message: string;
  status: number;
  fields?: Record<string, string>;
}
```

- `status: 0` é falha de conexão.
- `message` já vem em português, pronta para exibir. Não traduza nem reescreva.
- Parse e normalização ficam em `utils/api-error.ts`.

No composable:

```typescript
const { erro } = useNotificacao();
const { mensagem, errosPorCampo } = useTratarErroFormulario();

try {
  await clienteService.inativar(id, payload);
} catch (e) {
  erro(mensagem(e));
}
```

`errosPorCampo(e)` devolve `{ campo: mensagem }` para os campos do formulário. Nunca deixe `catch` vazio.

## DTO e mapper

O tipo do service é o DTO do contrato, em `types/dtos/`. Crie mapper em `utils/mappers/` só quando o formulário usa formato diferente do payload, como dinheiro com máscara ou data.

## Regra de negócio

Total, imposto, elegibilidade e transição de status vêm prontos da API. Se falta na resposta, acrescente no backend e no contrato.
