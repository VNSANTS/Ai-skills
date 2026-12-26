# Índice textual por projeto

Uma linha por nó em tabela Markdown. Use IDs estáveis, sem acentos ou espaços. Uma lista usa vírgulas e o sinal - indica vazio. Caminhos são relativos à raiz do projeto, sempre na revisão de leitura. Não aceite travessia de diretórios nem siga outro repositório automaticamente.

| ID | Tipo | Termos | Destino | Exige | Estado |
|---|---|---|---|---|---|
| FIN | guia | caixa, orçamento | knowledge/financas/MAP.md | - | guia |
| FIN.EXTRATO | fonte | extrato, lançamentos | - | - | ausente |

- **Guia** aponta para uma tabela menor. Antes de abrir os filhos, filtre pelo objetivo. Registre o caminho no índice pai. Os IDs são únicos no projeto inteiro.
- **Fonte** aponta para o arquivo e seção ou URL oficial permitida. No guia de origem anote órgão, jurisdição, vigência inicial e final se conhecida, data da última conferência e versão substituída. Estado inicial ausente, a conferir ou verificado na data indicada. A validação depende do corte da consulta.
- **Exige** contém IDs obrigatórios do mesmo guia ou do índice raiz. Outras associações podem aparecer como sugestões no texto. Reutilize a mesma fonte por ID em vez de duplicar o texto.

## Atualização incremental

Compare os caminhos modificados desde a revisão anterior. Releia apenas documentos alterados, guias atingidos e dependentes. Em mudança de caminho preserve o ID. Se uma norma for substituída, mantenha a versão histórica e as datas. Quando a origem sumir, marque a lacuna. Nunca converta ausência em confirmação.

Valide unicidade, destinos, relações e cobertura. Só o coordenador grava com autorização e controle de conflito conforme [memória do projeto](../project-memory/SKILL.md). Se o SHA mudar durante a rodada, revalide as tarefas afetadas. Com acesso somente de leitura entregue a alteração proposta.
