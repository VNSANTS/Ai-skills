# Verificação visual e funcional

Use dados fictícios. Registre tamanho, navegador e disponibilidade de GPU. Distinga teste no aparelho de uma janela redimensionada.

| Sintoma ou cenário | Verificação | Correção provável |
|---|---|---|
| Vidro parece tinta | Pause o fundo listrado, compare com e sem deslocamento mantendo a luz fixa. | Verifique opacidade, conteúdo sob a lente e se a referência SVG resolve. |
| Texto borrado | Compare contorno das letras no mesmo recorte. | Separe fundo e primeiro plano. Aplique backdrop-filter somente à lente. |
| Logo com retângulo ou halo | Use fundo claro e escuro. Confira áreas vazias e bordas. | Reaplique o alfa original como máscara, alinhe proporção e use sRGB. |
| Gota duplicada | Inverta duas vezes antes do fim e confira o estado após 800 ms. | Cancele o quadro anterior e mantenha uma única origem de posição. |
| Menu invisível bloqueia cliques | Abra, pressione Escape e navegue por Tab. Alterne para desktop. | Revise inert, visibility, pointer-events e foco. |
| Onda salta ou corre demais | Arraste 60 px em cada sentido, inclusive sobre a emenda. Compare o início e o fim do ciclo. | Converta coordenadas CSS, trate o módulo negativo e reinicie pela fase atual. |
| Celular não rola | Inicie rolagem vertical e zoom sobre a onda. | Restrinja touch-action à área interativa e trate cancelamento. |
| Campo oculta conteúdo | Digite várias linhas, anexe um arquivo e abra o teclado. | Recalcule a folga da rolagem quando a altura mudar. |
| GPU indisponível | Desative WebGL2, simule perda de contexto e falha de textura. | Mantenha o componente operante em CSS ou SVG. |
| Queda de fluidez | Repita montagem e desmontagem e conte canvases, observadores e ciclos ativos. | Reutilize recursos e limite pixels. Não mantenha quadros ativos em repouso. |

## Teste rápido da demonstração

1. Abra [demo.html](../assets/demo.html) localmente em 320, 390 e 1366 px. Confira ausência de rolagem horizontal.
2. Pause a onda. Sem mover o ponteiro sobre o desenho, alterne **Com lente** e **Sem lente**. As linhas devem mudar dentro do círculo em navegadores compatíveis. Uma diferença de cor isolada não prova refração.
3. Inverta a escolha durante a passagem e confirme o destino, o rótulo e aria-pressed. Teste Tab, Espaço e Enter.
4. Com movimento reduzido, recarregue. Arraste 60 px, solte e confirme que a onda permanece parada. Sem redução, confirme que volta a avançar. Verifique também a pausa manual.
5. Informe o que foi observado. Não atribua suporte universal ao navegador nem declare desempenho em hardware não testado.
