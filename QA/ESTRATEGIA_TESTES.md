# Estratégia de Testes (QA Sênior — AI First)

## Objetivos
- Garantir que os **fluxos críticos** (criar contrato, gerir cláusulas, comparar textos, rounds) funcionem de ponta a ponta.
- Cobrir riscos principais de **persistência local (localStorage)**, filtros/ordenação e regressões de UI.
- Ter feedback rápido com **testes de componente/unit** e uma camada pequena de **E2E smoke**.

## Pirâmide sugerida
- **Unit/Component (Vitest + Testing Library)**: regras, hooks, componentes isolados, persistência.
- **E2E (Playwright/Cypress)**: poucos testes para happy path e regressões críticas (criar contrato, adicionar cláusula, persistir após reload).

## Escopo mínimo (para o desafio)
### Unit/Component
- `useContracts`
  - criação de contrato e regra de `ballInCourt`
  - persistência em `localStorage`
  - comportamento de reset por `CURRENT_VERSION` (migração)
- `NegotiationContext` (smoke): providenciar providers sem crash

### E2E (smoke)
- criar contrato
- adicionar uma cláusula
- refresh e verificar persistência básica

## Critérios de qualidade
- **Determinismo**: evitar flakiness (IDs baseados em `Date.now` podem exigir asserts “por presença”, não por valor exato).
- **Isolamento**: limpar `localStorage` entre testes.
- **Observabilidade**: registrar passos em E2E e capturar screenshot/trace quando falhar.

## Dados e ambiente
- O app inicia com `sampleData` se não houver dados.
- Para testes, preferir reset explícito via `localStorage` (setup).

## Convenções
- Unit/Component: `client/src/**/*.test.ts(x)`
- Setup global: `client/src/test/setup.ts`
- Scripts:
  - `pnpm test` (modo watch)
  - `pnpm test:run` (CI/local)

