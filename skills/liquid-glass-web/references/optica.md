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


## 5. Turbulência orgânica opcional

Use apenas quando a superfície precisar de pequenas irregularidades; preserve a refração geométrica. Em vez de substituir o mapa de normais por ruído, acrescente um segundo deslocamento ao resultado do primeiro. Nomeie a saída geométrica `beveled`. Um exemplo com parâmetros testados no Nexus:

```xml
<feTurbulence type="fractalNoise" baseFrequency=".012 .019"
 numOctaves="2" seed="5" result="grain"/>
<feGaussianBlur in="grain" stdDeviation="1.5" result="softGrain"/>
<feDisplacementMap in="beveled" in2="softGrain"
 xChannelSelector="R" yChannelSelector="G" scale="4"/>
```

- Use escala 2–5 como ponto de partida, não como valor universal. No Nexus, 4 no logo e no campo de mensagem, 2 no seletor e na senha. Ignore a camada em botões pequenos e painéis grandes quando não trouxer benefício visual.
- Deixe o ruído e sua semente estáticos. A onda, o gesto e os reflexos já dão movimento à superfície. Não anime o ruído continuamente.
- Preserve texto, ícones e controles fora do filtro, aplicando a cadeia ao plano de fundo. Compare escala zero e escala escolhida com fundo listrado e movimento pausado. Se o centro parecer água agitada, diminua a escala.
- Cada etapa adicional pode aumentar o custo de composição. Em dispositivo lento, desative primeiro a turbulência, mantenha a geometria e depois reduza a qualidade de iluminação, se necessário. Respeite economia de dados e redução de transparência.
- Declare a alternativa `-webkit-backdrop-filter: blur(12px) saturate(1.4)` e a declaração padrão de desfoque antes da versão com SVG. Alguns motores tratam a propriedade prefixada como um alias; confirme o valor computado e o resultado visual. A aceitação de `url(#id)` não garante suporte a todos os filtros.

Validação em Chromium 158 com capturas de campo e logo em larguras de 390 e 1366 px, comparação visual e 134 testes de regressão do Nexus. O comportamento em Safari, Firefox e GPU móvel real ainda precisa de teste específico. Há relatos oficiais de limitações de SVG em [WebKit](https://bugs.webkit.org/show_bug.cgi?id=245510) e [Mozilla](https://bugzilla.mozilla.org/show_bug.cgi?id=2018607).

## Lente de pressão e fusão de duas gotas

Para seletores, consulte o componente local [nexus-gota](../../nexus-gota/SKILL.md) quando disponível. Em fundos estáticos conhecidos use a textura decorativa alinhada à trilha. Durante o deslocamento mantenha a cauda SVG e reserve a leitura dos pixels para o repouso. Para cenas animadas use a textura da própria cena em shader. Preserve a alternativa sem textura.

Quando duas lentes precisarem se unir, calcule as distâncias assinadas antes de iluminar. Em GLSL, use coordenadas em pixels, negativas no interior. Para uma cápsula, b representa metade do tamanho.

```glsl
float glassDistance(vec2 p, vec2 b, float radius) {
  float r = clamp(radius, 0., min(b.x,b.y));
  vec2 q = abs(p)-b+r;
  return length(max(q,0.))+min(max(q.x,q.y),0.)-r;
}
float glassUnion(float a, float b, float k) {
  if (k <= 0.) return min(a,b);
  float h = clamp(.5+.5*(b-a)/k,0.,1.);
  return mix(b,a,h)-k*h*(1.-h);
}
```

Comece com k de 6 px. Calcule a normal por diferenças centrais do campo unido a ±1 px em cada eixo. Divida o gradiente pelo maior entre seu comprimento e 0,0001. Aplique a máscara e o reflexo uma vez no contorno unido para evitar a costura no encontro. Confira as duas formas separadas, tangentes e sobrepostas.

Para largura de borda e positiva, use u = clamp(1 + d/e, 0, 1) dentro da lente. Desloque a amostra para dentro pela normal com amplitude e × u² × (0,72 + 0,23 × pressão). Converta o deslocamento em UV dividindo pela resolução. Limite UV ao intervalo válido. Para dispersão sutil, multiplique apenas o deslocamento por 1,09 no vermelho, 1 no verde e 0,91 no azul. Se o custo subir, use uma amostra única. Zere a pressão em pointerup, pointercancel e perda de foco. Em movimento reduzido dispense a deformação. Mantenha rótulos fora do shader.
