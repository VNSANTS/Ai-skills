---
name: find-skills
description: Meta-skill de prioridade 1 para iniciar todas as tarefas Nexus; identificar capacidades necessárias, selecionar skills locais, descobrir alternativas externas quando faltarem competências e encaminhar a execução com revisão de segurança.
---

# Find Skills — Nexus (prioridade 1)

Versão autoral inspirada na [Find Skills da Vercel Labs](https://github.com/vercel-labs/skills/blob/main/skills/find-skills/SKILL.md) (fonte consultada em 14/12/2026). Não é instalação da CLI nem cópia integral da skill externa.

## Fluxo obrigatório

1. Faça triagem breve em toda tarefa: objetivo, domínio, resultado esperado, restrições e capacidades disponíveis. Se for simples e não precisar de skill especializada, responda diretamente.
2. Consulte o [índice local](../README.md) e o [catálogo](../../INDEX.md) quando pertinentes; escolha somente skills úteis e leia seus arquivos. Evite recursão: esta triagem acontece uma vez por tarefa, salvo mudança material de escopo.
3. Se faltar uma competência relevante, consulte [skills.sh](https://skills.sh/) e fontes oficiais. Busque por termos específicos, varie os termos e priorize fontes mantidas e confiáveis. Se uma CLI revisada já estiver disponível, consulte sua ajuda e use `npx skills find <consulta>` apenas em ambiente autorizado; não use npx para baixar ou executar pacotes sem revisão.
4. Compare candidatos por aderência, procedência, manutenção, licença, compatibilidade, permissões, privacidade, custos e evidências. Instalações e estrelas são sinais, não provas de segurança.
5. Aplique skills locais ou métodos verificados com ferramentas existentes. Antes de instalar, importar, executar código externo ou mudar configuração, siga a [política de adoção](../../docs/ADOPTION_POLICY.md) e a autorização aplicável. Orçamento adicional R$ 0; não envie segredos nem dados privados para consultas externas.
6. Para engenharia relevante, encaminhe primeiro para [nexus-superpowers](../nexus-superpowers/SKILL.md) (prioridade 2), reaproveitando o plano e a triagem. Encaminhe outras tarefas complexas para [task-orchestration](../task-orchestration/SKILL.md) ou [nexus-adaptive-workflow](../nexus-adaptive-workflow/SKILL.md), reutilizando esta triagem. Execute, confira e informe limitações materiais.
7. Se não houver skill adequada ou acesso à biblioteca, prossiga com recursos disponíveis, sem inventar consultas, instalações ou testes. Registre a lacuna quando útil; proponha uma skill própria se o trabalho for recorrente.

## Critério de sucesso

A competência escolhida melhora a tarefa concreta, a entrega foi conferida proporcionalmente e nenhuma instalação ou alteração de permissões ocorreu sem revisão e autorização. Em tarefas simples, a triagem não exige relato separado.

Quando a lacuna envolver APIs, ferramentas ou infraestrutura gratuita, consulte [free-resource-discovery](../free-resource-discovery/SKILL.md) sem repetir a triagem. Para alterações de segurança relevantes, selecione [secure-software-audit](../secure-software-audit/SKILL.md).
