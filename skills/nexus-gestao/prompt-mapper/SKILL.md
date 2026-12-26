---
name: prompt-mapper
description: Desdobre prompts complexos em um mapa textual de entregas, dependências, fontes, skills e ferramentas com contexto separado para cada agente.
---

# Mapa do pedido

Ative por complexidade, não pelo tamanho do texto. Resolva diretamente uma consulta única sem dependências. Para um pedido longo mas simples, extraia apenas as restrições essenciais. Expanda quando houver resultados independentes, várias fontes, riscos ou ações condicionadas.

## Construir

1. Preserve o pedido original como referência. Numere resultados R1… e preserve proibições, escopo, prazos, formato e critérios de aceite. Distinga fato, hipótese e dúvida. Não invente objetivos para preencher o mapa.
2. Registre uma única base comum com projeto, SHA, corte, permissões, orçamento e IDs do [índice de fontes](../knowledge-map/SKILL.md). Em tarefa sem projeto, identifique as informações fornecidas na conversa. Não copie o prompt inteiro em cada ramo.
3. Quebre em tarefas T1… com uma saída observável. Agrupe buscas repetidas, indique dependências e associe cada tarefa a um ou mais R. Use o [guia de skills](../SKILL.md) apenas como catálogo, sem reiniciar a triagem. Para modelos, permissões e limites consulte o [roteamento](../model-routing/SKILL.md).
4. Verifique se todos os R têm tarefas, se toda tarefa é necessária, se os IDs existem e se há uma ordem possível. Se houver ciclo de tarefas, separe coleta de validação ou marque bloqueio. Não relaxe uma proibição para destravar a execução.

## Formato compacto

```text
BASE projeto@SHA · corte · moeda · limites comuns
R1 resultado | aceite
T1 → R1 | depende de - | papel | skill | ferramenta | IDs de fonte | limite | saída
T2 → R1 | depende de T1 | papel | skill | ferramenta | resultado T1 | limite | saída
```

Envie a cada agente apenas BASE, sua tarefa, restrições aplicáveis e referências necessárias. Não inclua histórico integral. Se faltar uma ferramenta, preserve o objetivo e indique alternativa ou bloqueio. Sem subagentes disponíveis, processe em sequência no chat. Pareceres independentes só contam quando realmente executados.

## Fechar ou retomar

Colete por tarefa estado, achado, evidência e lacuna. Marque concluída, parcial ou bloqueada. Se uma entrada mudar, invalide seus descendentes e reaproveite ramos ainda válidos. Confira cada R contra o resultado final. Mostre ao usuário o resumo da decisão e o que falta. Exiba o mapa completo se solicitado. Não alegue economia sem comparar tokens totais, incluindo delegação e síntese.

[Exemplo de cantina e compra](../EXEMPLO-MAPA.md)
