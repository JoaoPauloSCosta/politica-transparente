# 🟦 Estrutura de Pastas (React + Vite / Next.js)

```text
src/
 ├─ app/                    # (Somente Next.js App Router)
 │   ├─ dashboard/
 │   │    ├─ page.tsx
 │   │    ├─ layout.tsx
 │   │    ├─ loading.tsx
 │   │    └─ error.tsx
 │   ├─ api/
 │   │    └─ users/
 │   │         └─ route.ts
 │   └─ globals.css
 │
 ├─ pages/                  # (React Router / Vite)
 │   ├─ Dashboard/
 │   │    ├─ DashboardPage.tsx
 │   │    └─ DashboardLayout.tsx
 │   └─ ...
 │
 ├─ components/
 │   ├─ ui/
 │   │    ├─ Button.tsx
 │   │    ├─ Input.tsx
 │   │    └─ ...
 │   │
 │   ├─ shared/
 │   │    ├─ Header/
 │   │    │    └─ Header.tsx
 │   │    └─ ...
 │   │
 │   └─ domain/
 │        ├─ user/
 │        │    ├─ UserCard.tsx
 │        │    └─ UserList.tsx
 │        └─ ...
 │
 ├─ hooks/
 │   ├─ useUser.ts
 │   ├─ useAuth.ts
 │   ├─ useDebounce.ts
 │   └─ ...
 │
 ├─ lib/
 │   ├─ http/
 │   │    ├─ client.ts
 │   │    └─ interceptors.ts
 │   │
 │   ├─ supabase/
 │   │    └─ client.ts
 │   │
 │   ├─ auth/
 │   │    └─ auth.ts
 │   │
 │   ├─ utils/
 │   │    ├─ formatDate.ts
 │   │    └─ deepMerge.ts
 │   │
 │   └─ config/
 │        └─ env.ts
 │
 ├─ services/
 │   ├─ user/
 │   │    ├─ user.service.ts
 │   │    └─ user.repository.ts
 │   │
 │   ├─ auth/
 │   │    ├─ auth.service.ts
 │   │    └─ auth.repository.ts
 │   │
 │   └─ ...
 │
 ├─ state/
 │   ├─ stores/
 │   └─ actions/
 │
 ├─ shared/
 │   ├─ types/
 │   │    ├─ user.dto.ts
 │   │    ├─ auth.dto.ts
 │   │    └─ index.ts
 │   │
 │   └─ constants/
 │        └─ roles.ts
 │
 ├─ routes/
 │   ├─ index.tsx
 │   └─ protected.routes.tsx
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

## 1. Hooks como camada principal de lógica reutilizável

Toda lógica reutilizável deve ser movida para `src/hooks`.

Hooks seguem padrão React:

- `useXyz`
- camelCase obrigatório

---

## Separação recomendada

### Hooks de infraestrutura

Responsáveis por:

- Chamadas HTTP
- Persistência
- Cache
- Integrações externas

Exemplos:

```ts
useFetch()
useLocalStorage()
useSupabaseAuth()
```

---

### Hooks de domínio

Responsáveis por:

- Regras de negócio
- Coordenação de estados
- Fluxos da feature

Exemplos:

```ts
useUserProfile()
useCheckout()
useKanbanBoard()
```

---

## 2. Separação Interface vs. Domínio

### Components

Responsáveis apenas por UI.

Não devem conter:

- Regras de negócio
- Requisições HTTP
- Tratamento complexo de dados

---

### Hooks

Responsáveis por:

- Estados
- Regras
- Fluxos
- Coordenação de dados

---

### Services

Responsáveis por:

- Comunicação com APIs
- Tratamento de DTOs
- Repositórios
- Integrações externas

---

### lib/utils

Funções auxiliares puras e sem estado.

---

## Fluxo recomendado

```text
Component → Hook → Service → HTTP Client
```

---

# 🟦 React Router (Projetos React/Vite)

## Estrutura recomendada

```text
src/routes/
```

---

## Exemplo

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

# 🟦 Server Components vs Client Components (Next.js)

## Server Components (default)

Ideais para:

- Pages
- Layouts
- Fetch seguro
- SSR
- SEO

---

## Client Components

Necessários quando houver:

- useState
- useEffect
- Eventos UI
- Bibliotecas client-side

Exemplo:

```tsx
"use client";
```

### Regra

Usar apenas quando necessário.

---

# 🟩 State Management

Preferir:

- Zustand
- Jotai

Evitar:

- Contextos globais desnecessários

Cada domínio deve possuir sua store isolada:

```text
src/state/stores/
```

---

# 🟦 Padrão para Supabase no React

Baseado no guia atualizado do Supabase para Nuxt adaptado para React. :contentReference[oaicite:0]{index=0}

---

## Instalação

```bash
npm install @supabase/supabase-js
```

---

## Estrutura recomendada

```text
src/lib/supabase/client.ts
```

---

## Configuração do cliente

```ts
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
```

---

## Variáveis de ambiente

```env
VITE_SUPABASE_URL=https://example.supabase.co
VITE_SUPABASE_KEY=your_publishable_key
```

---

## Importante

### Nunca expor:

```env
SUPABASE_SECRET_KEY
```

No frontend.

Ela deve existir apenas no backend.

---

# 🟦 Auth no React

## Hook recomendado

```ts
useAuth()
```

---

## Exemplo de login

```ts
import { supabase } from "@/lib/supabase/client";

export async function signIn(email: string) {
  return await supabase.auth.signInWithOtp({
    email,
  });
}
```

---

## Exemplo de logout

```ts
await supabase.auth.signOut();
```

---

# 🟦 Services

## Exemplo de service

```ts
import { http } from "@/lib/http/client";

export async function getUsers() {
  return http("/api/users");
}
```

---

# 🟦 Repositories

## Responsabilidade

Acesso direto a APIs ou banco.

---

## Exemplo

```ts
import { supabase } from "@/lib/supabase/client";

export async function findUsersRepository() {
  return await supabase
    .from("users")
    .select("*");
}
```

---

# 🟧 Regras de Nomenclatura

## Componentes

- PascalCase

```text
UserCard.tsx
HeaderMenu.tsx
```

---

## Hooks

- camelCase
- Prefixo obrigatório `use`

```text
useAuth
usePagination
```

---

## Services

- camelCase
- Sufixo `.service.ts`

```text
user.service.ts
```

---

## Repositories

- camelCase
- Sufixo `.repository.ts`

```text
user.repository.ts
```

---

## Tipos

- PascalCase

```text
UserDto
LoginResponse
```

---

## Constantes

- UPPER_SNAKE_CASE

```text
API_TIMEOUT_MS
```

---

## Pastas

- kebab-case

```text
user-profile
order-history
```

---

# 🟪 Convenções de Código

## 1. TypeScript Strict

```json
{
  "strict": true
}
```

---

## Proibido

- any
- unknown sem refinamento
- as inseguro

---

## Sempre tipar

- Hooks
- Services
- Props
- Funções

---

# 🟦 Imports Absolutos

Configurar:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

---

## Exemplo

```ts
import { getUser } from "@/services/user/user.service";
```

---

# 🟦 Organização dos Arquivos

## Ordem recomendada

```text
1. "use client" (se necessário)
2. Imports
3. Types / Props
4. Constantes
5. Hooks
6. Função principal
7. JSX
8. Exports
```

---

# 🟦 Regras Gerais

- Não misturar server/client logic
- Components focados em UI
- Hooks devem controlar efeitos cuidadosamente
- Services sem side-effects complexos
- Services nunca importam components

---

# 🟦 HTTP Client Padrão

Arquivo:

```text
src/lib/http/client.ts
```

---

## Implementação recomendada

```ts
export async function http<T>(
  input: RequestInfo,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(input, init);

  if (!response.ok) {
    throw new Error("HTTP Error");
  }

  return await response.json();
}
```

---

# 🟦 Validação com Zod

## Instalação

```bash
npm install zod
```

---

## Exemplo

```ts
import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});
```

---

# 🟦 Estrutura recomendada para projetos grandes React

```text
Feature First Architecture
```

Exemplo:

```text
src/features/
 ├─ auth/
 ├─ dashboard/
 ├─ kanban/
 ├─ users/
 └─ financial/
```

Cada feature pode conter:

```text
components/
hooks/
services/
stores/
types/
```

---

# 🟦 Stack Recomendada

## UI

- React
- Next.js
- TailwindCSS
- shadcn/ui

---

## Estado

- Zustand
- React Query / TanStack Query

---

## Backend / BaaS

- Supabase
- Firebase
- Node.js

---

## Qualidade

- ESLint
- Prettier
- Husky
- Vitest
- React Testing Library