---
titulo: "Cálculo de RPA — base, retenções, taxa de gestão e exemplos"
tipo: traceability-matrix
publico: "Operação BPO, contador, equipe de DP/RH"
base_legal:
  - "Lei nº 8.212/1991 — INSS sobre contribuintes individuais"
  - "Decreto nº 3.048/1999 (RPS) — regulamentação"
  - "Lei nº 7.713/1988 e RIR/2018 (Decreto 9.580/2018) — IRPF"
  - "LC nº 116/2003 — ISS"
  - "LC nº 187/2021 — imunidade CEBAS"
  - "Portaria Interministerial MTPS — tabela do RGPS (anual)"
  - "Instrução Normativa RFB — tabela IRPF (mensal)"
sistema_oscpro: "Cálculo refletido em PayrollServiceProviderRequestDetails"
ultima_revisao: "2026-05-06"
tags: [rpa, calculo, taxa-gestao, inss, irpf, iss, traceability-matrix]
---

# Cálculo de RPA — base, retenções, taxa de gestão

## Síntese executiva

O **RPA (Recibo de Pagamento Autônomo)** documenta o pagamento de OSC para autônomo pessoa física. O cálculo envolve quatro componentes:

1. **Base de cálculo** (valor bruto)
2. **Encargos do tomador** (cota patronal de 20%, salvo imunidade CEBAS)
3. **Retenções na fonte** (INSS empregado 11%, IRPF, eventualmente ISS)
4. **Taxa de gestão** da OSC (porcentagem_gerencial)

Esta peça mostra a **fórmula passo a passo**, citando a norma de cada componente, e explica como o OSCpro materializa cada cálculo nos campos `valor_bruto`, `valor_inss`, `valor_iss`, `valor_irpf`, `valor_liquido`, `valor_gestao`.

## Norma × Implementação — componentes do RPA

### 1. Valor bruto (base)

| Norma | Conteúdo |
|---|---|
| **Lei 8.212/91 art. 21** | Base de cálculo do INSS contribuinte individual: total da remuneração paga, limitada ao teto do RGPS |
| **RIR/2018** | Base do IRPF: total recebido no mês, somado se múltiplas fontes pagadoras |

| OSCpro | Detalhe |
|---|---|
| `valor_bruto` | Valor lançado pela operação (definido em `PayrollSendValues`) |
| Possibilidade de `unir_calculo` | Se ligado, soma todos os lançamentos do mesmo CPF no mês para apurar **uma única base** — relevante para teto RGPS e tabela progressiva IRPF |

### 2. INSS empregado/segurado — 11% (com teto)

| Norma | Conteúdo |
|---|---|
| **Lei 8.212/91 art. 21** | Alíquota de **11%** do segurado contribuinte individual sobre a remuneração efetivamente recebida ou creditada |
| **Lei 8.212/91 art. 28, §5º + Portaria anual** | Limite máximo (teto) — atualizado anualmente |

| OSCpro | Detalhe |
|---|---|
| `valor_inss` | Calculado automaticamente quando flag `INSS=true` no lançamento |
| Teto aplicado | Cálculo respeita teto vigente (atualizado anualmente pela Portaria MTPS/INSS) |

### 3. INSS patronal — 20% (zero se CEBAS)

| Norma | Conteúdo |
|---|---|
| **Lei 8.212/91 art. 22, III** | Alíquota patronal de **20%** sobre remuneração paga ao contribuinte individual |
| **CF art. 195, §7º + LC 187/2021** | Imunidade total para entidade beneficente certificada (CEBAS) |
| **DIRBI (IN RFB 2.198/2024)** | Obrigatoriedade de declarar mensalmente o benefício usufruído |

| OSCpro | Detalhe |
|---|---|
| Flag `incide_inss` (folha) | Define globalmente se a folha gera cota patronal |
| `tipo_inss` (folha) | Código que reflete regime previdenciário (FPAS) |
| Cálculo automático | A cota patronal é calculada na DCTFWeb (após eSocial); valor não aparece como campo do prestador no frontend |

### 4. IRPF retido — tabela progressiva

| Norma | Conteúdo |
|---|---|
| **Lei 7.713/1988** + **RIR/2018** | IRPF retido pela fonte pagadora |
| **Tabela IRPF (RFB)** | Faixas e alíquotas atualizadas — geralmente válidas por ano-calendário |
| **Dependentes** | Dedução por dependente conforme tabela |

| OSCpro | Detalhe |
|---|---|
| `valor_irpf` | Calculado quando flag `IRPF=true` no lançamento |
| `num_dependentes` | Campo no cadastro do prestador, deduz da base |
| Múltiplas fontes pagadoras | OSC retém apenas como fonte; consolidação anual fica para a DIRPF do prestador |

### 5. ISS retido — quando aplicável

| Norma | Conteúdo |
|---|---|
| **LC 116/2003 + lei municipal** | Retenção de ISS pelo tomador conforme regra municipal |
| **Lista de serviços (LC 116, anexo)** | Serviços tributáveis listados |

| OSCpro | Detalhe |
|---|---|
| Flag `incide_iss` (folha) + `aliquota_iss` (folha) | Define alíquota global da folha |
| Flag `ISS` (lançamento) | Permite afastar a retenção em lançamento específico |
| `valor_iss` | Calculado automaticamente |

### 6. Taxa de gestão (porcentagem_gerencial)

| Origem | Conteúdo |
|---|---|
| **Cláusula contratual OSC × município** | Percentual do contrato dedicado a custos administrativos da operação |
| **Lei 13.019/2014 + Decreto 11.948/2024** | MROSC limita despesas administrativas custeáveis por termos — em geral via percentual no plano de trabalho |

| OSCpro | Detalhe |
|---|---|
| `porcentagem_gerencial` (folha) | Percentual aplicado à base; gera `valor_gestao` |
| `valor_gestao` (prestador) | Quanto a OSC retém para gestão a partir do pagamento — aparece como retenção na DRE como receita de gestão e baixa do recurso da parceria |
| Flag `calculo_gestao` (gratificação) | Define se uma gratificação **incide** ou **não** sobre a taxa de gestão |

## Exemplo numérico didático

> **Cenário**: OSC com CEBAS válido, contrato em município com ISS 5% para autônomos, taxa de gestão contratual de 10%. Médico plantonista (RPA), valor bruto do plantão R$ 2.000, sem dependentes.

### Passo a passo

```
Valor bruto                                  R$ 2.000,00
(-) INSS empregado (11% sobre R$ 2.000)      R$  (220,00)    [Lei 8.212 art. 21]
(-) IRPF (base R$ 1.780, faixa progressiva)  R$  (XX,XX)     [tabela RFB vigente]
(-) ISS retido (5% sobre R$ 2.000)           R$  (100,00)    [LC 116 + lei municipal]
                                             ────────────
Valor líquido recebido pelo prestador        R$ ~1.6XX,00

Componentes para a OSC e prestação de contas
   Cota patronal INSS (20%)                  R$    0,00     [imune CEBAS — LC 187]
   Taxa de gestão (10% sobre R$ 2.000)       R$  200,00     [contrato OSC × município]

Custo total para a parceria pública
   = Valor bruto                R$ 2.000,00
   + Taxa de gestão             R$   200,00
                                ────────────
                                R$ 2.200,00 (debitado do saldo da parceria)
```

### Sem CEBAS, mesmo cenário

```
Valor bruto                                  R$ 2.000,00
(-) INSS empregado 11%                       R$ (220,00)
(-) IRPF                                     R$ (XX,XX)
(-) ISS 5%                                   R$ (100,00)
                                             ────────────
Valor líquido recebido pelo prestador        R$ ~1.6XX,00

Encargos da OSC:
   Cota patronal INSS 20%                    R$  400,00     [Lei 8.212 art. 22]
   Taxa de gestão 10%                        R$  200,00

Custo total para a parceria
   = R$ 2.000 + R$ 400 + R$ 200 = R$ 2.600   (vs. R$ 2.200 com CEBAS — diferença de R$ 400 = 18,2%)
```

> Em escala, **20 plantões/mês × R$ 2.000 = R$ 40.000 de bruto**, a economia mensal com CEBAS é de **R$ 8.000** apenas em cota patronal — torna a manutenção da certificação financeiramente decisiva.

## Matriz de Rastreabilidade — RPA

| Componente | Norma | Campo OSCpro | Status |
|---|---|---|---|
| Valor bruto | RIR/2018; Lei 8.212/91 | `valor_bruto` | ✓ |
| INSS empregado 11% | Lei 8.212/91 art. 21 | `valor_inss` | ✓ |
| Teto RGPS | Portaria MTPS anual | Aplicado no cálculo | ✓ (depende de atualização periódica de tabela no backend) |
| IRPF tabela progressiva | Lei 7.713/88 + RIR | `valor_irpf` | ✓ (depende de atualização da tabela) |
| Dedução de dependentes | RIR/2018 | `num_dependentes` no cadastro | ✓ |
| ISS retido municipal | LC 116/2003 + lei municipal | `valor_iss` + `aliquota_iss` | ✓ (alíquota é manual; sem catálogo automático por município) |
| Cota patronal 20% (ou imune) | Lei 8.212/91 art. 22 + LC 187/2021 | Flag `incide_inss` + `tipo_inss` | ✓ |
| Taxa de gestão | Cláusula contratual + Decreto 11.948/2024 | `porcentagem_gerencial` + `valor_gestao` | ✓ |
| Geração de RPA físico | Prática consolidada | Endpoint `payroll/rpa` (individual) e `todos-rpa` (lote) | ✓ |
| Comprovante de pagamento | (controle interno) | Upload S3 via `proofImport` | ✓ |
| eSocial S-1200 | Manual eSocial | Sincronização via módulo eSocial | ⚠️ verificar cobertura completa |

## Cruzamentos

- [`configuracoes-folha-parametrizacao.md`](configuracoes-folha-parametrizacao.md) — flags da folha
- [`tipos-gratificacao-desconto.md`](tipos-gratificacao-desconto.md) — adicionais que entram na base
- [`01-legislacao/tributario/lc-187-2021-cebas.md`](../../01-legislacao/tributario/lc-187-2021-cebas.md) — efeito CEBAS
- [`01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md`](../../01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md) — outras imunidades
- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../../02-contabilidade/normas-cfc/itg-2002-r1.md) — segregação por contrato
- [`02-contabilidade/obrigacoes-acessorias/dirbi.md`](../../02-contabilidade/obrigacoes-acessorias/dirbi.md) — declaração de benefícios

## Riscos e armadilhas

- **`unir_calculo` desligado em prestador com múltiplos lançamentos**: pode gerar retenção a menor (cada base abaixo do teto, mas a soma acima)
- **Alíquota ISS desatualizada com mudança municipal**: retenção indevida ou faltante
- **CEBAS expirado e flag `incide_inss=false`**: cota patronal não recolhida, com risco de autuação retroativa
- **Taxa de gestão acima do teto contratual**: glosa em prestação de contas
- **Tabela IRPF/RGPS desatualizada no backend**: cálculos errados — atualização anual obrigatória

## Fontes consultadas

- Lei 8.212/1991: https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm
- Decreto 3.048/1999: https://www.planalto.gov.br/ccivil_03/decreto/d3048compilado.htm
- RIR/2018 (Decreto 9.580/2018): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/d9580.htm
- LC 116/2003: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm
- LC 187/2021: https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp187.htm
- Tabela RFB (IRPF mensal) e Portaria MTPS (RGPS) — verificar versões anuais vigentes
- Última verificação web: 2026-05-06
