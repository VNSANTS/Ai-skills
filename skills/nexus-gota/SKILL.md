---
name: nexus-gota
description: Aplique ou ajuste o seletor líquido do Nexus Gestão em telas web. Use para abas, alternadores e controles segmentados com uma gota de vidro que estica a cauda e volta a ser cápsula ao mudar a seleção, inclusive em interfaces Liquid Glass.
---

# Gota do Nexus Gestão

Identifique a seleção atual, os eventos que a alteram e o ciclo de vida do componente. Preserve os botões e a lógica do aplicativo. Anime somente a lente atrás do texto.

## Integração

1. Copie [nexusDrop.mjs](assets/nexusDrop.mjs) para os componentes locais. Use o sistema de módulos do projeto. A implementação é independente de bibliotecas.
2. Organize os botões em uma linha flexível de posição relativa, sem quebra. Dê aos filhos diretos fundo transparente, posição relativa, largura flexível e altura de pelo menos 40 px. Verifique se o pai de referência de cada botão (offsetParent) é a trilha e se a largura é maior que a altura.
3. Importe mountDrop e monte após inserir o controle na página.

```js
import { mountDrop } from './nexusDrop.mjs';
const lens = mountDrop(track, selectedButton);
// Após alterar a seleção pelo clique, teclado ou estado externo
lens.select(nextButton);
// Na desmontagem
lens.destroy();
```

4. Atualize a seleção sem esperar a animação. Use aria-pressed para opções exclusivas ou aria-selected, tabindex e associação aos painéis para abas. Preserve o foco visível e as teclas apropriadas. Para mudanças de layout sem alteração da largura externa, chame lens.select(selectedButton, true) após o novo layout.
5. Ajuste --drop-light, --drop-body e --drop-rim na trilha para combinar com os temas. Mantenha a marcação de seleção perceptível sem animação e em alto contraste. Não aplique filtros ao texto.

## Movimento

Use uma linha do tempo de 750 ms com cubic-bezier(.36,0,.18,1). Interpole a caixa a partir da posição visível atual. Com progresso suavizado t, use m = sen(πt). A cauda tem raio r × (1 − 0,88m) e o pescoço r × (1 − 0,96m). Limite a extensão traseira a 27% da largura e a dianteira a 10%, respeitando a distância já percorrida e a que resta. No retorno, espelhe apenas o desenho. Cancele o quadro anterior quando houver nova seleção.

## Verificação

Sirva a pasta assets com `python3 -m http.server 8080 --bind 127.0.0.1` e abra [demo.html](assets/demo.html) no servidor local. Alterne rapidamente nos dois sentidos e redimensione a tela. Confirme que a lente repousa sob a escolha correta, sem duplicação. Repita por teclado, em movimento reduzido (troca imediata) e após desmontar e remontar o controle. Teste também na interface de destino.
