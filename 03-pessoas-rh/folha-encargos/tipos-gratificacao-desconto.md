---
titulo: "Tipos de gratificação e desconto na folha — taxonomia operacional"
tipo: traceability-matrix
publico: "DP/RH, contador, equipe de folha, BPO"
base_legal:
  - "CLT art. 457 — natureza salarial vs. indenizatória"
  - "CLT art. 458 — utilidades"
  - "CLT arts. 460-462 — descontos"
  - "Lei nº 13.467/2017 (Reforma) — natureza não-salarial de várias parcelas"
  - "Lei nº 6.321/1976 (PAT) — alimentação do trabalhador"
  - "Lei nº 7.418/1985 — vale-transporte"
  - "Manual eSocial — códigos de rubricas (S-1010)"
sistema_oscpro: "Campos `tipo: number`, `descricao`, `valor`, `calculo_gestao` em SendPayrollGratificationFormProps"
ultima_revisao: "2026-05-06"
tags: [gratificacoes, descontos, rubricas, esocial-s1010, traceability-matrix]
---

# Tipos de gratificação e desconto

## Síntese executiva

Na folha (RPA ou CLT), além do salário/valor base, podem haver **adicionais** (gratificações) e **descontos** lançados pontualmente. No OSCpro, esses lançamentos são tratados como uma única entidade — **gratificação/desconto** — com o campo `tipo: number` distinguindo a natureza.

Esta peça mapeia:
- **Natureza jurídica** de cada parcela (salarial × indenizatória) — implica encargos
- **Códigos de rubrica eSocial** correspondentes (S-1010)
- **Tratamento contábil** (vai para custo, despesa, ou redutora?)
- **Trava `calculo_gestao`** — define se a parcela incide sobre a taxa de gestão

## Importância da natureza jurídica

A diferença entre **parcela salarial** e **parcela indenizatória** é central:

| Natureza | Efeitos |
|---|---|
| **Salarial** | Integra base de INSS, FGTS, IRPF, férias, 13º. Repercute em rescisão |
| **Indenizatória** | Não integra base de encargos — não compõe férias, 13º, etc. |

> **Risco legal**: se uma parcela paga como "ajuda de custo" (indenizatória) for, na verdade, salarial disfarçada, pode haver **caracterização posterior** com cobrança retroativa de encargos e reflexos.

## Catálogo de tipos comuns — Norma × Implementação

> **Importante**: o campo `tipo: number` no OSCpro é numérico (ex.: `tipo: 1`, `tipo: 2`). A semântica de cada código depende do **catálogo do backend** — não está exposta no frontend de forma evidente. Esta peça lista os tipos típicos esperados; a equivalência exata com os códigos numéricos do OSCpro deve ser confirmada no backend.

### Categoria — Adicionais com natureza salarial

| Tipo conceitual | Norma | Natureza | Efeito na base |
|---|---|---|---|
| **Adicional de insalubridade** | CLT art. 192 + NR-15 | Salarial | Integra INSS, FGTS, IRPF, reflexos |
| **Adicional de periculosidade** | CLT art. 193 + NR-16 | Salarial | Idem |
| **Adicional noturno** | CLT art. 73 | Salarial | Idem |
| **Hora extra** | CF art. 7º, XVI + CLT art. 59 | Salarial | Idem |
| **Adicional por tempo de serviço (anuênio, biênio, quinquênio)** | CCT/ACT | Salarial | Idem |
| **Gratificação de função** | CLT art. 62, II + súmula TST 372 | Salarial (com ressalvas) | Idem |
| **Bonificação variável** | Contrato/regulamento interno | Salarial (regra) | Idem |
| **Comissão** | CLT art. 466 | Salarial | Idem |

### Categoria — Parcelas indenizatórias / não-salariais

| Tipo conceitual | Norma | Natureza | Limite legal |
|---|---|---|---|
| **Vale-transporte (parte do empregador)** | Lei 7.418/85 | Indenizatória | — |
| **Vale-alimentação (PAT)** | Lei 6.321/76 + Lei 13.467/17 | Indenizatória | — |
| **Diárias de viagem** | CLT art. 457, §2º (alterado pela Lei 13.467/17) | Indenizatória | (após Reforma, sempre) |
| **Reembolso de despesas** | (contratual) | Indenizatória | Comprovação obrigatória |
| **Auxílio-creche** | (CCT) | Indenizatória | — |
| **Plano de saúde (parte do empregador)** | CLT art. 458 + Reforma | Indenizatória (após Reforma) | — |
| **PLR (Participação nos Lucros e Resultados)** | Lei 10.101/2000 | Indenizatória | — |

### Categoria — Descontos

| Tipo conceitual | Norma | Limite legal |
|---|---|---|
| **Faltas e atrasos** | CLT art. 462, §1º | Sem limite (proporcional) |
| **Vale-transporte (parte do empregado)** | Lei 7.418/85 | Máximo **6%** do salário-base |
| **Vale-alimentação (parte do empregado)** | Lei 6.321/76 | Conforme regulamento PAT |
| **Plano de saúde (parte do empregado)** | Contratual | — |
| **Pensão alimentícia** | Lei 5.478/68 + CC | Conforme decisão judicial |
| **Empréstimo consignado** | Lei 10.820/2003 + CLT art. 462 | Limites consolidados (35%, 5% cartão consignado) |
| **Adiantamento salarial** | (contratual) | — |
| **Mensalidade sindical** | CLT art. 545 + Reforma | Após Reforma, **só com autorização individual** (Lei 13.467/17) |

## Implementação no OSCpro

### Estrutura do lançamento

```typescript
interface SendPayrollGratificationFormProps {
  id_prestador_folha: number;   // a quem se refere
  tipo: number;                  // código do tipo (catálogo backend)
  descricao: string;             // texto livre — observação operacional
  valor: number | string;        // valor positivo (gratificação) ou negativo (desconto)
  calculo_gestao?: boolean;      // se incide sobre a taxa de gestão
}
```

Fontes:
- [`SendPayrollGratificationFormProps`](../../../4m/osc-web/src/hooks/Payroll/types.d.ts:250-256)
- [`SendPayrollCltGratificationFormProps`](../../../4m/osc-web/src/hooks/PayrollClt/types.d.ts:215-221)

### Fluxo no sistema

1. **Cadastrar lançamento** via [`PayrollGratification`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Payroll/DetailPayroll/PayrollGratification) (modal ou tela)
2. **Listar lançamentos** do prestador via [`getPayrollServiceProviderGratifications`](../../../4m/osc-web/src/hooks/Payroll/index.ts)
3. **Excluir** via [`deletePayrollGratifications`](../../../4m/osc-web/src/hooks/Payroll/index.ts)

### Flag `calculo_gestao` — ponto crítico

| Cenário | `calculo_gestao` |
|---|---|
| Adicional que vai aumentar o "valor administrável" | `true` (incide sobre taxa de gestão) |
| Reembolso de despesa (não é remuneração) | `false` (não pode incidir taxa) |
| Adicional contratual previsto no plano de trabalho | Conforme cláusula |

> Mau uso da flag pode gerar **glosa em prestação de contas** (taxa de gestão calculada sobre parcela não admissível) ou **redução indevida** da base.

## Matriz de Rastreabilidade — gratificações × eSocial

| Tipo de parcela | Norma | Rubrica eSocial S-1010 (típica) | Implementação OSCpro |
|---|---|---|---|
| Salário-base | CLT art. 457 | 1000 (Mensal) | Não é gratificação — campo `valor_base` |
| Hora extra 50% | CF art. 7º, XVI | 1300 (variável) | Tipo de gratificação (verificar código numérico) |
| Adicional noturno | CLT art. 73 | 1310 | Idem |
| Insalubridade | CLT art. 192 | 1330 | Idem |
| Periculosidade | CLT art. 193 | 1340 | Idem |
| 13º salário (mensal proporcional) | Lei 4.090/62 | 1500 | (apurado em folha especial / provisão) |
| Férias (gozo) | CLT art. 129+ | 1700 | (apurado em folha especial) |
| Vale-transporte (empresa) | Lei 7.418/85 | 6010 | Tipo desconto/gratificação (parte empresa) |
| Vale-alimentação (PAT) | Lei 6.321/76 | 6020 | Tipo desconto/gratificação (parte empresa) |
| Desconto VT empregado | Lei 7.418/85 | 9100 | Tipo desconto |
| Desconto pensão alimentícia | CC + Lei 5.478/68 | 9200 | Tipo desconto |

> **Recomendação**: a equipe BPO/operação deveria documentar internamente o **catálogo `tipo: number` do OSCpro × rubrica eSocial S-1010** correspondente. Sem essa tabela, há risco de classificação errada.

## Cuidados didáticos

1. **Sempre questionar a natureza** antes de lançar: salarial ou indenizatória? A escolha errada gera passivo trabalhista (se faltar) ou imposto pago a maior (se sobrar).
2. **`calculo_gestao` exige análise**: mesmo dentro de uma OSC, parcelas iguais podem ter tratamento diferente conforme a cláusula contratual com o município.
3. **Limites legais devem ser respeitados** mesmo sem trava do sistema: VT 6%, consignado 35%, etc.
4. **Descontos com autorização**: Reforma Trabalhista mudou regra de mensalidade sindical e consignados — exigem autorização individual atual.
5. **Reembolso de despesa requer comprovação** documental — sem nota/recibo, vira "ajuda de custo" (potencialmente salarial).

## Cruzamentos

- [`calculo-rpa-taxa-gestao.md`](calculo-rpa-taxa-gestao.md) — base do RPA com gratificações
- [`calculo-folha-clt.md`](calculo-folha-clt.md) — efeito em base de encargos
- [`configuracoes-folha-parametrizacao.md`](configuracoes-folha-parametrizacao.md) — flags da folha
- [`02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md`](../../02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md) — eSocial S-1010
- [`01-legislacao/trabalhista/clt-aplicada-osc-saude.md`](../../01-legislacao/trabalhista/clt-aplicada-osc-saude.md) — CLT aplicada

## Riscos e armadilhas

- **Lançar como indenizatória** o que é salarial — passivo trabalhista
- **Faltar trava de limite VT (6%)** — desconto indevido contestado
- **Confundir gratificação ad hoc com gratificação habitual** (Súmula TST 372) — incorporação ao salário
- **`calculo_gestao` inconsistente** entre folhas — flutuação no demonstrativo
- **Lançamento sem `descricao`** clara — fragilidade em auditoria

## Fontes consultadas

- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm
- Lei 13.467/2017 (Reforma): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm
- Lei 7.418/1985: https://www.planalto.gov.br/ccivil_03/leis/l7418.htm
- Lei 6.321/1976: https://www.planalto.gov.br/ccivil_03/leis/l6321.htm
- Manual eSocial — leiaute S-1010
- Súmula TST 372: TST
- Última verificação web: 2026-05-06
