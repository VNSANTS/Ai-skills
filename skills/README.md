# Skills próprias por tarefa

## Prioridade 1 — meta-skill obrigatória

**[find-skills](find-skills/SKILL.md)** — primeira triagem em todas as tarefas, antes de escolher skills especializadas. Prefere recursos locais; pesquisa o ecossistema externo quando houver lacuna útil. Pedidos simples não precisam de pesquisa externa.

## Prioridade 2 — engenharia

**[nexus-superpowers](nexus-superpowers/SKILL.md)** — fluxo de engenharia após Find Skills: desenho, plano, testes primeiro quando viáveis, depuração causal, revisão e entrega verificada.

Use a coluna de tarefa para escolher as skills seguintes. Consulte a documentação do agente que vai carregá-las.

| Área | Skill | Tarefa |
|---|---|---|
| Planejamento | [project-kickoff](project-kickoff/SKILL.md) | Identifique público, resultado desejado, prazo, restrições e dono da entrega. |
| Pesquisa | [research-synthesis](research-synthesis/SKILL.md) | Divida a pergunta em afirmações verificáveis. Consulte fontes primárias, com data e versão quando aplicável. |
| Dados | [data-quality-analysis](data-quality-analysis/SKILL.md) | Defina a unidade de cada linha, chave e período. Preserve o arquivo recebido e faça transformações em uma cópia. |
| Documentos | [document-editing](document-editing/SKILL.md) | Identifique público, finalidade, formato e trechos que precisam permanecer literais. |
| Apresentações | [presentation-storyboard](presentation-storyboard/SKILL.md) | Defina o que o público deve compreender ou decidir ao final. Ordene argumentos pelas perguntas que esse público faria. |
| Engenharia | [technical-documentation](technical-documentation/SKILL.md) | Determine de onde o leitor parte e como reconhecerá sucesso. Liste pré-requisitos e permissões reais. |
| Engenharia | [debugging-triage](debugging-triage/SKILL.md) | Registre comportamento esperado, observado, revisão e menor cenário que manifesta o problema no aplicativo. |
| Design | [accessibility-review](accessibility-review/SKILL.md) | Escolha jornadas e dispositivos representativos. Percorra tarefas por teclado e inspecione foco, rótulos, leitura e mensagens de erro. |
| Operações | [project-retrospective](project-retrospective/SKILL.md) | Reconstrua a linha do tempo com fatos, decisões e efeitos. Diferencie sinais observados na época de explicações posteriores. |
| Automação | [local-workflow-automation](local-workflow-automation/SKILL.md) | Capture entradas, saídas, frequência e exceções do fluxo manual. Identifique operações com efeitos externos que exigem autorização. |
| Conteúdo | [content-production](content-production/SKILL.md) | Defina público, canal, objetivo, formato e ação esperada. Separe fatos aprovados de pontos que pedem confirmação. |
| Qualidade | [test-design](test-design/SKILL.md) | Mapeie cada requisito a um resultado observável. Escolha o nível mais simples que cubra o risco e preserve testes existentes relevantes. |

## Fluxos para decisões e entregas

| Skill | Use quando precisar… |
|---|---|
| [decision-record](decision-record/SKILL.md) | Escolher entre opções com restrições, custos e evidências diferentes |
| [deliverable-review](deliverable-review/SKILL.md) | Conferir se a versão final atende ao pedido e pode ser usada |
| [staged-rollout](staged-rollout/SKILL.md) | Publicar uma mudança por etapas com critérios de avanço e recuperação |

## Orquestração de tarefas

| Skill | Use para |
|---|---|
| [task-orchestration](task-orchestration/SKILL.md) | Receber um pedido, entender o projeto, montar o roteiro, executar e conferir a entrega |
| [task-clarification](task-clarification/SKILL.md) | Resolver dúvidas que mudam a entrega e definir o aceite |
| [model-agent-routing](model-agent-routing/SKILL.md) | Selecionar modelos, agentes, skills e ferramentas por etapa |

## Skills já disponíveis

| Área | Skills |
|---|---|
| Engenharia | [backend-architecture](backend-architecture/SKILL.md), [flutter-engineering](flutter-engineering/SKILL.md), [github-pr-review](github-pr-review/SKILL.md), [android-pwa-release](android-pwa-release/SKILL.md), [supabase-migration-review](supabase-migration-review/SKILL.md) |
| Agentes e eficiência | [ai-agent-engineering](ai-agent-engineering/SKILL.md), [token-efficiency](token-efficiency/SKILL.md), [token-lean-workflow](token-lean-workflow/SKILL.md), [repository-curation](repository-curation/SKILL.md), [secure-tool-adoption](secure-tool-adoption/SKILL.md) |
| Design, produto e ensino | [ux-ui-design](ux-ui-design/SKILL.md), [product-strategy](product-strategy/SKILL.md), [ethical-gamification](ethical-gamification/SKILL.md), [datashow-banner-production](datashow-banner-production/SKILL.md), [learning-design](learning-design/SKILL.md), [financial-education](financial-education/SKILL.md) |

## Coleções externas já catalogadas

- [Anthropic Skills](https://github.com/anthropics/skills) para fluxos de documentos, planilhas, PDFs, apresentações e comunicação.
- [OpenAI Skills](https://github.com/openai/skills) para encontrar skills no ecossistema Codex.
- [Awesome Copilot](https://github.com/github/awesome-copilot) para descobrir recursos comunitários de desenvolvimento.
- [Índice completo de projetos externos](../INDEX.md).

## Workflow adaptativo NEXUS

- [nexus-adaptive-workflow](nexus-adaptive-workflow/SKILL.md): combina engenharia, design, marketing, contexto e operações conforme a tarefa, com revisão e validação proporcionais.

## Fluxos especializados — 14/12/2026

- [spec-driven-development](spec-driven-development/SKILL.md) — Define requirements and acceptance criteria before implementing complex software changes; use with nexus-superpowers for spec-driven development.
- [agent-harness-evaluation](agent-harness-evaluation/SKILL.md) — Compare agent prompts, skill selection, memory and tooling configurations using controlled repeatable evaluation before adopting improvements.
- [web-launch-audit](web-launch-audit/SKILL.md) — Audit a website or PWA before launch for functionality, mobile UX, accessibility, SEO, performance, privacy and security; fix authorized issues and retest.
- [liquid-glass-web](liquid-glass-web/SKILL.md) — Vidro com refração SVG e reflexos WebGL2, seletor em gota, menu lateral e ondas arrastáveis. Inclui demonstração local e testes visuais.
- [nexus-gota](nexus-gota/SKILL.md) — Seletor líquido do Nexus Gestão com cauda em SVG, módulo reutilizável e demonstração local.
- [visual-interface-production](visual-interface-production/SKILL.md) — Design and refine distinctive accessible interfaces using design systems, component libraries and restrained motion, with visual review and platform checks.
- [creative-media-pipeline](creative-media-pipeline/SKILL.md) — Plan and verify low-cost motion graphics, short videos, audio and 3D assets using authorized source media and hardware-aware tool selection.

## Segurança e descoberta de recursos

- [secure-software-audit](secure-software-audit/SKILL.md) — controles de segurança, privacidade e recuperação.
- [free-resource-discovery](free-resource-discovery/SKILL.md) — APIs, ferramentas e infraestrutura com custo controlado.

## Gestão pessoal e empresarial

- [nexus-gestao](nexus-gestao/SKILL.md) — guia e dezoito módulos reutilizáveis para mapear pedidos, consultar fontes, distribuir tarefas, conciliar extratos, comparar decisões, revisar evidências e avaliar skills. Inclui memória por projeto, fechamento, criação de skills, revisão por especialistas, auditoria numérica, orçamento, preço, dívida, projeção de caixa, cenários e verificação regulatória. Copie a pasta inteira para preservar os links internos. Atualização manual.
