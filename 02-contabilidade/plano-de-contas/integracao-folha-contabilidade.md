---
titulo: "Integração folha de pagamento → contabilidade — DE-PARA de rubricas"
tipo: traceability-matrix
publico: "Contador, BPO contábil, controladoria"
base_legal:
  - "ITG 2002 (R1) — itens 4-9B (reconhecimento)"
  - "NBC TG 25 (R2) — provisões"
  - "NBC TG 07 (R2) — subvenção"
  - "Manual eSocial — leiautes S-1010 (rubricas)"
  - "Lei nº 6.404/1976 (Lei das S.A. — escrituração)"
sistema_oscpro: "Cálculo da folha gera valores que precisam virar lançamentos contábeis"
ultima_revisao: "2026-05-06"
tags: [integracao-contabil, depara, rubricas, esocial-s1010, traceability-matrix]
---

# Integração folha → contabilidade — DE-PARA de rubricas

## Síntese executiva

A **folha de pagamento** produz valores monetários (salários, encargos, descontos, provisões); a **contabilidade** os transforma em **lançamentos** em contas específicas. A passagem de uma para outra precisa ser **mecânica e auditável** — caso contrário, balanço e demonstrações ficam inconsistentes.

Esta peça mapeia, lado a lado:
- **Coluna A (Norma)**: o que a CLT/legislação previdenciária + eSocial S-1010 entendem como cada rubrica
- **Coluna B (Implementação contábil)**: a conta do plano (ver [`plano-de-contas-detalhado.md`](plano-de-contas-detalhado.md)) onde cada rubrica entra
- **Coluna C (OSCpro)**: onde no sistema o valor é gerado

## Tipos de lançamento — visão geral

```
PROVENTOS (do empregado/prestador)        →  Despesa do tomador / Custo
ENCARGOS PATRONAIS                         →  Despesa do tomador
DESCONTOS                                  →  Conta a recolher (passivo) ou redução do bruto
PROVISÕES                                  →  Despesa + Passivo (NBC TG 25)
RETENÇÕES NA FONTE                         →  Conta a recolher (passivo)
```

## DE-PARA — folha CLT (mais complexo)

### Proventos

| Rubrica (norma/eSocial) | Conta contábil (plano detalhado) | Lançamento típico | OSCpro |
|---|---|---|---|
| Salário-base mensal | 5.1.1.0X.XX (Salários — categoria) | D Salários / C Salários a Pagar | `valor_base` |
| Hora extra 50% / 100% | 5.1.1.0X.XX | Idem | Via gratificação |
| Adicional noturno (CLT 73) | 5.1.1.0X.XX | Idem | Via gratificação |
| Insalubridade (CLT 192) | 5.1.1.0X.XX | Idem | Via gratificação |
| Periculosidade (CLT 193) | 5.1.1.0X.XX | Idem | Via gratificação |
| Gratificação habitual | 5.1.1.0X.XX | Idem | Via gratificação |
| 13º salário (gozo) | 5.1.1.06.XX (provisão revertendo) | D Provisão 13º / C Salários a Pagar | (folha especial) |
| Férias (gozo) + 1/3 | Idem | D Provisão Férias / C Salários a Pagar | (folha especial) |

### Encargos patronais (sem CEBAS)

| Encargo | Norma | Conta contábil | Lançamento | OSCpro |
|---|---|---|---|---|
| INSS patronal 20% | Lei 8.212/91 art. 22, I | 5.1.4.01.01 (Encargos sobre folha) | D Encargos / C INSS Patronal a Recolher (2.1.3.01.02) | Calculado via `tipo_inss` |
| SAT/RAT (1-3% × FAP) | Lei 8.212/91 art. 22, II + Decreto 6.957/09 | 5.1.4.01.01 | D Encargos / C SAT/RAT a Recolher (2.1.3.01.03) | `aliquota_fpas` |
| Sistema S (~5,8%) | Lei 7.787/89 + leis | 5.1.4.01.01 | D Encargos / C Terceiros a Recolher (2.1.3.01.04) | `aliquota_fpas` |
| FGTS 8% | Lei 8.036/90 | 5.1.4.01.01 | D Encargos / C FGTS a Recolher (2.1.3.02.01) | `aliquota_fgts` |

### Encargos patronais (com CEBAS)

| Encargo | Mudança |
|---|---|
| INSS patronal | **R$ 0,00** (imune) — apenas divulgação em NE (item 21 ITG 2002 + DIRBI) |
| SAT/RAT | **R$ 0,00** |
| Sistema S | **R$ 0,00** |
| FGTS | Continua devido (8%) |

> Lançamento alternativo: como a imunidade **não é receita** (NBC TG 07), não há lançamento patrimonial — a economia tributária aparece apenas pela **ausência** da despesa. Em notas explicativas (item 21 ITG 2002), divulga-se o valor que seria devido sem a imunidade.

### Descontos do empregado / segurado

| Desconto | Norma | Conta contábil | Lançamento | OSCpro |
|---|---|---|---|---|
| INSS empregado (tabela) | Lei 8.212/91 art. 28 | 2.1.3.01.01 (INSS Empregado a Recolher) | D Salários / C INSS Empregado a Recolher | `valor_inss` |
| INSS contribuinte individual 11% | Lei 8.212/91 art. 21 | 2.1.3.01.01 | Idem | `valor_inss` (para autônomo na folha de prestadores) |
| IRRF | RIR/2018 | 2.1.3.03.01 (IRRF a Recolher — empregados) | D Salários / C IRRF a Recolher | `valor_irpf` |
| IRRF autônomo | RIR/2018 | 2.1.3.03.02 (IRRF a Recolher — PF autônoma) | Idem | `valor_irpf` |
| ISS retido (autônomo) | LC 116/2003 + lei municipal | 2.1.3.04.03 (ISS Retido a Recolher) | D Pagamento / C ISS Retido a Recolher | `valor_iss` |
| Vale-transporte (até 6%) | Lei 7.418/85 | 2.1.4.04.01 (Vale-Transporte a Repassar) | D Salários / C Vale-Transporte a Repassar | Gratificação tipo desconto |
| Pensão alimentícia | CC + Lei 5.478/68 | 2.1.4.01.01 (Pensões Alimentícias a Pagar) | D Salários / C Pensão Alimentícia | Gratificação tipo desconto |
| Empréstimo consignado | Lei 10.820/03 | (passivo específico) | D Salários / C Consignado a Repassar | Gratificação tipo desconto |
| Mensalidade sindical (com autorização) | CLT + Reforma | 2.1.4.03.01 (Sindicato a Recolher) | D Salários / C Sindicato a Recolher | Gratificação tipo desconto |

### Provisões mensais (regime de competência — NBC TG 25)

| Provisão | Conta contábil | Lançamento | Frequência |
|---|---|---|---|
| Férias + 1/3 (1/12 ao mês) | 2.1.2.02.01 (Provisão Férias) + 5.1.4.02.01 (Despesa de Provisão) | D Despesa Provisão Férias / C Provisão Férias a Pagar | Mensal |
| 13º salário (1/12 ao mês) | 2.1.2.02.02 (Provisão 13º) + idem | Idem | Mensal |
| FGTS sobre Férias e 13º | 2.1.2.03.01 / 02 + idem | Idem | Mensal |
| INSS sobre Férias e 13º (zero se CEBAS) | 2.1.2.04.01 / 02 + idem | Idem | Mensal |

> Cruzar com [`../normas-cfc/nbc-tg-25-provisoes.md`](../normas-cfc/nbc-tg-25-provisoes.md).

## DE-PARA — folha de Prestadores (RPA)

### Proventos

| Rubrica | Conta | Lançamento | OSCpro |
|---|---|---|---|
| Pagamento bruto autônomo | 5.1.2.01.01 (RPA — Médicos) ou 5.1.2.02.01 (RPA — Demais) | D RPA / C Honorários a Pagar | `valor_bruto` |

### Encargos do tomador (sem CEBAS)

| Encargo | Conta | Lançamento |
|---|---|---|
| INSS patronal 20% sobre RPA (Lei 8.212/91 art. 22, III) | 5.1.4.01.01 | D Encargos / C INSS Patronal a Recolher |

### Retenções na fonte (do autônomo)

| Retenção | Conta | Lançamento |
|---|---|---|
| INSS empregado 11% | 2.1.3.01.01 | D Honorários / C INSS Empregado a Recolher |
| IRRF tabela progressiva | 2.1.3.03.02 | D Honorários / C IRRF PF a Recolher |
| ISS (se aplicável) | 2.1.3.04.03 | D Honorários / C ISS Retido a Recolher |

### Taxa de gestão (porcentagem_gerencial)

> A taxa de gestão é um **abate do recurso da parceria** — a OSC retém um percentual do pagamento ao prestador para cobrir custos administrativos da operação.

| Aspecto | Tratamento |
|---|---|
| Receita da OSC | Reconhecer como **receita de taxa de gestão** (4.X.X.X — conta criada no plano) |
| Despesa do contrato | A taxa **debita** do recurso da parceria (passivo `Recursos a Executar`) |
| Cálculo | `valor_gestao = valor_bruto × porcentagem_gerencial` |

Lançamento típico:

```
D Recursos de Contrato de Gestão a Executar (2.1.6.01.01)    [valor de gestão]
C Receita de Taxa de Gestão (conta criada — 4.X.X.X)          [valor de gestão]
```

> A taxa de gestão NÃO é parte do salário do prestador — é parte do recurso recebido pela OSC para custear a operação. Pode ser **questionada em prestação de contas** se exceder limite contratual.

## DE-PARA — folha de Prestadores PJ

| Operação | Conta | Lançamento |
|---|---|---|
| Honorário PJ (NF) | 5.1.3.01.01 (Honorários PJ — Saúde) | D Honorários PJ / C Fornecedores PJ Saúde (2.1.1.02.01) |
| IRRF retido (1,5% / 4,8% conforme atividade) | 2.1.3.03.03 | D Honorários PJ / C IRRF PJ a Recolher |
| PIS/COFINS/CSLL retidos (quando aplicável) | 2.1.3.04.01 / 02 | D Honorários PJ / C Tributos Retidos a Recolher |
| ISS retido (LC 116) | 2.1.3.04.03 | D Honorários PJ / C ISS Retido a Recolher |
| INSS retido (cooperativas, autônomos via PJ) | 2.1.3.05.01 | D Honorários PJ / C INSS Retido a Recolher |

## Lançamento da remessa bancária (saída de caixa)

Quando o pagamento é efetivado:

```
D Salários a Pagar / Honorários a Pagar / Fornecedores PJ        [valor líquido]
C Bancos — Conta Específica do Contrato (1.1.1.02.0X)             [idem]
```

Quando os tributos retidos são recolhidos via DARF/DAS:

```
D INSS a Recolher / IRRF a Recolher / ISS Retido a Recolher       [valor]
C Bancos — Conta Movimento Geral (ou Conta Específica)            [idem]
```

## Matriz de Rastreabilidade — campos do OSCpro × contas contábeis

| Campo OSCpro | Conta contábil sugerida | Norma |
|---|---|---|
| `valor_bruto` (RPA) | 5.1.2.0X.XX (RPA — categoria) | Lei 8.212/91 |
| `valor_inss` | 2.1.3.01.01 (passivo) | Lei 8.212/91 art. 21 |
| `valor_irpf` | 2.1.3.03.0X (passivo) | RIR/2018 |
| `valor_iss` | 2.1.3.04.03 (passivo) | LC 116/2003 |
| `valor_liquido` | 2.1.X.X.X (Salários ou Honorários a Pagar) | (movimento) |
| `valor_gestao` | 4.X.X.X (Receita Taxa de Gestão) + 2.1.6 (movimento no recurso da parceria) | Cláusula contratual + NBC TG 07 |
| `gratificacao_bruto` | 5.1.X.X.X (categoria correspondente) | CLT 457 |
| `descontos` | 2.1.X.X.X (passivos) | Diversos |
| `aliquota_fgts` × bruto | 2.1.3.02.01 (FGTS a Recolher) | Lei 8.036/90 |
| `aliquota_fpas` × bruto | 2.1.3.01.0X (passivos previdenciários) | Lei 8.212/91 + leis terceiros |

## Cuidados didáticos

1. **Lançamento errado de imunidade** é o erro mais frequente: lançar como receita o "valor que seria devido". Não. NBC TG 07 é claro: imunidade não é receita.
2. **Provisões mensais não são opcionais** (NBC TG 25) — sem elas, balanço e DRE distorcem.
3. **Custo dos serviços beneficentes** (item 8 ITG 2002) é uma agrupação **separada da despesa administrativa** — o rateio entre os centros faz a diferença para apuração de gratuidade CEBAS.
4. **Conta específica por parceria** (Lei 13.019/14 art. 51) deve ser respeitada inclusive nos pagamentos de tributos retidos quando o tributo é proveniente de pagamento daquela parceria.
5. **Taxa de gestão** é receita da OSC + redução do recurso da parceria — duplo lançamento.

## Cruzamentos

- [`plano-de-contas-detalhado.md`](plano-de-contas-detalhado.md) — plano de contas
- [`segregacao-recursos-restritos.md`](segregacao-recursos-restritos.md) — segregação por contrato
- [`centros-de-custo-e-rateio.md`](centros-de-custo-e-rateio.md) — rateio
- [`../normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — base contábil
- [`../normas-cfc/nbc-tg-07-subvencao.md`](../normas-cfc/nbc-tg-07-subvencao.md) — receitas
- [`../normas-cfc/nbc-tg-25-provisoes.md`](../normas-cfc/nbc-tg-25-provisoes.md) — provisões
- [`../../03-pessoas-rh/folha-encargos/calculo-rpa-taxa-gestao.md`](../../03-pessoas-rh/folha-encargos/calculo-rpa-taxa-gestao.md) — cálculo RPA
- [`../../03-pessoas-rh/folha-encargos/calculo-folha-clt.md`](../../03-pessoas-rh/folha-encargos/calculo-folha-clt.md) — cálculo CLT
- [`../../03-pessoas-rh/folha-encargos/tipos-gratificacao-desconto.md`](../../03-pessoas-rh/folha-encargos/tipos-gratificacao-desconto.md) — gratificações

## Riscos e armadilhas

- **Imunidade lançada como receita** — viola NBC TG 07
- **Provisões não atualizadas** — distorce regime de competência
- **Custo dos serviços beneficentes misturado** com despesa administrativa — impede CEBAS
- **Taxa de gestão sem segregação** — confunde receita com redução de recurso
- **Lançamento manual sem amarração à folha** — divergência crônica entre folha contábil e folha eSocial
- **DCTFWeb desalinhada** — autuação fiscal

## Fontes consultadas

- ITG 2002 (R1) e NBC TG 07/25
- Lei 8.212/1991 e 8.036/1990
- LC 116/2003
- LC 187/2021 (CEBAS)
- Manual eSocial S-1010
- Última verificação web: 2026-05-06
