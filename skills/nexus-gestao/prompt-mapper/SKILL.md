---
name: prompt-mapper
description: Transforme pedidos complexos em um mapa textual de requisitos, ferramentas e dependências.
---

# Mapa do pedido

1. Separe entregas, restrições literais e perguntas em aberto. Numere cada requisito. Marque inferências como hipóteses.
2. Para cada tarefa registre ID, requisito, entrada mínima, referência, skill, ferramenta disponível, dependências, limite de custo e resultado verificável.
3. Verifique ciclos, cobertura e duplicidade. Execute primeiro tarefas sem dependências. Informe ao coordenador só o resultado e as referências necessárias.
4. Compare a entrega final com cada requisito. Se faltar uma decisão, bloqueie apenas a etapa dependente.

Exemplo fictício para uma compra parcelada

- T1 · identificar parcelas e vencimentos · leitura do contrato · saída em datas e centavos.
- T2 · conferir saldo e compromissos · conciliação local · saída em totais por data.
- T3 · depende de T1 e T2 · simular compra e adiamento · saída com menor saldo e data por opção.
