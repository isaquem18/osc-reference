---
titulo: "Modelo conceitual de plano de contas para OSC-saúde"
tipo: modelo-documento
publico: "OSC, contador, equipe administrativo-financeira"
base_legal:
  - "ITG 2002 (R1) — Resolução CFC 1.409/2012, atualizada pela NBC RES 29/2024"
  - "NBC TG 26 — Apresentação das Demonstrações"
  - "NBC TG 07 (R2) — Subvenção e Assistência Governamentais"
  - "Lei 13.019/2014 — MROSC, especialmente arts. 51 e 63"
  - "Lei Complementar 187/2021 — CEBAS"
ultima_revisao: "2026-05-06"
tags: [plano-de-contas, modelo-conceitual, segregacao, recursos-restritos, contratos]
---

# Modelo conceitual de plano de contas para OSC-saúde

## Quando usar

Este documento orienta a **estruturação conceitual** do plano de contas de uma OSC gestora de saúde municipal. Não é o plano detalhado em si (esse vive em [`plano-de-contas-detalhado.md`](plano-de-contas-detalhado.md)) — é o **conjunto de princípios e dimensões** que o plano detalhado deve respeitar.

## Premissas de partida

A OSC-saúde típica do ICP combina três realidades que o plano de contas precisa absorver simultaneamente:

1. **Múltiplas parcerias com diferentes regimes**: contrato de gestão (Lei 9.637/1998), termo de fomento ou colaboração (Lei 13.019/2014), termo de parceria (Lei 9.790/1999), convênios SUS, doações privadas
2. **Múltiplas unidades operacionais**: hospitais, UPAs, UBSs, ambulatórios, programas — cada uma com seu próprio centro de custo
3. **Regimes tributários distintos** por entidade: com ou sem CEBAS, imune por art. 150 VI "c" CF, isenta por Lei 9.532/1997

O plano de contas precisa **suportar essas três dimensões em paralelo**, sem perder a clareza analítica nem a capacidade de gerar:

- Demonstrações contábeis em conformidade com a ITG 2002 (R1)
- Demonstrativos de prestação de contas por parceria (formato MROSC, contrato de gestão, etc.)
- Apuração de gratuidade (CEBAS)
- Conciliação com obrigações acessórias (eSocial, EFD-Reinf, DCTFWeb, FGTS Digital, ECD, ECF)

## Dimensões do plano

A solução clássica é **separar dimensões em estruturas independentes**, ao invés de embutir todas no código da conta:

| Dimensão | Onde reside | Exemplo |
|---|---|---|
| **Conta contábil** | Plano de contas (estrutura hierárquica) | 3.1.1.01 — Salários CLT |
| **Centro de custo / unidade** | Estrutura de centros de custo | UB-001 — UPA Centro |
| **Parceria / contrato** | Estrutura de projetos / contratos | CG-2024-001 — Contrato de Gestão Município X |
| **Programa / ação SUS** | Estrutura de programas | PG-AB-2024 — Atenção Básica 2024 |
| **Restrição** | Atributo da conta ou do centro | Sem restrição / Com restrição temporária / Com restrição permanente |
| **Tributação** | Atributo da entidade | CEBAS / Sem CEBAS — afeta cálculo de encargos |

> Embutir todas as dimensões no código da conta gera planos com 12+ dígitos, ilegíveis e inflexíveis. A separação em **conta + centro de custo + projeto** é o padrão usado pela maioria dos ERPs (TOTVS, Sage, Senior, SAP, etc.) e o caminho recomendado.

## Princípios estruturantes

### P1 — Aderência à ITG 2002 (R1)

A nomenclatura segue o item 9 da ITG 2002:

- **Patrimônio Líquido** → **Patrimônio Social**
- **Lucro/Prejuízo** → **Superávit/Déficit**
- **Resultado do Exercício** → **Superávit/Déficit do Exercício**

### P2 — Segregação de recursos por restrição

ITG 2002 exige distinguir:

- **Recursos sem restrição** — disponíveis para qualquer finalidade da entidade
- **Recursos com restrição temporária** — vinculados a finalidade específica até a execução
- **Recursos com restrição permanente** — vinculados a fundo patrimonial intocável (raro em OSC-saúde)

A segregação acontece no **Patrimônio Social** (subgrupos próprios) e nas **receitas** (contas distintas por restrição).

### P3 — Segregação por parceria/contrato

Cada **contrato de gestão**, **termo de fomento**, **termo de colaboração**, **termo de parceria** ou **convênio** deve ter:

- Conta bancária específica (Lei 13.019/2014, art. 51) — refletida no plano via subconta de bancos
- Receita reconhecida em conta vinculada à parceria
- Despesas rateadas por parceria
- Saldo executado × saldo a executar visível a qualquer momento

Esta dimensão geralmente vive no **projeto/contrato** (não na conta), aplicada por **rateio** sobre as contas de despesa.

### P4 — Segregação por unidade/centro de custo

Cada **unidade física** (hospital, UPA, UBS) e cada **programa transversal** (atenção primária, vigilância sanitária, programa-mãe-criança) deve ser um **centro de custo** próprio. Permite:

- Apurar custo por unidade
- Subsidiar análise gerencial
- Atender exigências do gestor SUS quando há vinculação por unidade

### P5 — Identificação clara de gratuidade

Para CEBAS, a contabilidade precisa **demonstrar a gratuidade dos serviços assistenciais**. Isso é feito com:

- Linha de "**custo dos serviços beneficentes**" segregada na DRE (item 8 ITG 2002)
- Notas explicativas detalhando o custo total e a fração gratuita

### P6 — Não compensação

Nenhuma conta deve "compensar" outra. Receita de doação não anula despesa correspondente — cada uma vive na sua linha (NBC TG 26).

### P7 — Tratamento de imunidades e isenções

**Imunidade tributária NÃO é receita** (ITG 2002 + NBC TG 07). Não criar contas como "Receita de imunidade". A imunidade se expressa pela **ausência de despesa tributária correspondente**, eventualmente divulgada em notas explicativas pelo valor do tributo que seria devido.

## Estrutura de grupos (visão macro)

```
1 — ATIVO
  1.1 — Ativo Circulante
    1.1.1 — Caixa e Equivalentes
    1.1.2 — Contas a Receber
    1.1.3 — Estoques
    1.1.4 — Outros Ativos Circulantes
  1.2 — Ativo Não Circulante
    1.2.1 — Realizável a Longo Prazo
    1.2.2 — Investimentos
    1.2.3 — Imobilizado
    1.2.4 — Intangível

2 — PASSIVO
  2.1 — Passivo Circulante
    2.1.1 — Fornecedores
    2.1.2 — Obrigações Trabalhistas
    2.1.3 — Obrigações Tributárias
    2.1.4 — Obrigações Sociais
    2.1.5 — Provisões
    2.1.6 — Recursos de Parcerias a Executar
    2.1.7 — Outras Obrigações
  2.2 — Passivo Não Circulante
    2.2.1 — Empréstimos e Financiamentos
    2.2.2 — Provisões de Longo Prazo
    2.2.3 — Outras Obrigações de LP

3 — PATRIMÔNIO SOCIAL (PS)
  3.1 — Patrimônio Social Inicial
  3.2 — Reservas
  3.3 — Recursos com Restrição Temporária
  3.4 — Recursos com Restrição Permanente (Fundo Patrimonial)
  3.5 — Superávits / Déficits Acumulados
  3.6 — Superávit / Déficit do Exercício

4 — RECEITAS
  4.1 — Receitas Operacionais Sem Restrição
  4.2 — Receitas Operacionais Com Restrição Temporária
  4.3 — Receitas com Recursos de Parcerias Públicas
  4.4 — Receitas Financeiras
  4.5 — Outras Receitas

5 — CUSTOS DOS SERVIÇOS BENEFICENTES
  5.1 — Custo de Pessoal Assistencial
  5.2 — Custo de Materiais e Medicamentos
  5.3 — Custo de Serviços Terceirizados Assistenciais
  5.4 — Depreciação de Imobilizado de Uso Assistencial
  5.5 — Outros Custos Diretos

6 — DESPESAS OPERACIONAIS
  6.1 — Despesas Administrativas
  6.2 — Despesas com Pessoal Administrativo
  6.3 — Despesas Tributárias
  6.4 — Despesas Financeiras
  6.5 — Outras Despesas
```

> Numeração indicativa. Cada entidade pode ajustar com base no ERP, na cultura interna e nas exigências dos parceiros públicos. O essencial é manter os **grupos** e a **separação por restrição**.

## Códigos paralelos (não pertencem ao código da conta)

| Tipo | Exemplo |
|---|---|
| Centro de custo | UB-001 (UPA Centro), HOSP-002 (Hospital São Mateus) |
| Projeto/contrato | CG-2024-001 (Contrato de Gestão Município X), TF-2024-007 (Termo de Fomento Programa Y) |
| Programa SUS | AB-2024 (Atenção Básica 2024), VIG-2024 (Vigilância Sanitária 2024) |
| Categoria de doação | DOA-EMP (Doação Empresa), DOA-PF (Doação Pessoa Física) |

## Como o plano alimenta as demonstrações

| Demonstração | Origem |
|---|---|
| Balanço Patrimonial | Grupos 1, 2 e 3 |
| DRE | Grupos 4, 5 e 6 (com agrupamento por linha conforme NBC TG 26 + ITG 2002) |
| DMPL | Grupo 3 (mutações por tipo de fundo) |
| DFC | Reorganização das contas em atividades operacionais, investimento e financiamento |
| Notas Explicativas | Detalhamento por conta, com filtros de centro de custo, projeto e restrição |

## Como o plano alimenta a prestação de contas

A prestação de contas exige **demonstrativo por parceria**, geralmente com:

- Receitas recebidas no período (com saldo anterior e atual)
- Despesas executadas, classificadas por rubrica (pessoal, encargos, materiais, serviços, etc.)
- Saldo a executar
- Conciliação bancária da conta específica

Isso é gerado a partir do **filtro do plano de contas pelo projeto/contrato** + **conciliação com a conta bancária específica**.

## Como o plano alimenta a apuração CEBAS

A demonstração de gratuidade exige separar:

- **Custo total dos serviços beneficentes** (Grupo 5)
- **Custo da fração beneficiada com recursos do SUS** (rateio)
- **Custo da fração paga por outras fontes** (se houver)

A segregação por **centro de custo** e por **fonte de recurso** torna esse cálculo viável.

## Cruzamento com outras peças da base

- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — base normativa
- [`02-contabilidade/plano-de-contas/plano-de-contas-detalhado.md`](plano-de-contas-detalhado.md) — plano detalhado, derivado deste modelo
- [`02-contabilidade/plano-de-contas/segregacao-recursos-restritos.md`](segregacao-recursos-restritos.md) — segregação detalhada
- [`02-contabilidade/plano-de-contas/centros-de-custo-e-rateio.md`](centros-de-custo-e-rateio.md) — estrutura de centros de custo

## Riscos e armadilhas comuns

- **Plano com dimensões embutidas no código** (ex.: 3.1.1.01.HOSP01.CG2024) — gera plano gigante, instável, ilegível
- **Falta de subconta para cada parceria** — dificulta prestação de contas
- **Patrimônio Social não segregado** por restrição — viola ITG 2002
- **Receita de imunidade** lançada como receita operacional — viola NBC TG 07
- **Custo dos serviços beneficentes** misturado com despesa administrativa — impede demonstrar gratuidade
- **Sem centro de custo por unidade** — perde a granularidade gerencial e regulatória
