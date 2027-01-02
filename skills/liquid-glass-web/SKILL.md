---
name: liquid-glass-web
description: Crie, ajuste ou depure vidro interativo na web, com refração SVG, reflexos WebGL2, logos translúcidos, seletor em gota, menu deslizante e ondas arrastáveis. Use em interfaces HTML, CSS e JavaScript para celular e desktop.
---

# Vidro interativo na web

Identifique a superfície pedida e o que deve ficar imóvel. Preserve controles, textos, atalhos e dados do projeto. Apresente o resultado como uma implementação web própria. O material nativo da Apple usa APIs específicas de plataforma.

## Consulte só o necessário

| Pedido | Consulte | Critério de aceite |
|---|---|---|
| Vidro em campo, cartão ou marca, dispersão RGB e fusão de lentes SDF | [Óptica](references/optica.md) | O fundo se curva dentro da máscara e o texto fica nítido. |
| Gota, menu lateral ou onda touch | [Movimento](references/movimento.md) | A ação responde imediatamente e pode ser interrompida ou invertida. |
| Provar o efeito isoladamente | [Demonstração local](assets/demo.html) | Abra o HTML no navegador, pause a onda e alterne a lente. |
| Corrigir falhas ou entregar | [Validação](references/validacao.md) | Compare estados, verifique acessibilidade e registre limites. |

## Fluxo

1. Meça a versão atual. Registre geometria, duração, interação e uma captura de referência sem dados privados. Se o pedido muda só o espaçamento, preserve velocidade, amplitude e traço.
2. Escolha o menor conjunto de camadas. Use CSS para acabamento, SVG para deslocar o fundo e WebGL2 quando houver necessidade de iluminação calculada. Preserve o DOM dos controles. Mantenha as camadas decorativas fora da árvore acessível e sem interceptar toques.
3. Aplique o efeito em uma superfície e teste com fundo detalhado. Um gradiente uniforme dificulta avaliar a refração. Adapte tamanhos ao layout real e evite IDs duplicados entre instâncias.
4. Garanta um estado legível com a GPU indisponível, com movimento reduzido e com transparência reduzida. Um defeito gráfico nunca deve bloquear o fluxo principal.
5. Teste a interação e a imagem. Informe o que foi medido, quais telas foram simuladas e o que depende de aparelho real.

A demonstração é independente, sem bibliotecas, credenciais ou chamadas de rede. Ela mostra uma lente circular SVG, reflexo CSS, seletor em gota e arrasto com inércia. O shader de logotipo fica no guia de óptica. Adapte apenas o trecho necessário ao projeto.
