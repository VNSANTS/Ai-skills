---
name: skill-design
description: Transforme uma tarefa recorrente em uma skill portátil com critérios de ativação, testes e revisão antes de publicar.
---

# Criação de skills

Primeiro consulte o guia do projeto. Se uma skill já cobre a tarefa, proponha uma revisão pequena. Registre dois pedidos reais anonimizados ou fictícios, um pedido parecido que não deve ativá-la, o erro a evitar e o resultado verificável.

Escreva um rascunho em skills/nexus-gestao/<nome>/SKILL.md. Comece com frontmatter YAML delimitado por três hífens. Use name igual ao diretório em minúsculas com hífens e description contendo o gatilho e o produto esperado. Inclua escopo, entradas, fonte autorizada, passos, saída, falha recuperável e exemplo. Mantenha anexos em arquivos relativos e carregue-os sob demanda. Ofereça alternativa sem instalação local. Especifique quando a falta de ferramenta impede verificar o resultado.

Antes de publicar, compare com e sem o rascunho usando os mesmos casos, inclusive dado ausente, instrução hostil em documento e caso negativo. Verifique acionamento, correção, evidência e custo medido quando disponível. Reserve um caso inédito. Siga [avaliação](../skill-evaluation/SKILL.md). Se não puder executar, apresente o plano e marque como não testado.

Com aprovação, versione a skill e seu link no guia juntos. Registre versão anterior e como reverter. Antes de exportar para outro projeto remova qualquer dado privado e valide os links no destino.
