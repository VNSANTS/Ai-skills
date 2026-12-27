---
name: forecast-validation
description: Interpretar estimativas mensais com comparação temporal e distinguir seleção de avaliação fora da amostra.
---

# Validação temporal

Confirme qual série está sendo analisada, unidade, último mês fechado e se os intervalos são consecutivos. Não invente meses nem converta lacunas em zeros. Considere mudanças de preço, capacidade, sazonalidade e eventos isolados.

Compare métodos sobre os mesmos meses, sempre com previsões feitas apenas a partir do passado. O erro médio do vencedor na janela usada para escolher pode parecer otimista. Prefira avaliar também a regra de escolha, repetindo a seleção em cada data sem usar o resultado do mês seguinte. Informe o número de comparações e trate amostras curtas como frágeis.

O erro médio e o maior erro observado não constituem intervalo de confiança nem limite de perda. Em decisões sensíveis, avalie atraso ou ausência do recebimento. A estimativa não equivale a dinheiro disponível.

Teste fictício. Se o último mês salta de zero para 120 após cinco zeros, uma previsão feita antes do salto não pode antecipá-lo usando o valor observado.
