---
name: web-launch-audit
description: Audit a website or PWA before launch for functionality, mobile UX, accessibility, SEO, performance, privacy and security; fix authorized issues and retest.
---

# Auditoria antes de publicar
Fluxo autoral baseado nos dois checklists enviados em 14/12/2026; não é cópia de um prompt comercial.
1. Defina ambiente autorizado e páginas públicas/privadas; preserve produção. Teste responsividade, teclado, formulários, links, WhatsApp se existir, estados de erro e página 404.
2. Confira domínio, HTTPS, redirects, hospedagem, favicon, Open Graph, títulos, meta descriptions, canonical, robots.txt, sitemap XML e dados estruturados coerentes. Não indexe áreas privadas.
3. Avalie Core Web Vitals e peso das páginas com ferramentas disponíveis; comprima imagens, use formatos apropriados e alt significativo. Registre ambiente e resultados, sem inventar PageSpeed.
4. Verifique cookies, consentimento aplicável, analytics apenas quando justificado, política de privacidade, identificação no rodapé, headers, segredos, autenticação e permissões. Não escaneie terceiros.
5. Classifique itens como verificado, falhou, não aplicável ou não testado. Corrija somente dentro da autorização, reexecute testes e use [staged-rollout](../staged-rollout/SKILL.md) para publicação.

## Checklist complementar

- Confira overflow horizontal, logo clicável, botões, links, estilos de títulos e responsividade; preserve rolagem intencional de tabelas.
- Revise pontuação conforme estilo, H1 e hierarquia semântica, noindex conforme intenção, slugs, links internos, Search Console se acessível e backlinks legítimos. Não remova noindex de áreas privadas ou staging.
- Aplique [secure-software-audit](../secure-software-audit/SKILL.md) para segurança e considere [Claude SEO](https://github.com/AgriciDaniel/claude-seo) como referência, sem instalar automaticamente.
