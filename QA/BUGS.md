# Bugs encontrados

## BUG-001 — Placeholder de analytics gera request inválido e ruído no console

### Título (EN)
Invalid analytics endpoint placeholder (`%VITE_ANALYTICS_ENDPOINT%`)

### Descrição
Ao iniciar o app em dev (`pnpm dev`), existe um `<script>` no `client/index.html` com:
- `src="%VITE_ANALYTICS_ENDPOINT%/umami"`
- `data-website-id="%VITE_ANALYTICS_WEBSITE_ID%"`

Como as variáveis não são definidas por padrão, o navegador tenta requisitar literalmente uma URL com `%VITE...%`,
resultando em erro do tipo “Malformed URI sequence in request URL” e ruído recorrente no console/rede.

### Evidência (código-fonte)
Arquivo: `client/index.html`.

### Evidence (rastreabilidade)
- **Video timestamp**: _preencha após gravar (ex.: `12:34`)_
- **Screenshot (opcional)**: anexe `QA/evidence/bug-001-console-error.png` (print do Console/Network)
- **Log do Vite (capturado)**: `QA/evidence/bug-001-vite-dev-output.log`
- **Snippet do HTML servido (mostra placeholders cru)**: `QA/evidence/bug-001-index-snippet.html`

### Steps to reproduce
1. Suba o app: `pnpm dev`
2. Abra `http://localhost:3000`
3. Faça um refresh/forçar fetch do HTML (ex.: abrir a home)
4. Abra DevTools → **Console** e **Network**
5. Observe warnings do Vite sobre variáveis não definidas em `/index.html` e erros relacionados a `%VITE_ANALYTICS_ENDPOINT%` / `Malformed URI sequence`

> Dica (repro “headless”): ao servir a home, o Vite também loga os warnings mesmo sem abrir o browser — ver `QA/evidence/bug-001-vite-dev-output.log`.

### Actual result
- O navegador tenta carregar um script com URL inválida, do tipo:
  - `/%VITE_ANALYTICS_ENDPOINT%/umami` (ou equivalente com placeholders não substituídos)
- Console/Network ficam com erros recorrentes
- O Vite emite warnings como:
  - `(!) %VITE_ANALYTICS_ENDPOINT% is not defined in env variables found in /index.html`
  - `(!) %VITE_ANALYTICS_WEBSITE_ID% is not defined in env variables found in /index.html`

### Expected result
- **Sem request** quando analytics não estiver configurado, **ou**
- Um endpoint válido (substituído corretamente no build) quando configurado

### Critérios de aceite (AC)
- **AC1**: com analytics desabilitado/não configurado, **não** deve haver request para `umami`
- **AC2**: com analytics configurado, o `src` deve apontar para um host/path válido e o `data-website-id` deve ser um ID válido
- **AC3**: DevTools não deve poluir com erros recorrentes “fantasma” durante smoke tests

### Why this matters (EN)
Even though this is not a functional blocker for the core negotiation flows, noisy logs in real environments can:
- hide real issues during triage
- reduce trust in monitoring/alerting
- increase cost of investigation (time spent chasing ghosts)

### Por que isso importa (PT-BR)
Mesmo sem bloquear o fluxo principal, isso vira **dívida operacional**: polui observabilidade, mascara incidentes reais e aumenta o custo de triagem — especialmente em times com SRE/on-call.

### Impacto
**Médio** (experiência/observabilidade):
- Polui console e aba de Network com erros.
- Atrapalha triagem de problemas reais e aumenta ruído em execução E2E (logs).

### Possível causa raiz
Uso de placeholders diretamente no HTML sem guardas/condicionais de build.

### Sugestão de correção
- Remover o script por padrão, ou
- Condicionar a inclusão do script apenas quando `VITE_ANALYTICS_ENDPOINT` e `VITE_ANALYTICS_WEBSITE_ID` existirem.

### Severidade
**Média** (não bloqueia fluxo principal, mas impacta diagnóstico e automação)
