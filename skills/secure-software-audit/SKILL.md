---
name: secure-software-audit
description: Review authorized software against risk-based security, privacy, recovery and release controls; document evidence and remediate safely.
---

# Auditoria de segurança de software

Fluxo autoral a partir do checklist recebido em 14/12/2026 e do [OWASP ASVS](https://owasp.org/projects/asvs/). Não é certificação.

1. Defina ativos, fronteiras de confiança, escopo autorizado, ambiente de testes, riscos e critérios de severidade. Use dados sintéticos.
2. Confira HTTPS, criptografia, hash de senhas adequado, MFA, recuperação de conta, revogação e expiração de sessão, menor privilégio, autorização no servidor e isolamento de tenants/RLS quando aplicável.
3. Verifique validação de entrada, consultas parametrizadas, codificação contextual de saída, CSRF quando aplicável, CORS restrito, limites de taxa/tamanho e erros sem dados sensíveis.
4. Revise secrets fora do código e logs, dependências, builds, permissões CI/CD, migrações compatíveis e rollback. Teste restauração de backups isoladamente.
5. Revise logs, monitoramento, alertas e resposta a incidentes. Avalie transparência, necessidade, retenção e consentimento da telemetria. Não adote fingerprinting oculto por padrão.
6. Teste controles em ambiente próprio ou expressamente autorizado. Comece por análise estática e testes unitários e de integração. Strix é referência, não instalação automática. Não use agentes sem escopo, evasão de proteções, ações destrutivas ou testes contra terceiros.
7. Classifique controles em aprovado, falhou, não aplicável ou não testado. Guarde evidências sem segredos; corrija e reteste. Bloqueie publicação diante de risco crítico não resolvido. Registre limitações e plano de recuperação.
8. O termo PMP do print não está definido; não invente significado. Consulte versão aplicável do ASVS.
