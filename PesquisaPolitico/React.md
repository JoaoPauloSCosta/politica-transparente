# 🟦 Estrutura de Pastas (Next.js – App Router)

```text
src/
 ├─ app/
 │   ├─ (routes)/
 │   │    ├─ dashboard/
 │   │    │    ├─ page.tsx
 │   │    │    ├─ layout.tsx
 │   │    │    ├─ loading.tsx
 │   │    │    └─ error.tsx
 │   │    └─ ...
 │   ├─ api/
 │   │    ├─ users/
 │   │    │    └─ route.ts
 │   │    └─ ...
 │   ├─ layout.tsx
 │   └─ globals.css
 │
 ├─ components/
 │   ├─ ui/
 │   │    ├─ Button.tsx
 │   │    ├─ Input.tsx
 │   │    └─ ...
 │   ├─ shared/
 │   │    ├─ Header/
 │   │    │    └─ Header.tsx
 │   │    └─ ...
 │   └─ domain/
 │        ├─ user/
 │        │    ├─ UserCard.tsx
 │        │    └─ UserList.tsx
 │        └─ ...
 │
 ├─ hooks/
 │   ├─ useUser.ts
 │   └─ useDebounce.ts
 │
 ├─ lib/
 │   ├─ http/
 │   │    ├─ client.ts
 │   │    └─ interceptors.ts
 │   ├─ auth/
 │   │    └─ auth.ts
 │   ├─ utils/
 │   │    ├─ formatDate.ts
 │   │    └─ deepMerge.ts
 │   └─ config/
 │        └─ env.ts
 │
 ├─ services/
 │   ├─ user/
 │   │    ├─ user.service.ts
 │   │    └─ user.repository.ts
 │   └─ ...
 │
 ├─ state/
 │   ├─ stores/
 │   └─ actions/
 │
 ├─ shared/
 │   ├─ types/
 │   │    ├─ user.dto.ts
 │   │    └─ index.ts
 │   └─ constants/
 │        └─ roles.ts
 │
 ├─ tests/
 │   └─ ...
 │
 └─ styles/
     ├─ globals.css
     └─ variables.css
```

---

# 🟩 Princípios de Arquitetura

## 1. Hooks como substitutos dos “composables” do Nuxt

Toda lógica de domínio reutilizável deve ser movida para `src/hooks`.

Hooks seguem padrão React:

- `useXyz` sempre em camelCase

Cada hook deve respeitar segregação:

### Hooks de infraestrutura
- Chamadas HTTP
- Cache
- Persistência

### Hooks de domínio
- Regras de negócio da feature

Exemplo:

```ts
useUserProfile()
```

---

## 2. Separação Interface vs. Domínio

### Components
UI pura. Sem regras de domínio.

### Hooks
Regras de negócio e coordenação de dados.

### Services
Comunicação com API, tratativa de DTOs e repositórios.

### lib/utils
Funções auxiliares sem estado.

### Fluxo recomendado

```text
Component → Hook de Domínio → Service → HTTP Client
```

---

## 3. Server Components vs. Client Components

### Server Components (default)

São o modo ideal para pages, layouts e componentes sem interação.

Responsáveis por:

- Fetching de dados seguro
- Renderização inicial otimizada
- Interações com banco/serviços internos usando server actions

---

### Client Components

Necessários quando houver:

- Estado (`useState`)
- Efeitos (`useEffect`)
- Eventos UI (`onClick`, `onChange`)
- Uso de libs 100% client-side

Exemplos:

- Charts
- Animation libs

### Regra

```tsx
"use client"
```

Deve ser usado apenas quando absolutamente necessário.

---

## 4. State Management

Preferir:

- Zustand
- Jotai

Motivo:

- Melhor granularidade
- Menos renders desnecessários

Evitar contextos globais desnecessários.

Cada domínio deve possuir sua store isolada em:

```text
src/state/stores/
```

---

## 5. API e Server Actions

### Rotas API

```text
app/api/{module}/route.ts
```

Devem ser pequenas e delegar lógica para Services.

### Server Actions

Usar apenas para:

- Operações de curta duração
- Operações diretamente ligadas à UI

---

# 🟧 Regras de Nomenclatura

## Componentes

- PascalCase

Exemplos:

```text
UserCard.tsx
HeaderMenu.tsx
```

---

## Hooks

- camelCase
- Prefixo obrigatório: `use`

Exemplos:

```text
useAuth
usePagination
```

---

## Services

- camelCase
- Sufixo obrigatório: `.service.ts`

Exemplo:

```text
user.service.ts
```

---

## Repositórios

Responsáveis por conexão direta com APIs/bancos.

Padrão:

- camelCase
- Sufixo: `.repository.ts`

Exemplo:

```text
user.repository.ts
```

---

## Tipos (DTO, contracts, schemas)

- PascalCase

Exemplos:

```text
UserDto
LoginResponse
```

Armazenados em:

```text
src/shared/types
```

---

## Variáveis e Funções

- camelCase

Exemplos:

```text
formatDate
getUserInfo
```

---

## Constantes

- UPPER_SNAKE_CASE

Exemplo:

```text
API_TIMEOUT_MS
```

---

## Pastas

- Sempre kebab-case

Exemplos:

```text
user-profile
order-history
```

---

# 🟪 Convenções de Código

## 1. Tipagem Rigorosa (TypeScript strict)

```json
{
  "strict": true
}
```

### Proibido usar

- `any`
- `unknown` sem refinamento
- `as` não seguro

### Sempre tipar

- Retornos de hooks e services
- Props de componentes
- Parâmetros de funções

---

## 2. Imports Explícitos

Proibido auto-import obscuro de IDE sem conferência.

Sempre utilizar imports absolutos:

```ts
import { getUser } from "@/services/user/user.service";
```

---

## 3. Organização de Arquivos

A sequência padrão dos blocos em um componente deve ser:

```text
1. "use client" (se necessário)
2. Imports
3. Tipos da função (Props)
4. Constantes internas
5. Função principal do componente
6. Retorno JSX
7. Exports
```

---

## 4. Regras Gerais

- Não misturar server e client logic no mesmo componente
- Evitar side-effects em Services
- Hooks devem ser puros
- Components devem focar em UI
- Services nunca devem importar componentes

---

## 5. Padrão para HTTP Client

Arquivo:

```text
src/lib/http/client.ts
```

Deve utilizar:

- `fetch`
- Zod (ou equivalente)

Evitar:

- axios

Motivo:

- `fetch` é nativo
- Mais alinhado ao Next.js

### Exemplo

```ts
export async function http<T>(
  input: RequestInfo,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(input, init);

  if (!res.ok) {
    throw new Error("HTTP Error");
  }

  return (await res.json()) as T;
}
```