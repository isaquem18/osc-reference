---
titulo: "DMPL — Demonstração das Mutações do Patrimônio Social"
tipo: modelo-documento
publico: "Contador da OSC, equipe contábil, BPO contábil"
base_legal:
  - "ITG 2002 (R1) — Resolução CFC 1.409/2012, atualizada pela NBC RES 29/2024"
  - "NBC TG 26 — Apresentação das Demonstrações"
ultima_revisao: "2026-05-06"
tags: [dmpl, mutacoes, patrimonio-social, demonstracao, itg-2002]
---

# DMPL — Demonstração das Mutações do Patrimônio Social

## Quando usar

A **DMPL** mostra as variações ocorridas em cada componente do **Patrimônio Social** durante o exercício. É demonstração obrigatória pela NBC TG 26 e particularmente importante em OSCs porque o PS é segmentado por **tipo de restrição** — a DMPL evidencia como cada fundo se movimentou.

> Em entidades empresariais, é "DMPL" (Demonstração das Mutações do **Patrimônio Líquido**). Na OSC, conforme ITG 2002 (R1) item 9, o termo correto é **Patrimônio Social** — mas a sigla "DMPL" segue de uso difundido.

## Estrutura

A DMPL é apresentada em **formato matricial**: linhas representam eventos do exercício; colunas representam os componentes do Patrimônio Social.

### Componentes típicos do PS de uma OSC-saúde

| Coluna | Conteúdo |
|---|---|
| **Patrimônio Social Inicial** | Capital de constituição da entidade |
| **Reservas Estatutárias** | Reservas com finalidade específica conforme estatuto |
| **Recursos com Restrição Temporária** | Saldos de doações vinculadas e fundos com vencimento |
| **Recursos com Restrição Permanente** | Fundo patrimonial (endowment), quando houver |
| **Superávits/Déficits Acumulados** | Saldo de superávits de exercícios anteriores |
| **Total** | Soma das colunas |

### Eventos típicos (linhas)

| Evento | Movimento |
|---|---|
| **Saldos em 01/01/AAAA** | Saldos iniciais |
| **Ajustes de exercícios anteriores** | Correções e mudanças de política contábil |
| **Recebimento de doações vinculadas** | Aumento em "Restrição Temporária" |
| **Execução de doações vinculadas** | Redução em "Restrição Temporária" + reflexo na DRE |
| **Aporte ao Fundo Patrimonial** | Aumento em "Restrição Permanente" |
| **Superávit/Déficit do Exercício** | Lançamento do resultado em "Superávits Acumulados" |
| **Reclassificações** | Movimentações entre colunas (ex.: liberação de restrição) |
| **Saldos em 31/12/AAAA** | Saldos finais |

## Modelo de DMPL — OSC-saúde

| Eventos | Patrimônio Social Inicial | Reservas Estatutárias | Recursos c/ Restrição Temporária | Superávits Acumulados | Total |
|---|---:|---:|---:|---:|---:|
| **Saldos em 01/01/2026** | 800.000 | 200.000 | 280.000 | 830.000 | 2.110.000 |
| Ajustes de exercícios anteriores | — | — | — | (10.000) | (10.000) |
| Recebimento de doações vinculadas | — | — | 150.000 | — | 150.000 |
| Execução de doações vinculadas | — | — | (40.000) | — | (40.000) |
| Constituição de reserva (deliberação) | — | 50.000 | — | (50.000) | — |
| Superávit do exercício | — | — | — | 170.000 | 170.000 |
| **Saldos em 31/12/2026** | **800.000** | **250.000** | **390.000** | **940.000** | **2.380.000** |

> A DMPL deve apresentar também o ano anterior, em coluna separada ou em planilha sequencial. Reapresentação retrospectiva é necessária quando há mudança de política contábil ou correção de erro relevante.

## Lendo a DMPL

A DMPL responde perguntas críticas:

| Pergunta | Onde olhar |
|---|---|
| Quanto entrou de doações vinculadas no ano? | Linha "Recebimento de doações vinculadas" — coluna "Restrição Temporária" |
| Quanto foi executado? | Linha "Execução de doações vinculadas" |
| Qual foi o resultado do exercício? | Linha "Superávit do exercício" |
| Qual a posição final por tipo de fundo? | Linha "Saldos em 31/12" |
| Houve correção de exercícios anteriores? | Linha "Ajustes de exercícios anteriores" |

## Tratamento de eventos especiais

### Mudança de política contábil

Reapresentação retrospectiva: o saldo inicial do PS é ajustado como se a nova política sempre tivesse sido aplicada (NBC TG 23).

### Correção de erro relevante

Mesmo tratamento — ajuste retrospectivo no saldo inicial, com divulgação em notas.

### Liberação de restrição

Se uma doação restrita é integralmente executada conforme a finalidade, o saldo migra de "Restrição Temporária" para zero — não vai automaticamente para "Sem Restrição". Já foi reconhecido como receita na DRE quando da execução.

### Reclassificação entre fundos

Ocorre por **deliberação estatutária** ou **alteração da finalidade** (com aprovação do doador, no caso de doação restrita). Aparece como movimento entre colunas, sem impacto no total.

### Aporte ao Fundo Patrimonial (endowment)

Movimento direto de "Sem Restrição" para "Restrição Permanente". Quando a OSC decide capitalizar parte do superávit em fundo perpétuo:

```
D Superávits Acumulados                 (saída de "Sem Restrição")
C Recursos com Restrição Permanente     (entrada em "Endowment")
```

## Cruzamento com outras peças da base

- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — base normativa
- [`02-contabilidade/normas-cfc/nbc-tg-26-apresentacao-demonstracoes.md`](../normas-cfc/nbc-tg-26-apresentacao-demonstracoes.md) — estrutura geral
- [`02-contabilidade/plano-de-contas/segregacao-recursos-restritos.md`](../plano-de-contas/segregacao-recursos-restritos.md) — segregação por restrição
- [`02-contabilidade/demonstracoes/balanco-patrimonial.md`](balanco-patrimonial.md) — saldos do BP devem coincidir com saldos finais da DMPL
- [`02-contabilidade/demonstracoes/dre-superavit-deficit.md`](dre-superavit-deficit.md) — superávit/déficit alimenta a DMPL

## Riscos e armadilhas comuns

- **Saldos finais da DMPL ≠ saldos do BP** — divergência crítica
- **Reclassificações não documentadas** — questionado em auditoria
- **Não evidenciar movimentos de restrição** — perde-se o efeito demonstrativo
- **Esquecer o ajuste retrospectivo** quando há mudança de política — viola NBC TG 23
- **Fundir colunas distintas** — perde transparência
- **Lançar superávit em coluna errada** — mistura tipos de fundo
- **Registrar imunidade** como linha da DMPL — imunidade não afeta o PS (não é receita)
