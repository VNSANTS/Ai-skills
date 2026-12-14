---
name: nexus-superpowers
description: Priority 2 engineering workflow after find-skills for software features, refactors, bug fixes and releases; align scope, plan, develop test-first where feasible, diagnose causes, review and verify with evidence.
---

# Nexus Superpowers — prioridade 2 em engenharia

Adaptação autoral da metodologia [obra/superpowers](https://github.com/obra/superpowers), de Jesse Vincent e colaboradores, consultada em 14/12/2026. Não é o plugin oficial nem uma cópia dos arquivos externos.

## Ativação

Depois de [find-skills](../find-skills/SKILL.md), use este fluxo em tarefas de desenvolvimento relevantes. Reutilize a triagem e o plano existentes; não recomece trabalho validado. Para pequenas mudanças, reduza a cerimônia sem omitir verificações. Para tarefas não técnicas, selecione skills adequadas sem forçar este fluxo.

## Fluxo

1. **Intenção e desenho:** identifique objetivo, critérios observáveis, restrições e riscos; inspecione arquitetura e estado do projeto. Use [task-clarification](../task-clarification/SKILL.md) apenas se uma lacuna realmente impedir decisões seguras. Registre premissas e alternativas quando úteis.
2. **Plano:** Para funcionalidades complexas, aplique [spec-driven-development](../spec-driven-development/SKILL.md) na fase de especificação, sem recursão nem duplicação de planos. divida em mudanças pequenas, com arquivos, dependências, critérios de aceite e testes; reutilize [task-orchestration](../task-orchestration/SKILL.md). Evite complexidade especulativa. Se o pedido já autoriza execução, avance dentro do escopo sem pedir aprovações redundantes.
3. **Isolamento:** confira alterações existentes, branch, ambiente e baseline de testes. Use branch/worktree separado quando apropriado e autorizado; nunca descarte trabalho do usuário. Não toque produção sem autorização.
4. **Implementação test-first:** com [test-design](../test-design/SKILL.md), crie ou adapte um teste que reproduza o requisito ou bug; confirme falha pelo motivo esperado, aplique a menor correção, confirme sucesso e refatore preservando o comportamento. Para documentação, configurações ou ambientes sem executor de testes, use verificações estáticas ou casos reproduzíveis e declare limitações. Não invente execução.
5. **Depuração:** diante de falha, aplique [debugging-triage](../debugging-triage/SKILL.md): reproduza, isole causa, teste hipóteses e valide a correção com regressão. Evite correções por tentativa aleatória.
6. **Agentes e revisão:** distribua somente etapas independentes quando houver ferramentas e permissões reais, com escopo de escrita separado; caso contrário execute sequencialmente. Revise requisitos e qualidade separadamente com [github-pr-review](../github-pr-review/SKILL.md). Corrija problemas críticos antes de avançar.
7. **Verificação e entrega:** execute testes relevantes, confira diff, segurança, compatibilidade e critérios de aceite com [deliverable-review](../deliverable-review/SKILL.md). Registre comandos, resultados, decisões, bloqueios e testes não realizados; use [staged-rollout](../staged-rollout/SKILL.md) para releases. Não faça merge, deploy, limpeza destrutiva ou alterações de permissões fora da autorização.

## Adoção externa

O catálogo local e esta metodologia não exigem instalar Superpowers. Hooks, scripts, telemetria, ferramentas de subagentes e atualizações automáticas do plugin oficial precisam de avaliação específica segundo [ADOPTION_POLICY](../../docs/ADOPTION_POLICY.md). A documentação upstream informa uma requisição opcional para o logotipo do companion visual; não habilite isso automaticamente. Mantenha R$0 de custo adicional e não exponha dados privados.

## Critérios de aceite do fluxo

Escopo e plano proporcionais; evidências de teste ou limitação declarada; causa de falhas investigada; revisão dos requisitos e qualidade; entrega sem alegações de sucesso não verificadas.

Para autenticação, dados sensíveis, isolamento, migrações ou publicação, inclua os controles pertinentes de [secure-software-audit](../secure-software-audit/SKILL.md) no plano e na verificação.
