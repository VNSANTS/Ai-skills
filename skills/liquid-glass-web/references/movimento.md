# Movimento e interação

Os valores abaixo são o perfil visual usado no Nexus Gestão. Meça o componente de destino e ajuste sem trocar parâmetros alheios ao pedido. Para testar as curvas de gota e inércia, veja a [demonstração](../assets/demo.html).

## Seletor em gota

1. Mantenha os botões reais. Altere a escolha e `aria-pressed` no clique ou teclado. Mova apenas a lente sob os rótulos, em 750 ms com `cubic-bezier(.36,0,.18,1)`.
2. Meça a distância entre os botões. Para duas opções iguais use a posição atual da lente dividida pela distância, limitada a 0–1. Se a distância for zero, mostre o estado final. Para botões desiguais, interpole largura e centro separadamente.
3. Faça a cauda crescer no meio e desaparecer nas extremidades. Com t de 0 a 1, use m = sin(πt), raio r = altura/2 e largura w. Limite a extensão a min(0,87 × distância × t, 0,27 × w × m). A frente avança no máximo 0,10 × w × m e nunca ultrapassa o destino.
4. Desenhe um caminho SVG fechado. Conserve a frente semicircular. Una as duas metades da cauda com curvas de Bézier de raio r × (1 − 0,88m). Espelhe apenas o desenho no retorno. Para evitar contorno duplo, troque gradualmente a opacidade entre cápsula e gota.
5. Use uma única linha do tempo. Se a posição vier do CSS, derive a gota da transformação computada. Em JS, retome da posição atual ao inverter. Limpe o quadro em cancelamento, final e desmontagem. Com movimento reduzido, aplique o novo estado imediatamente.

## Menu lateral

- Em telas compactas, posicione o menu fora da tela com translateX(−100%) e folga para sombra e margem. Anime sua abertura em 620 ms com `cubic-bezier(.26,.04,.16,1)`, o escurecimento em 550 ms e o fechamento em 480 ms com `cubic-bezier(.4,0,.3,1)`. Prefira transform e opacity. Adie a ocultação visual até o fim da saída.
- Ao abrir, atualize `aria-expanded`, deixe o fundo inerte e mova o foco para dentro. Ao fechar, desative imediatamente os cliques do painel, restaure a interação e devolva o foco ao acionador. Teste Escape, toque fora, inversão a meio caminho e troca de largura. Nunca deixe o painel permanente do desktop inerte.
- Em movimento reduzido, evite depender de transitionend para liberar o foco.

## Onda arrastável

- Desenhe a onda atrás da marca fixa. No perfil Nexus, use viewBox 1200 × 240, período de 930 unidades e ciclo de 22 s. Repita o trecho nos dois lados com posição e tangente iguais na emenda. Para espaçar 17 linhas sem mudar a curva, conserve os índices 0, 2, …, 16 e o divisor 16.
- Aplique `touch-action: pan-y pinch-zoom` na área do gesto. Aceite só o ponteiro primário e o botão principal. Capture o ponteiro no início, pause o avanço e cancele qualquer inércia anterior. Preserve rolagem vertical e zoom.
- Se o SVG preenche o elemento horizontalmente, use k = largura do viewBox / largura CSS. A cada deslocamento horizontal dx, some dx × k à fase. Para outras transformações, projete os pontos com a inversa de getScreenCTM. Normalize com `((fase % P) + P) % P`. Para uma animação CSS, ajuste currentTime para fase × duração / P.
- Estime a velocidade horizontal em px/ms. Limite a ±0,7 e suavize com 35% da anterior e 65% da nova. Na soltura, descarte a inércia após 90 ms sem movimento ou abaixo de 0,035 px/ms. Trate pointercancel e lostpointercapture apenas uma vez.
- Para a retomada em 360 ms, use t = tempo decorrido / 360 limitado a 0–1, b = P / duração em ms, v = velocidade de soltura × k. A fase é `faseInicial + 360 * (b*t + (v-b)*(1-(1-t)**3)/3)`. Retome o ciclo nessa fase. O sinal de v preserva o sentido do gesto.
- Com movimento reduzido, comece com a onda parada e permita arrasto manual sem inércia. Para animação contínua, ofereça pausa acessível por teclado. Pause em segundo plano e reinicie o relógio ao voltar.
