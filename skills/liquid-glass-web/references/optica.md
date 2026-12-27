# Óptica para vidro interativo

## 1. Escolha a superfície

- Em formulários e menus, mantenha texto, foco, toque e seleção no DOM. Reserve a camada gráfica para os reflexos, com `pointer-events: none` e `aria-hidden="true"`.
- Em símbolos, use o canal alfa de uma arte transparente autorizada. Mantenha o original como alternativa e preserve os vazios internos. Não capture documentos, mensagens, senhas ou a tela para criar texturas.
- Verifique se há conteúdo atrás da lente. Para um chat, permita que a conversa passe sob o campo. Meça a altura dele com ResizeObserver e reserve o mesmo espaço ao fim da rolagem. Confira a última linha com o teclado aberto e ao anexar arquivos.

## 2. Refrate o fundo

Comece com transparência, borda clara fina e desfoque por CSS. Gere um mapa de deslocamento RGBA em canvas 2D uma vez por formato. Recalcule apenas quando a geometria mudar. Use canais R e G centrados em 128 para deslocamento horizontal e vertical. Deixe o alfa do mapa em 255.

**Retângulo arredondado.** Para resolução em pixels CSS, tome p relativo ao centro, b igual à meia dimensão e r igual ao raio limitado pela menor meia dimensão. Calcule q = max(abs(p) − b + r, 0) por eixo e d = comprimento(q). Em uma borda de largura e = min(12, 0,6r), mantenha o interior neutro. Para d > r − e, calcule θ = asin(clamp((d − r + e)/e, 0, 1)). Desloque para dentro pela normal sign(p) × q/d, com intensidade 120 × tan(θ − asin(sin(θ)/1,46)). Limite os canais a 0–255 e use escala 2e. Para raio zero ou d zero use mapa neutro.

**Logo recortado.** Para uma imagem de 500 × 319, desenhe uma cópia com blur de 13 px e leia o alfa A em 0–255. Em cada pixel, com amostragem limitada às bordas, use R = 128 + 2 × (A(x+4,y) − A(x−4,y)) e G = 128 + 2 × (A(x,y+4) − A(x,y−4)). Guarde A no azul para o relevo. Adapte o blur e o passo à resolução. Aplique a máscara original sem blur ao contêiner. Sobreponha a arte original com opacidade inicial de 0,69. Para revelar a refração, deixe o fundo da marca translúcido.

Exemplo mínimo para o mapa do logo, com identificador único por filtro:

```html
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
 <defs><filter id="logo-lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feImage width="100%" height="100%" preserveAspectRatio="none" result="map"/>
  <feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" scale="16"/>
 </filter></defs>
</svg>
```

Defina o atributo href de feImage com o PNG do mapa, respeitando a CSP. Aplique `backdrop-filter: url(#logo-lens) saturate(1.55) brightness(1.5)` somente depois de carregar a imagem. Para controles, experimente blur de 5–8 px antes da refração e 24 px no menu. Verifique visualmente o suporte. A aceitação da sintaxe pelo navegador não garante que o filtro funcione.

## 3. Ilumine sem mover o conteúdo

Use WebGL2 com fundo transparente, sem profundidade, com preferência por baixo consumo. Para o logo, amostre o mapa normalizado em m. Para o campo, derive a normal a partir da distância à borda arredondada. Um ponto de partida para o fragment shader do logo é:

```glsl
vec3 n = normalize(vec3((vec2(128./255.) - m.rg) * 2., .55));
vec3 ray = normalize(vec3((light - uv) * vec2(aspect, 1.), .45));
float spec = pow(max(0., dot(n, normalize(ray + vec3(0.,0.,1.)))), 22.);
float rim = pow(1. - n.z, 2.);
float edge = 1. - smoothstep(0., .13, abs(m.b - .5));
float alpha = min(.9, .4 * spec + .5 * rim + .54 * edge);
```

Normalize ponteiro e UV com a mesma origem. Misture branco e a cor de destaque com o alfa calculado. Atualize no máximo uma vez por quadro em toque, movimento e redimensionamento. Restaure a luz inicial ao sair ou cancelar. Reutilize o canvas entre telas, pause com a aba oculta e remova observadores ao desmontar. Evite reflexos soltos em movimento automático.

## 4. Custos e recuperação

- Para um canvas de largura w e altura h em CSS, comece com `min(devicePixelRatio, 2, sqrt(orçamento / (w*h)))` como fator de resolução. Ignore dimensões zero. Experimente 110 mil pixels em aparelhos com pouca memória e 380 mil nos demais. Meça antes de aumentar. São pontos de partida.
- Observe o tamanho da superfície, não o documento inteiro. Reutilize a textura quando apenas a luz mudar. Libere recursos de GPU, remova eventos, interrompa quadros e desconecte observadores ao desmontar.
- Se a criação do contexto ou a compilação do shader falhar, remova só a camada de luz. Em perda de contexto, restaure os recursos ou mantenha a alternativa estática. Se o filtro SVG não funcionar, mantenha contraste com fundo translúcido mais opaco.
- Confira origem, permissão de leitura e CSP antes de ler pixels. Para uma imagem que bloqueie leitura pelo canvas, use a arte original. Preserve a política de segurança do aplicativo.
