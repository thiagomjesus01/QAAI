# Contract Negotiation Tracker

link drive com video: https://drive.google.com/drive/folders/113QnoqH2NlSS47tsPAPJIxuYqnfHuG-4?usp=share_link

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite)](https://vitejs.dev/)

Aplicação para **acompanhar negociações contratuais**, pensada para times jurídicos, compras/procurement e áreas de negócios.
Gerencie cláusulas, acompanhe rodadas de negociação, compare alterações de texto e use playbooks de negociação — tudo em uma interface refinada e intuitiva.

## 📌 Filosofia (como eu abordei este teste)

Eu tratei o desafio como um cenário real de QA com **restrições de tempo**: o objetivo não foi “cobrir tudo”, e sim **tomar decisões sob incerteza** — priorizar por risco, documentar trade-offs e deixar explícito o que ficou de fora.

Em outras palavras: **qualidade aqui é decisão**, não volume de casos.

<p align="center">
  <img src="client/public/images/screenshot.png" alt="Negotiation Tracker Screenshot" width="800" />
</p>

**Aviso (Disclaimer)**
Este projeto é um protótipo inicial, feito apenas para demonstração e experimentação. Não é “production-ready” e não traz garantias de segurança ou compliance.
Use somente dados fictícios/sintéticos. Não faça upload nem processe informações confidenciais, de clientes ou reguladas. Use por sua conta e risco.

---
Mural (planejamento e problem framing): https://app.mural.co/t/murally-org/m/murally-org/1768987490185/d60b486c9b5bbcf4e73d9657e83313238dda9b90

## ✨ Principais funcionalidades

### 📋 Gestão de contratos e cláusulas
- **Múltiplos contratos**: gerencie vários contratos simultaneamente, com organização clara
- **Cláusula a cláusula**: quebre contratos em itens individuais para acompanhamento granular
- **Modelo de 3 textos**: acompanhe 3 versões de cada cláusula ao mesmo tempo:
  - **Baseline**: ponto de partida (contrato original ou template)
  - **Their Position**: texto proposto atual da contraparte
  - **Our Position**: nossa posição/contraproposta atual
- **Edição inline**: edite campos diretamente na tabela, sem abrir diálogos separados
- **Status customizável**: acompanhe status (No Changes, In Discussion, Agreed, Escalated, Blocked)

### 🔄 Suporte a múltiplas rodadas
- **Rodadas (rounds)**: acompanhe o vai-e-vem de propostas
- **Histórico de versões**: salve “snapshots” por rodada com labels
- **Atribuição por parte**: marque se cada versão veio de “us” ou “them”
- **Restore**: volte para versões anteriores quando necessário

### 📊 Comparação visual e diff
- **Side-by-side**: compare quaisquer 2 textos (Baseline ↔ Theirs, Theirs ↔ Ours, Baseline ↔ Ours)
- **Track changes**: veja adições/remoções/alterações com formatação estilo Word
- **Estatísticas**: contagem de palavras adicionadas/removidas/alteradas
- **Tela cheia**: expanda a comparação para revisão detalhada

### 📖 Playbook de negociação
- **Posições pré-definidas**: crie posições padrão para tipos comuns de cláusula
- **Fallbacks e red lines**: documente alternativas e limites por tópico
- **Objeções comuns**: registre objeções típicas e respostas preparadas
- **Link com cláusulas**: associe tópicos do playbook a tipos de cláusula
- **Biblioteca pesquisável**: encontre guidance rapidamente durante a negociação

### 📄 Templates
- **Templates de contrato**: crie templates reutilizáveis com cláusulas pré-definidas
- **Importação**: importe templates de DOCX, PDF ou TXT
- **Parsing inteligente**: detecção automática de cláusulas e extração de estrutura
- **Contratos a partir de template**: inicie negociações novas usando templates

### 📈 Dashboard e analytics
- **Visão de status**: dashboard visual com distribuição de status
- **Progresso**: acompanhamento por taxa de conclusão
- **Distribuição por prioridade**: visão por nível de prioridade
- **Filtros rápidos**: clique nos cards para filtrar por status

### 📅 Timeline e histórico
- **Linha do tempo da negociação**: acompanhe eventos-chave do ciclo
- **Tipos de evento**: reuniões, trocas de documento, escalations e acordos
- **Notas e contexto**: adicione notas detalhadas aos eventos
- **Timeline visual**: visualização horizontal do histórico

### 🎯 Filtros e organização
- **Multi-filtros**: filtre por status, prioridade, owner, impact category e risk level
- **Busca full-text**: pesquise por números de cláusula, issues e conteúdo textual
- **Colunas customizáveis**: configure quais colunas exibir e em que ordem
- **Ordenação**: clique nos cabeçalhos para ordenar por qualquer campo

### 🌓 Experiência do usuário
- **Light & dark mode**: alternância entre temas claro e escuro
- **Atalhos**: use `Ctrl+N` (nova cláusula), `Escape` (fechar diálogos) e outros
- **Responsivo**: funciona em desktop e tablet
- **Onboarding guiado**: tour de boas-vindas
- **Ajuda contextual**: widget com dicas e atalhos

### 📥 Importação e exportação
- **Importar CSV**: importe cláusulas de arquivos CSV
- **Exportar CSV**: exporte dados do contrato para planilhas
- **Exportar JSON**: export completo do contrato em JSON
- **Importar documento**: parsing de cláusulas via DOCX

---

## 🚀 Começando

### Pré-requisitos

- **Node.js** 18.x or higher
- **pnpm** (recomendado) ou npm

### Instalação

1. **Clone the repository**
   ```bash
   git clone https://github.com/Gianni-pv/Contract-Negotiation-Tracker.git
   cd Contract-Negotiation-Tracker
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Abra o app**
   
   Acesse `http://localhost:3000` no navegador

### Build de produção

```bash
pnpm build
```

O build de produção será gerado em `dist/`.

### Rodando em produção

```bash
pnpm start
```

---

## 📖 Como usar

### Criando seu primeiro contrato

1. **Clique em “Create Contract”** no estado vazio ou use o dropdown do header
2. **Preencha os dados do contrato**:
   - **Name**: nome descritivo do contrato
   - **Counterparty**: contraparte na negociação
   - **Description**: breve contexto do contrato
   - **Paper Source**: selecione “Our Paper” (partindo do seu template) ou “Their Paper” (revisando documento da contraparte)

### Adicionando cláusulas

1. **Clique em “Add Clause”** acima da tabela
2. **Preencha os dados da cláusula**:
   - **Clause Number**: número de referência (ex.: “1.1”, “2.3a”)
   - **Topic**: categoria (ex.: “Liability”, “Payment Terms”)
   - **Issue**: o que está sendo negociado
   - **Baseline Text**: texto base/ponto de partida
   - **Their Position**: mudanças propostas pela contraparte
   - **Our Position**: nossa posição/resposta
3. **Defina metadados**: status, prioridade, owner, risk level e impact category

### Usando a comparação (3 textos)

1. **Clique no ícone de comparação** (↔) em uma linha de cláusula
2. **Selecione o par de comparação**:
   - **Baseline ↔ Theirs**: mudanças feitas pela contraparte
   - **Theirs ↔ Ours**: divergências entre proposta e nossa resposta
   - **Baseline ↔ Ours**: desvio total em relação ao original
3. **Alterne o modo de visualização**: diff inline vs side-by-side

### Gerenciando rounds de negociação

1. **Abra o modal de comparação** da cláusula
2. **Vá para a aba “Version History”**
3. **Salve uma versão** com um label (ex.: “Round 2 - Their Markup”)
4. **Marque a atribuição**: “Our Counter” ou “Their Proposal”
5. **Restaure versões** quando precisar

### Usando o playbook

1. **Expanda o painel de Playbook** na home
2. **Navegue por categorias** ou use a busca
3. **Veja posições**: posições padrão, fallbacks e objeções comuns
4. **Abra guidance via cláusula**: acesse o playbook pelo menu de contexto da cláusula

### Trabalhando com templates

1. **Clique no seu avatar** → **“Templates”** no header
2. **Crie um template** manualmente ou importe de um documento
3. **Adicione cláusulas** com posições padrão e guidance
4. **Use templates** ao criar novos contratos

### Registrando eventos na timeline

1. **Expanda a seção Timeline** na página do contrato
2. **Adicione eventos** (botão “+”) para registrar reuniões, trocas de documento etc.
3. **Adicione notas** com contexto detalhado
4. **Revise o histórico** clicando nos eventos para ver/editar

---

## 🛠️ Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, Radix UI primitives
- **State Management**: React Context + custom hooks
- **Storage**: localStorage (persistência no client)
- **Document Parsing**: JSZip (DOCX), PDF.js (PDF)
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

---

## 📁 Estrutura do projeto

```
negotiation-tracker/
├── client/                    # Frontend application
│   ├── src/
│   │   ├── components/        # UI components
│   │   │   ├── ui/           # Base UI primitives (shadcn/ui)
│   │   │   └── onboarding/   # Onboarding components
│   │   ├── contexts/         # React contexts
│   │   ├── hooks/            # Custom hooks
│   │   ├── lib/              # Utility functions
│   │   ├── pages/            # Page components
│   │   ├── types/            # TypeScript definitions
│   │   └── data/             # Sample data
│   └── public/               # Static assets
├── server/                    # Express server (optional)
├── shared/                    # Shared constants
└── Docs/                      # Documentation
```

---

## 🔧 Configuração

### Variáveis de ambiente

Não há variáveis de ambiente necessárias para o uso básico. O app usa `localStorage` do navegador para persistência.

### Personalizando Impact Categories

As impact categories podem ser personalizadas no modal de Settings:
1. Clique no avatar → Settings
2. Vá em “Impact Categories”
3. Adicione, edite ou remova categorias e subcategorias

### Personalizando Owners

Os owners podem ser adicionados dinamicamente ao criar/editar cláusulas, ou gerenciados em Settings.

---

## 📊 Persistência de dados

Todos os dados ficam armazenados localmente no navegador via `localStorage`:
- **Contracts & Clauses**: `negotiation-tracker-contracts`
- **Templates**: `negotiation-tracker-templates`
- **Playbook Topics**: `negotiation-tracker-playbook`
- **Column Configuration**: `negotiation-tracker-columns`
- **Impact Categories**: `negotiation-tracker-impact-categories`

Para exportar os dados (backup), use a opção **Export** no dropdown do contrato.

---

## 🤝 Contribuindo

Feedback, bug reports e discussões de features são bem-vindos. Veja o guia em [CONTRIBUTING.md](CONTRIBUTING.md).

**Nota:** no momento, pull requests não estão sendo aceitos. Veja `CONTRIBUTING.md`.

---

## 📄 Licença

Este projeto é licenciado sob a **GNU Affero General Public License v3.0 (AGPL-3.0)**.

Isso significa:
- ✅ You can use, modify, and distribute this software
- ✅ You can use it for commercial purposes
- ✅ You can fork and create derivative works
- ⚠️ **If you modify this software and run it as a network service (SaaS), you must release your source code under AGPL-3.0**
- ⚠️ All derivative works must also be licensed under AGPL-3.0

Veja [LICENSE](LICENSE) para o texto completo.

---

## 👤 Autor

© 2026 Gianni Carfi Pavia. All rights reserved.

---

## 💼 Licenciamento comercial

Para licenciamento comercial ou uso enterprise, contate o autor.

---

## 🙏 Agradecimentos

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for the icon set
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling

---

## Entregáveis do Teste Técnico (QA Sênior)

### Repositório (código e artefatos)
- **GitHub (entrega do desafio)**: [https://github.com/thiagomjesus01/QAAI](https://github.com/thiagomjesus01/QAAI)

### Vídeo (link)
- **Google Drive (pasta com o vídeo e materiais)**: [QA AI — pasta no Drive](https://drive.google.com/drive/folders/113QnoqH2NlSS47tsPAPJIxuYqnfHuG-4?usp=share_link)

## 🧠 Decisões de QA (raciocínio)

### Priorização (por risco)
Eu priorizei o que **quebra valor** mais rápido para o usuário em um app sem backend:
- **Persistência** (tudo depende de `localStorage`)
- **Fluxos core**: criar contrato → adicionar/editar cláusulas → revisar e manter histórico

Por quê:
- Se a persistência falha, o usuário perde trabalho.
- Se criação/edição falha, o produto não cumpre a proposta.

### O que eu escolhi NÃO testar (por tempo/escopo)
- Parsing pesado (PDF/DOCX) e qualidade de extração de cláusulas (alto custo de automação em 1h)
- Cobertura completa de todas as combinações de filtros/colunas (alto volume, risco moderado)
- Cenários “long tail” de UI (microinterações, responsividade em múltiplos devices)

### Trade-offs explícitos
- Preferi **E2E smoke** (3 testes) para validar fluxo real e persistência, ao invés de tentar cobertura E2E ampla.
- Usei **unit/component** para regras críticas e mais determinísticas (ex.: `useContracts` + `localStorage`).
- Mantive asserts resistentes a flakiness (IDs usam `Date.now` → validar presença/comportamento, não IDs exatos).

### Como usei IA (AI-first) com criticidade
- IA foi usada para acelerar o rascunho de cenários/estrutura e checklist.
- Tudo foi validado no **código** e/ou **app rodando**.
- Exemplos de prompts, decisões aceitas/rejeitadas e limitações: `QA/AI_USAGE.md`.

### Bugs e evidências
- Bugs encontrados e reportados (com impacto e hipótese de causa): `QA/BUGS.md`.
- Evidências objetivas (logs/snippets): `QA/evidence/` (ex.: `QA/evidence/bug-001-vite-dev-output.log`)

### Artefatos de QA (documentação e plano)
Pasta `QA/`:
- `QA/SISTEMA.md`: documentação do sistema (stack, módulos, persistência, riscos)
- `QA/FLUXOS.md`: mapeamento de fluxos principais + variações
- `QA/ESTRATEGIA_TESTES.md`: estratégia/pirâmide e escopo mínimo de automação
- `QA/AI_USAGE.md`: evidências de uso de IA (prompts, o que foi aceito/rejeitado)
- `QA/BUGS.md`: bugs encontrados com severidade/impacto

### Testes automatizados
Foi adicionada uma suíte inicial de **unit tests** com Vitest + Testing Library.

Comandos:
- `pnpm test`: roda vitest em modo watch
- `pnpm test:run`: roda vitest em modo CI (uma vez)

### E2E (Playwright)
Camada smoke E2E em `e2e/` (criar contrato, adicionar cláusula, persistência após reload).

Comandos:
- `pnpm e2e`: roda Playwright
- `pnpm e2e:ui`: abre UI runner
- `pnpm e2e:report`: abre report HTML

Nota: na primeira vez, instale os browsers do Playwright com `pnpm exec playwright install`.

