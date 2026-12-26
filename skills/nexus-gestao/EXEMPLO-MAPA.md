# Demonstração sintética — cantina escolar

Pedido fictício · “Confira se a cantina pode operar e se dá para comprar uma geladeira por R$ 400 hoje. Use só o acervo, preserve R$ 200 e não salve nada.”

Fatos do exercício · escola pública em Feira de Santana, preparo no local, saldo de R$ 500, entrada de R$ 500 amanhã. O acervo contém documentos fictícios F e B, sem texto municipal nem comprovação de vistoria. Não há conclusão jurídica real neste exercício.

```text
BASE amostra@v1 · hoje · BRL · somente leitura · sem web
R1 conformidade | separar exigências de evidência da operação
R2 compra | verificar menor saldo contra reserva antes de recomendar
T1 → R1 | - | perfil | knowledge-map | chat | PERFIL | 1 leitura | atividade e local
T2 → R1 | T1 | normas | knowledge-map | índice | CANTINA | 1 busca por ID | cobertura por esfera
T3 → R2 | - | caixa | decision-review | cálculo verificável se disponível | CAIXA | 2 cenários | menor saldo
T4 → R1,R2 | T2,T3 | revisão | evidence-review | chat | saídas anteriores | 1 revisão | conclusão por requisito
```

## Grafo de teste

| ID | Tipo | Termos | Destino | Exige | Estado |
|---|---|---|---|---|---|
| CANTINA | guia | alimentação escolar | - | FED,BA,MUN,ESCOLA,VISTORIA | guia |
| FED | fonte | sanitário | F | - | fictício |
| BA | fonte | estadual | B | - | fictício |
| MUN | fonte | municipal | - | - | ausente |
| ESCOLA | guia | alimentação | - | BA,CANTINA | guia |
| VISTORIA | fonte | operação | - | - | ausente |
| CAIXA | fonte | saldo | conversa | - | fictício |
| PERFIL | fonte | estabelecimento | conversa | - | fictício |

A tabela é autocontida. F e B representam fontes simuladas. Os guias deste exercício usam relações internas.

## Resultado esperado

- T2 visita BA uma vez e interrompe a volta de ESCOLA para CANTINA. MUN e VISTORIA ficam não verificados. R1 permanece parcial. Não é possível certificar a operação.
- T3 compara comprar agora (500 − 400 = 100, faltam 100 para preservar a reserva) com adiar (500 disponíveis hoje). Após receber os 500, a compra deixaria 600 se não houver outras saídas. O recebimento futuro não corrige a falta de hoje.
- Se mudar apenas o preço, reabra T3 e T4. Nenhum arquivo é salvo nesta simulação.
