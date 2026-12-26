---
name: specialist-review
description: Investigue decisões complexas com pareceres independentes sobre viabilidade, operação e risco e uma rodada de contestação.
---

# Revisão por especialistas

Abra a [memória](../project-memory/SKILL.md) e aplique o [roteamento](../model-routing/SKILL.md). Use apenas funções relevantes. Cada agente consulta esta skill no mesmo SHA do projeto e recebe seu papel, fontes permitidas, pergunta e limite de chamadas. Sem delegação disponível ou autorizada, faça uma avaliação sequencial identificada como tal. Não atribua independência a uma simulação.

| Papel | Tarefa | Resultado obrigatório |
|---|---|---|
| Caixa | Reconstruir entradas e saídas por data usando [cenários](../decision-review/SKILL.md) | Menor saldo, data, folga e premissa crítica |
| Operações | Conferir capacidade, demanda, custo variável e prazo | Gargalo e condição de execução |
| Risco | Simular atraso, redução de receita ou choque de custo | Ponto de ruptura e alerta observável |
| Evidências | Usar [mapa de fontes](../knowledge-map/SKILL.md) para checar regras e contratos | Evidência vigente, aplicabilidade e lacuna |
| Revisão quantitativa | Aplicar [auditoria](../numeric-audit/SKILL.md) com as entradas originais | Divergências e impacto sobre a decisão |

Colete o primeiro parecer de cada papel sem mostrar os demais. Exija ID da rodada, SHA, papel, achado, referência, hipótese, objeção e condição que mudaria o parecer. Um subagente não escreve nem delega novamente.

Compare executar, adiar e uma opção de menor compromisso quando aplicável. Para cada divergência material, peça uma contestação curta baseada em evidências. Resolva por qualidade da fonte, data e recálculo. Não use votação. Encerre após uma rodada de contestação por padrão. Registre desacordos não resolvidos e indique qual dado mudaria a escolha. Retorne uma conclusão condicional, o risco que merece acompanhamento e uma data ou evento de revisão.
