---
titulo: "Centros de custo, projetos e rateio em OSC-saúde"
tipo: modelo-documento
publico: "Contador da OSC, equipe contábil, BPO contábil, controladoria"
base_legal:
  - "ITG 2002 (R1) — Resolução CFC 1.409/2012, atualizada pela NBC RES 29/2024"
  - "Lei 13.019/2014 — MROSC, art. 42 (plano de trabalho), art. 63 (prestação de contas)"
  - "Lei Complementar 187/2021 — CEBAS"
ultima_revisao: "2026-05-06"
tags: [centros-de-custo, rateio, projetos, contratos, prestacao-de-contas]
---

# Centros de custo, projetos e rateio

## Quando usar

OSCs gestoras de saúde combinam tipicamente: (i) múltiplas **unidades físicas**, (ii) múltiplos **contratos/parcerias** e (iii) **programas/ações** transversais. A apuração de custos exige uma estrutura que separe essas dimensões — caso contrário, a prestação de contas e a apuração de gratuidade ficam inviáveis.

Este guia traz a estrutura típica usada em OSCs gestoras de saúde, com exemplos de rateio.

## Três dimensões, três estruturas

| Dimensão | Estrutura | Exemplo |
|---|---|---|
| **Unidade física / centro de custo** | Estrutura de centros de custo (CCs) | UB-001 — UPA Centro |
| **Contrato / parceria** | Estrutura de projetos/contratos | CG-2024-001 — Contrato de Gestão Município X |
| **Programa SUS** | Estrutura de programas | AB-2024 — Atenção Básica 2024 |

Cada lançamento contábil pode receber **as três dimensões em paralelo**, sem inflar o código da conta.

## Estrutura típica de centros de custo

```
ADMIN — Administração geral
  ADM-001 — Sede / Administração
  ADM-002 — TI Corporativo
  ADM-003 — Recursos Humanos
  ADM-004 — Financeiro / Contábil
  ADM-005 — Compras / Almoxarifado central
  ADM-006 — Gestão de contratos

ASSIST — Operação assistencial (subdivide por unidade)
  ASS-HOSP-001 — Hospital Municipal Norte
  ASS-HOSP-002 — Hospital Municipal Sul
  ASS-UPA-001 — UPA Centro
  ASS-UPA-002 — UPA Bairro
  ASS-UBS-001 — UBS Vila A
  ASS-UBS-002 — UBS Vila B
  ASS-AMB-001 — Ambulatório de Especialidades
  ASS-CAPS-001 — CAPS

PROG — Programas transversais (sem unidade fixa)
  PRG-AB — Atenção Básica
  PRG-VIG — Vigilância Sanitária
  PRG-MAT — Saúde Materno-Infantil
  PRG-ODONTO — Saúde Bucal
  PRG-FARM — Assistência Farmacêutica
  PRG-EDU — Educação em Saúde

INVEST — Investimentos / Obras / Implantações
  INV-OBRAS — Obras em andamento
  INV-EQUIP — Aquisição de equipamentos
```

> A estrutura é **uma árvore**: relatórios podem ser emitidos por nó (ADMIN, ASSIST, PROG) ou por folha (cada CC específico). Cada CC tem **gestor responsável** e **orçamento previsto**.

## Estrutura típica de projetos / contratos

```
PARC — Parcerias com poder público
  CG-2024-001 — Contrato de Gestão Município Norte 2024
  CG-2025-001 — Contrato de Gestão Município Norte 2025 (renovação)
  TF-2024-001 — Termo de Fomento Programa A
  TC-2024-001 — Termo de Colaboração Programa B
  TP-2024-001 — Termo de Parceria Município X
  CONV-2024-001 — Convênio SUS Programa C

DOA — Doações restritas
  DOA-EMP-2024-001 — Doação Empresa Y — Centro de Diabetes
  DOA-FUND-2024-001 — Doação Fundação Z — Equipamentos

ENDW — Fundo patrimonial
  ENDW-001 — Endowment principal
```

Cada projeto/contrato tem:

- Vigência (início e fim)
- Valor total
- Conta bancária específica vinculada
- Plano de trabalho (rubricas previstas)
- Previsão de execução por mês

## Como cada lançamento é classificado

Exemplo: pagamento de salário de R$ 5.000 a um médico que atua **40h na UPA Centro** (financiada pelo contrato de gestão CG-2024-001) e **20h no ambulatório de especialidades** (financiado pelo termo de fomento TF-2024-001).

```
Conta:           5.1.1.01.01 — Salários — Médicos
Centro de custo: ASS-UPA-001 (4/6) e ASS-AMB-001 (2/6) — RATEIO POR HORAS
Projeto:         CG-2024-001 (4/6) e TF-2024-001 (2/6) — RATEIO POR FONTE DE RECURSO
```

Lançamento contábil:

```
D 5.1.1.01.01 — Salários — Médicos                R$ 5.000,00
   CC: ASS-UPA-001                                R$ 3.333,33  (66,67%)
   CC: ASS-AMB-001                                R$ 1.666,67  (33,33%)
   PROJETO: CG-2024-001                           R$ 3.333,33
   PROJETO: TF-2024-001                           R$ 1.666,67

C 1.1.1.02.02 — Bancos — Conta Específica CG-2024 R$ 3.333,33
C 1.1.1.02.03 — Bancos — Conta Específica TF-2024 R$ 1.666,67
```

> O sistema (ERP) deve permitir lançar **uma despesa rateada em múltiplos centros e múltiplos projetos** simultaneamente, com chaves de rateio configuráveis.

## Critérios de rateio

A escolha do critério deve ser **defensável em auditoria** e **consistente** ao longo do tempo. Critérios mais comuns:

| Tipo de despesa | Critério recomendado |
|---|---|
| **Salários assistenciais com lotação fixa** | Lotação direta (sem rateio) |
| **Salários assistenciais com atuação multi-unidade** | Horas trabalhadas em cada unidade (registro de ponto + escala) |
| **Encargos sociais** | Mesma proporção do salário-base |
| **Materiais médicos** | Por unidade consumidora (RM ou requisição) |
| **Medicamentos** | Por unidade dispensadora (registro de farmácia) |
| **Energia, água, telecom** | Por unidade física consumidora (medidor próprio) ou por área (m²) |
| **Aluguel** | Por unidade ocupante (geralmente sem rateio) |
| **Despesas administrativas (folha admin, BPO, contábil, jurídico)** | Por **% de receita por contrato** ou **% de pessoal vinculado a cada contrato** ou **chave de rateio fixa contratada** |

### O caso especial das despesas administrativas

Despesas administrativas indiretas (sede, TI corporativo, RH, contábil, BPO) são **rateadas entre os contratos** porque cada contrato deve absorver sua fração. As chaves típicas:

| Chave | Lógica |
|---|---|
| **% receita do contrato sobre receita total** | Mais usada — alinha custo administrativo a tamanho da operação |
| **% pessoal vinculado** | Alternativa quando o contrato é intensivo em pessoal |
| **Chave fixa contratualizada** | Quando o contrato fixa um % máximo (ex.: "até 5% para custos administrativos") |
| **Custo direto identificável** | Quando há identificação direta (ex.: contábil dedicado ao contrato) |

> Cuidado: Lei 13.019/2014 e seu Decreto 11.948/2024 limitam o que pode ser pago com recursos de termos de fomento/colaboração. Despesas administrativas só são custeáveis dentro do que o plano de trabalho previu, em geral com **percentual-teto**.

## Exemplos didáticos

### Exemplo 1 — Energia elétrica

UPA Centro tem medidor próprio. Conta de energia chega R$ 8.000.

```
D 5.5.1.01.01 — Energia Elétrica                  R$ 8.000,00
   CC: ASS-UPA-001
   PROJETO: CG-2024-001
C 2.1.1.01.01 — Fornecedores                      R$ 8.000,00
```

Sem rateio — a UPA é totalmente vinculada ao contrato de gestão.

### Exemplo 2 — Salário do contador externo

Contador presta serviço a toda a OSC. Honorários de R$ 6.000.

Distribuição:
- 70% receita: CG-2024-001 (R$ 4.200)
- 20% receita: TF-2024-001 (R$ 1.200)
- 10% receita: outras (R$ 600)

```
D 6.1.1.06.01 — Honorários Profissionais — Contábeis  R$ 6.000,00
   CC: ADM-004                                          
   PROJETO: CG-2024-001                                R$ 4.200,00
   PROJETO: TF-2024-001                                R$ 1.200,00
   PROJETO: (sem projeto - administrativo geral)       R$   600,00
C 1.1.1.02.02 — Bancos — Conta Específica CG-2024     R$ 4.200,00
C 1.1.1.02.03 — Bancos — Conta Específica TF-2024     R$ 1.200,00
C 1.1.1.02.01 — Bancos — Movimento Geral              R$   600,00
```

### Exemplo 3 — BPO de folha

A operação BPO presta serviço de folha para toda a OSC. Contraprestação mensal de R$ 12.000.

Mesmo critério de % receita do contrato sobre receita total.

```
D 6.1.1.07.01 — Despesas com BPO                    R$ 12.000,00
   CC: ADM-003 (Recursos Humanos)
   PROJETO: CG-2024-001  (70%)                       R$  8.400,00
   PROJETO: TF-2024-001  (20%)                       R$  2.400,00
   PROJETO: (sem projeto)  (10%)                     R$  1.200,00
C [contas bancárias correspondentes]
```

## Apuração mensal por contrato

Ao fechar o mês, o sistema deve gerar **balancete por projeto/contrato**, separando:

- Receitas reconhecidas (NBC TG 07, conforme execução)
- Despesas executadas (todas com a tag do projeto)
- Saldo do período
- Saldo acumulado a executar

Esse balancete é a **base do demonstrativo da prestação de contas**.

## Apuração CEBAS

Para o CEBAS-saúde, é necessário demonstrar que pelo menos 60% do atendimento foi prestado ao SUS gratuitamente (LC 187/2021). A separação por **projeto + centro de custo** permite:

- Identificar receitas vinculadas ao SUS (contratos de gestão, termos com gestor SUS, convênios)
- Identificar custos dos serviços beneficentes (centros de custo assistenciais, com seus respectivos rateios)
- Calcular o percentual de gratuidade

## Cruzamento com outras peças da base

- [`02-contabilidade/plano-de-contas/modelo-conceitual.md`](modelo-conceitual.md) — princípios estruturantes
- [`02-contabilidade/plano-de-contas/segregacao-recursos-restritos.md`](segregacao-recursos-restritos.md) — segregação por restrição
- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — base normativa
- [`02-contabilidade/prestacao-de-contas/`](../prestacao-de-contas/) — uso na prestação

## Riscos e armadilhas comuns

- **Lançamento sem CC** — perde rastreabilidade gerencial
- **Lançamento sem projeto** quando a conta exige — impede prestação de contas
- **Critério de rateio mudando entre meses** sem documentação — questionado em auditoria
- **Critério de rateio sem fundamento** (chute, "achismo") — vulnerabilidade em fiscalização
- **Conta bancária errada** para a despesa do projeto — viola Lei 13.019/2014
- **Despesas administrativas sem rateio** — concentram em "sem projeto", inflando o que deveria ir aos contratos
- **Despesas administrativas com rateio acima do permitido** pelo plano de trabalho — glosa
