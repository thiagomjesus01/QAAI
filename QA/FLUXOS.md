# Fluxos principais (alto nível)

## 1) Criar contrato
- **Entrada**: Nome, Counterparty, Descrição, Paper Source (Our paper vs Counterparty paper).
- **Resultado**: contrato “active” criado; timeline inicial com evento `Created`.
- **Regra**: `ballInCourt` inicial depende do `paperSource`:
  - counterparty → `ballInCourt = us`
  - ours → `ballInCourt = them`

Variações relevantes:
- campos vazios (validações)
- múltiplos contratos e troca do ativo

## 2) Criar contrato a partir de template
- Selecionar template
- Copiar cláusulas do template como baseline
- Inicializar `theirPosition = baseline`, `ourPosition = ""`, `currentRound = 0`

Variações:
- template sem cláusulas
- template com campos opcionais (impact category/subcategory/rationale)

## 3) Adicionar/editar/remover cláusula
- Adicionar cláusula ao contrato
- Editar inline (issue, status, priority, owner, risk, etc.)
- Remover cláusula

Variações:
- ordenação por `clauseNumber` (sorting numérico/natural)
- filtros combinados (status/priority/owner/impact/risk + search)
- persistência após refresh

## 4) Comparar textos e diffs
- Abrir modal de comparação
- Alternar pares (Baseline↔Theirs, Theirs↔Ours, Baseline↔Ours)
- Alternar modo (side-by-side vs track changes)

Variações:
- textos vazios
- textos muito longos
- caracteres especiais/acentuação

## 5) Version history e rounds
- Salvar versão (com label e atribuição us/them)
- Restaurar versão
- Iniciar novo round

Variações:
- salvar versão sem mudanças
- deletar versão
- consistência de `currentRound`

## 6) Playbook
- Navegar por categorias
- Buscar tópicos
- Linkar guidance a um tipo de cláusula

Variações:
- pesquisa sem resultados
- tópicos com campos longos (objeções/respostas)

## 7) Templates
- Criar template
- Duplicar template
- Importar (docx/pdf/txt) quando disponível no UI

Variações:
- parsing falhar / arquivo inválido
- cláusulas detectadas incorretamente (falso positivo/negativo)

## 8) Timeline
- Adicionar evento
- Editar evento
- Remover evento
- Ordenação por data

