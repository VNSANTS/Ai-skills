# Política Nexus para GitHub Actions, CI/CD e armazenamento

Esta referência é obrigatória para tarefas que criem, revisem ou alterem GitHub Actions, CI/CD, builds, artefatos, caches ou faturamento relacionado. Aplique em todos os repositórios e mantenha custo adicional em R$ 0. Não adicione forma de pagamento, não habilite serviços pagos e não autorize cobranças.

## Execução e custo

- Preserve testes, verificações de segurança e deploys essenciais. Use permissões mínimas, `timeout-minutes` razoável e `concurrency` com cancelamento de execuções redundantes por branch/PR, sem cancelar deploys ou jobs de release necessários.
- Use filtros `paths`/`paths-ignore` apenas quando todos os caminhos que afetam o job estiverem cobertos; preserve `workflow_dispatch` e gatilhos de release quando necessários.
- Mantenha builds pesados e empacotamento de APK/EXE sob demanda quando não forem necessários para CI. Não faça upload de binários grandes por padrão; condicione a upload explícito ou a release autorizada.
- Evite que mudanças exclusivamente documentais ou de política acionem builds pesados. Não contorne verificações de segurança nem suprima validações essenciais.
- Antes de configurar limites financeiros, confirme escopo, moeda e comportamento de bloqueio com a API/UI oficial. Nunca alegue que orçamento, alertas ou bloqueios foram configurados sem confirmação verificável.

## Artefatos, evidências e releases

- Defina `retention-days: 1` para artefatos temporários e descartáveis. Use retenção explicitamente adequada à finalidade para evidências de homologação, diagnóstico ou auditoria; documente a necessidade e evite retenção indefinida.
- Antes de excluir artefatos existentes, inventarie todos os repositórios e páginas, registre quantidade/tamanho/idade/nome/run, e identifique versões finais, binários assinados e evidências. Preserve a última versão funcional de cada aplicativo, builds assinados importantes e evidências relevantes.
- Quando a classificação for ambígua, não exclua. Faça backup local quando necessário e valide o tamanho e SHA-256 do arquivo antes de apagar o original. A exclusão deve ser individual, revisável e limitada a artefatos; nunca apague repositórios, código, branches, commits ou Releases.
- Use GitHub Releases para versões finais quando a política de distribuição e a visibilidade do repositório permitirem. Não mova artefatos privados ou restritos para Releases públicos nem amplie acesso/distribuição.
- Não dispare builds apenas para validar retenção ou alterações documentais. Revise diffs e workflows estaticamente e execute verificações locais proporcionais quando disponíveis.

## Alterações e validação

- Não deixe uma otimização acionar builds desnecessários: use filtros de caminhos específicos, evite mudanças em arquivos de workflow quando não forem necessárias e não crie commits artificiais para validar retenção.
- Preserve os contratos atuais de CI, segurança e deploy. Revise sintaxe, escopo de gatilhos, permissões, concorrência, retenção, condições de upload e distribuição antes de concluir.
- Relate baseline e resultado de armazenamento, itens excluídos/preservados, bytes liberados, workflows alterados, retenção aplicada, situação financeira, commits, validações e limitações com evidência. Diferencie configuração observada, proposta e não verificável.
