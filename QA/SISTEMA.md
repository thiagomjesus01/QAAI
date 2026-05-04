# Documentação do Sistema — Contract Negotiation Tracker

## Visão geral
Aplicação web para **acompanhar negociações contratuais** em nível de cláusula, usando o modelo de “3 textos”:
- **Baseline**: texto inicial (template/original).
- **Their position**: proposta atual da contraparte.
- **Our position**: nossa contraproposta/posição.

O produto suporta múltiplos contratos, rounds de negociação (histórico/restore), templates, playbook e timeline.

## Stack e execução
- **Frontend**: React 19 + TypeScript + Vite (root do Vite é `client/`)
- **UI**: Tailwind + Radix primitives
- **Roteamento**: `wouter`
- **Persistência**: `localStorage` (sem backend obrigatório)

### Observação importante (QA)
Ao rodar `pnpm dev`, o console pode mostrar warnings como:
- placeholders `%VITE_ANALYTICS_ENDPOINT%` e `%VITE_ANALYTICS_WEBSITE_ID%` não definidos
- request “Malformed URI sequence” para `/%VITE_ANALYTICS_ENDPOINT%/umami`

Isso indica código/HTML esperando variáveis de build (não necessárias para uso principal), mas gera ruído e pode afetar observabilidade em testes E2E (logs).

## Módulos (alto nível)
### Navegação/rotas
O app tem roteamento mínimo:
- `/`: Home (principal)
- fallback: NotFound

Arquivo: `client/src/App.tsx`.

### Estado global
O `NegotiationContext` agrega os “domínios”:
- **Contratos** e **cláusulas** (`useContracts`)
- **Templates** (`useTemplates`)
- **Playbook** (`usePlaybook`)
- **Colunas** (`useColumnConfig`)
- **Impact categories** (`useImpactConfig`)
- **Version history / rounds** (`useVersionHistory`)
- **Annotations** (`useAnnotations`)

Arquivo: `client/src/contexts/NegotiationContext.tsx`.

## Persistência (localStorage)
Chaves principais (conforme README e hooks):
- `negotiation-tracker-contracts` (+ versão em `negotiation-tracker-contracts-version`)
- `negotiation-tracker-templates` (+ versão em `negotiation-tracker-templates-version`)
- `negotiation-tracker-playbook`
- `negotiation-tracker-columns`
- `negotiation-tracker-impact-categories`
- `negotiation-tracker-owners` (owners customizados, no `NegotiationContext`)

### Estratégia de “versionamento” de dados
Nos hooks de contratos/templates existe uma `CURRENT_VERSION`. Se a versão persistida for menor, o app:
- remove a chave principal
- atualiza a versão
- volta para `sampleData`

Risco relevante para QA: **migração/destruição de dados locais** quando `CURRENT_VERSION` muda.

