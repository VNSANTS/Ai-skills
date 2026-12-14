---
name: agent-harness-evaluation
description: Compare agent prompts, skill selection, memory and tooling configurations using controlled repeatable evaluation before adopting improvements.
---

# Avaliação do harness de agentes
Referência: [Harness²](https://github.com/google-research/harness2). Fluxo autoral sem execução do framework.
1. Selecione tarefas representativas e rubricas de qualidade, custo, segurança e tempo. Registre versões e baseline.
2. Compare variantes isoladas de instruções, seleção de skills, ferramentas ou memória, mantendo tarefas e modelo constantes quando possível.
3. Use casos de validação separados; avalie regressões e repita quando houver variabilidade. Não trate preferência do avaliador como prova universal.
4. Adote somente melhorias verificadas, com revisão humana para permissões, alterações de memória ou configurações persistentes. Não permita autoalterações irrestritas.
5. Registre resultados, limitações, versão e como reverter. Sem executor, produza plano de avaliação, não métricas inventadas. R$0 adicional; não envie dados privados a benchmarks.
