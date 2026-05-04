# Uso de IA (AI-first) — evidências e pensamento crítico

## Objetivo
Usar IA como **acelerador** (geração inicial, checklist e estrutura), mantendo **responsabilidade humana** em:
- priorização por risco
- definição de escopo/trade-offs (tempo do teste)
- validação com código/execução real

## Como eu usei IA (e onde NÃO usei)
### Usei para
- **Gerar um primeiro rascunho** de fluxos e cenários (happy path + riscos óbvios)
- **Sugerir estrutura** de suíte (unit/component vs E2E smoke)
- **Ajudar a transformar** regras do domínio em asserts testáveis (ex.: persistência em `localStorage`, regra do `ballInCourt`)

### Não usei para
- “Inventar” como a UI funciona sem verificar no código/app rodando
- Decidir severidade/impacto sem relacionar com risco real do produto

## Prompts (exemplos) e o que eu aceitei/rejeitei

### Prompt 1 — “Quais fluxos eu deveria priorizar?”
**Entrada (resumo):**
> “App de negociação com persistência em localStorage. Quais fluxos priorizar em 1h de QA ao vivo? Sugira smoke E2E e alguns unit tests.”

**Saída da IA (resumo):**
- sugeriu criação de contrato, CRUD de cláusulas, diffs, rounds, persistência, export/import

**O que eu aceitei:**
- **persistência + criação + CRUD** como “core”

**O que eu rejeitei/posterguei:**
- parsing (PDF/DOCX) e export completo para JSON/CSV por serem mais caros de automatizar no tempo do teste

### Prompt 2 — “Como minimizar flakiness no E2E?”
**Entrada (resumo):**
> “App React com onboarding modal e ids via Date.now. Como evitar flakiness em Playwright?”

**O que eu apliquei:**
- **seletores por role/label** quando disponíveis
- rotina para **fechar onboarding** quando aparece
- isolamento por `localStorage` (limpeza controlada antes de iniciar o teste)

## Onde a IA errou (e como eu corrigi)
- A IA tende a assumir que botões terão `aria-label`/roles perfeitos.
- Na prática, o onboarding modal bloqueia interações e quebra seletores.
- Eu validei via screenshot do Playwright e ajustei o setup do teste para dispensar o modal antes de interagir.

## Checklist “AI-first” (o que eu mostro no vídeo)
- Mostrar prompts gerando ideias iniciais
- Mostrar validação no código/UI (confirmar labels/fluxos reais)
- Mostrar trade-offs (“não vou cobrir X por tempo / baixo risco”)
- Mostrar correções quando a sugestão da IA não se aplica

## Observações sobre o uso de IA (crítica honesta)

### Observations about AI usage (EN)
- AI was helpful for generating initial structure and scenarios
- However, it lacked deep context about business rules and real UI behavior (onboarding, selectors, timing)
- Manual validation was required to ensure relevance

### Conclusão
A IA **acelera execução**, mas **não substitui** o pensamento crítico de QA: priorização, risco, evidência e trade-offs continuam humanos.

