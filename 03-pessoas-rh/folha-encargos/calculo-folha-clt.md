---
titulo: "Cálculo da Folha CLT — base, encargos, provisões e exemplo"
tipo: traceability-matrix
publico: "DP/RH, contador, equipe de folha"
base_legal:
  - "CLT — Decreto-Lei 5.452/1943"
  - "Lei nº 8.212/1991 — custeio (INSS patronal e SAT/RAT)"
  - "Lei nº 8.036/1990 — FGTS"
  - "Decreto nº 99.684/1990 — regulamento do FGTS"
  - "RIR/2018 (Decreto 9.580/2018) — IRRF"
  - "Lei nº 4.090/1962 — 13º salário"
  - "CF art. 7º, XVII — adicional de 1/3 férias"
  - "LC nº 187/2021 — imunidade CEBAS"
  - "Decreto nº 6.957/2009 — FAP/RAT"
sistema_oscpro: "Folha CLT em PayrollClt + estrutura PayrollCltServiceProviderRequestDetails"
ultima_revisao: "2026-05-06"
tags: [folha-clt, calculo, fgts, inss, irpf, provisoes, traceability-matrix]
---

# Cálculo da Folha CLT

## Síntese executiva

A folha CLT é mais complexa que a folha de prestadores porque inclui:

- **Encargos sobre o empregado** (INSS, IRPF, descontos legais)
- **Encargos do empregador** (cota patronal, SAT/RAT, Sistema S, FGTS)
- **Provisões** (férias + 1/3, 13º salário, encargos sobre eles)
- **Adicionais e gratificações** (insalubridade, periculosidade, noturno)
- **Descontos** (faltas, vale-transporte, vale-alimentação, pensão alimentícia)

Esta peça mapeia cada componente à sua base legal e ao campo correspondente no **OSCpro**.

## Estrutura do cálculo CLT no OSCpro

Os campos do prestador na folha CLT estão em [`PayrollCltServiceProviderRequestDetails`](../../../4m/osc-web/src/hooks/PayrollClt/types.d.ts:68-98):

```
valor_bruto                  - salário-base + adicionais
valor_base                   - base de cálculo do INSS após exclusões
gratificacao_bruto           - total bruto de gratificações
gratificacao_adicional       - parcela adicional vinculada à gestão
gratificacao_liquido         - líquido de gratificações
descontos                    - descontos do mês (faltas, VT, etc.)
valor_bruto_total            - bruto consolidado
valor_inss                   - INSS empregado retido
valor_iss                    - ISS quando aplicável (raro em CLT)
valor_irpf                   - IRRF retido
valor_liquido                - valor a pagar ao empregado
valor_gestao                 - taxa de gestão da OSC
```

## Componentes — Norma × Implementação

### 1. Salário-base + adicionais (valor bruto)

| Norma | Conteúdo |
|---|---|
| **CLT art. 457** | Remuneração: salário + gratificações ajustadas + comissões + percentagens + abonos |
| **CLT art. 458** | Salário utilidade — alimentação, habitação (com restrições da Reforma Trabalhista) |
| **CLT arts. 192/193** | Insalubridade (10/20/40%) e Periculosidade (30%) |
| **CLT art. 73** | Adicional noturno mínimo 20% |
| **CCT/ACT da categoria** | Adicionais e benefícios coletivos |

| OSCpro | Detalhe |
|---|---|
| Salário-base vigente | Buscado em `clt.remuneration` (histórico) com base em `data_inicial` × `data_final` |
| Adicionais e gratificações | Lançados via `gratificacaoBruto` / Tipos no módulo de gratificações |
| Adicional noturno | Tratado via gratificação tipo específico (verificar `tipo: number`) |

### 2. INSS empregado — tabela progressiva

| Norma | Conteúdo |
|---|---|
| **Lei 8.212/91 art. 28** | Salário-de-contribuição |
| **Portaria MTPS anual** | Tabela do RGPS com 4 faixas (a partir de 2020) — alíquota efetiva progressiva |

| OSCpro | Detalhe |
|---|---|
| `valor_inss` | Calculado automaticamente sobre `valor_base` |
| Teto RGPS | Aplicado conforme tabela vigente (anual) |

### 3. IRPF empregado — tabela progressiva mensal

| Norma | Conteúdo |
|---|---|
| **Lei 7.713/1988** + **RIR/2018** | Retenção mensal pela fonte pagadora |
| **Tabela mensal RFB** | 5 faixas com alíquotas até 27,5% |
| **Deduções** | Dependentes, INSS retido, pensão judicial, previdência privada (limite legal) |

| OSCpro | Detalhe |
|---|---|
| `valor_irpf` | Calculado automaticamente |
| Dependentes | Campo `num_dependentes` no cadastro |
| INSS deduzido da base | Aplicado automaticamente |

### 4. Cota patronal de INSS — 20% (zero se CEBAS)

| Norma | Conteúdo |
|---|---|
| **Lei 8.212/91 art. 22, I** | 20% sobre folha |
| **CF art. 195, §7º + LC 187/2021** | Imunidade total se CEBAS |
| **DIRBI (IN RFB 2.198/2024)** | Declaração mensal do benefício |

| OSCpro | Detalhe |
|---|---|
| `tipo_inss` (folha CLT) | Define o regime — código compatível com imunidade quando CEBAS válido |
| Cálculo | Apurado pela DCTFWeb após eSocial; não aparece como campo individual do empregado no frontend |

### 5. SAT/RAT — 1% / 2% / 3% (zero se CEBAS)

| Norma | Conteúdo |
|---|---|
| **Lei 8.212/91 art. 22, II** | Alíquota base conforme grau de risco da atividade preponderante |
| **Decreto 6.957/2009** | Define **FAP** (Fator Acidentário de Prevenção) — multiplica RAT entre 0,5 e 2,0 |
| **CNAE da entidade** | Determina o RAT base (1, 2 ou 3%) |
| **CEBAS** | Imune |

| OSCpro | Detalhe |
|---|---|
| `aliquota_fpas` | Reflete somatório de SAT/RAT + Sistema S aplicáveis |
| Cálculo | Automático conforme `tipo_inss` e `aliquota_fpas` |

### 6. Contribuições para terceiros (Sistema S) — ~5,8% (zero se CEBAS)

| Norma | Conteúdo |
|---|---|
| **Lei 7.787/1989** + leis específicas (SESC, SENAC, INCRA, FNDE, SEBRAE etc.) | Conjunto de contribuições compulsórias por CNAE |
| **Decreto 3.048/1999 anexo III** | Tabela FPAS/Terceiros |
| **CEBAS** | Imune |

| OSCpro | Detalhe |
|---|---|
| `aliquota_fpas` parametrizável | Cobre o agregado |

### 7. FGTS — 8% sobre remuneração

| Norma | Conteúdo |
|---|---|
| **Lei 8.036/1990 art. 15** | Alíquota de **8%** sobre remuneração mensal |
| **Decreto 99.684/1990** | Regulamento |
| **Multa rescisória** | 40% sobre saldo do FGTS na rescisão sem justa causa (Lei 8.036/90 art. 18, §1º) |
| **CEBAS** | **NÃO há imunidade** — FGTS é direito do trabalhador, não tributo |

| OSCpro | Detalhe |
|---|---|
| `aliquota_fgts` parametrizável | Default 8%, ajustável para casos específicos (afastamento por doença etc.) |
| Recolhimento | Via FGTS Digital (sem tela dedicada no frontend — apurado por integração eSocial) |

### 8. Descontos legais e contratuais

| Tipo | Norma | OSCpro |
|---|---|---|
| Faltas, atrasos | CLT art. 462 | Lançamento via gratificação tipo "desconto" |
| Vale-transporte | Lei 7.418/1985 — limite de 6% sobre salário | Lançamento via gratificação tipo desconto |
| Vale-alimentação (parcela do empregado) | Lei do PAT (Lei 6.321/1976) | Lançamento via gratificação tipo desconto |
| Plano de saúde (parcela do empregado) | Contratual | Idem |
| Pensão alimentícia | Lei 5.478/1968 + Código Civil | Idem |
| Mensalidade sindical | CCT/ACT (após Reforma) | Idem (com cuidado pós-Reforma — só com autorização individual) |

### 9. Provisões obrigatórias (regime de competência)

| Provisão | Norma | OSCpro |
|---|---|---|
| Férias + 1/3 | CLT arts. 129+ + CF art. 7º, XVII | **Não vi tela dedicada de provisão no frontend** — apuração via backend e demonstrações contábeis |
| 13º salário | Lei 4.090/1962 | Idem |
| FGTS sobre férias e 13º | Lei 8.036/90 | Idem |
| INSS sobre férias e 13º (zero se CEBAS) | Lei 8.212/91 | Idem |
| Multa rescisória 40% (eventual) | Lei 8.036/90 | Idem |

> Para tratamento contábil dessas provisões, ver [`02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md`](../../02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md).

### 10. Taxa de gestão

| Origem | Conteúdo |
|---|---|
| Cláusula contratual + Decreto 11.948/2024 | Percentual aplicado sobre o pagamento; abate do recurso da parceria |

| OSCpro | Detalhe |
|---|---|
| `porcentagem_gerencial` (folha) | Percentual aplicado |
| `valor_gestao` (empregado) | Valor calculado |

## Exemplo numérico didático

**Cenário**: enfermeira CLT, salário R$ 5.000, sem dependentes, OSC com CEBAS, contrato com taxa de gestão 10%.

```
Salário-base                                R$ 5.000,00
Adicional de insalubridade 20% sobre piso   R$  ~XXX (varia conforme NR-15 e jurisprudência)
                                            ──────────
Valor bruto                                 R$ 5.XXX
(-) INSS empregado (tabela progressiva)     R$  (XXX)         [Lei 8.212/91 art. 28]
(-) IRPF (tabela progressiva)               R$  (XXX)         [RIR/2018]
                                            ──────────
Valor líquido empregado                     R$ ~3.XXX

Encargos do empregador (sobre R$ 5.XXX):
   Cota patronal INSS 20%                   R$    0,00       [imune CEBAS]
   SAT/RAT (com FAP)                        R$    0,00       [imune CEBAS]
   Sistema S ~5,8%                          R$    0,00       [imune CEBAS]
   FGTS 8%                                  R$  ~410,00      [Lei 8.036/90 — sempre devido]

Provisões mensais (regime de competência):
   1/12 de férias + 1/3                     R$  ~XXX
   1/12 de 13º salário                      R$  ~XXX
   FGTS sobre férias e 13º                  R$  ~XXX

Taxa de gestão 10%                          R$  ~5XX
```

> O custo total **mensal** para a parceria é a soma do bruto + FGTS + taxa de gestão + parcela das provisões. Em uma OSC sem CEBAS, somariam-se aproximadamente R$ 1.450 (29% do bruto) em INSS+SAT+Sistema S — diferença material que justifica manutenção rigorosa do CEBAS.

## Matriz de Rastreabilidade — Folha CLT

| Componente | Norma | Campo OSCpro | Status |
|---|---|---|---|
| Remuneração vigente | CLT + histórico | `clt.remuneration` por data | ✓ |
| Adicional insalubridade | CLT 192 + NR-15 | Via gratificações | ✓ (sem catálogo de tipos) |
| Adicional periculosidade | CLT 193 | Idem | ✓ |
| Adicional noturno | CLT 73 | Idem | ✓ |
| INSS empregado | Lei 8.212/91 + tabela RGPS | `valor_inss` | ✓ |
| IRPF | RIR/2018 + tabela RFB | `valor_irpf` | ✓ |
| FGTS 8% | Lei 8.036/90 | `aliquota_fgts` | ✓ (default 8%) |
| Cota patronal e SAT/RAT (zero se CEBAS) | Lei 8.212/91 + LC 187/2021 | `tipo_inss` + `aliquota_fpas` | ✓ |
| Sistema S | Lei 7.787/89 + leis | `aliquota_fpas` | ✓ |
| Provisão de férias e 13º | CLT + Lei 4.090/62 | Não vi UI dedicada | ⚠️ apurado via backend / contabilidade |
| Multa rescisória 40% FGTS | Lei 8.036/90 art. 18, §1º | Sem fluxo de rescisão dedicado | ⚠️ gap |
| Vale-transporte (limite 6%) | Lei 7.418/85 | Via gratificação tipo desconto | ✓ (sem trava do limite legal) |
| Pensão alimentícia | Código Civil + Lei 5.478/68 | Via gratificação tipo desconto | ✓ |
| eSocial S-1200 | Manual eSocial | `/folha-pagamento-clt/esocial` | ✓ |
| FGTS Digital | Lei 8.036/90 + Portaria MTE | Sem tela dedicada | ⚠️ gap |

## Cuidados didáticos

1. **Salário-base vigente**: a folha do mês X deve buscar a remuneração com `data_inicial ≤ X` e (`data_final >= X` ou `data_final = null`). Se não houver registro, **erro do operador** ao não cadastrar o histórico.
2. **`aliquota_fgts` parametrizável**: usar 8% por padrão. Casos legítimos para alterar: contrato verde-amarelo (extinto, mas legados), afastamento previdenciário, regimes especiais.
3. **Provisões fora da tela**: a operação BPO precisa garantir que **a contabilidade** registre as provisões mensalmente (NBC TG 25), mesmo que o frontend não tenha UI específica.
4. **Rescisão**: hoje feita por lançamentos pontuais — **alto risco de erro**. Recomenda-se validação manual com calculadora externa (TST, sindicato) até que o sistema tenha módulo dedicado.

## Cruzamentos

- [`configuracoes-folha-parametrizacao.md`](configuracoes-folha-parametrizacao.md) — flags da folha CLT
- [`tipos-gratificacao-desconto.md`](tipos-gratificacao-desconto.md) — adicionais e descontos
- [`historico-remuneracao-clt.md`](../clt-aplicada/historico-remuneracao-clt.md) — alimenta o cálculo
- [`02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md`](../../02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md) — provisões
- [`02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md`](../../02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md) — eSocial e FGTS Digital

## Riscos e armadilhas

- **Histórico de remuneração ausente** em mês retroativo
- **Adicional de insalubridade calculado sobre base errada** (debate jurisprudencial — base de cálculo: salário-mínimo vs. piso da categoria)
- **Provisões não atualizadas** mensalmente — distorce demonstrações
- **FGTS rescisório (40%)** não previsto — passivo escondido
- **Vale-transporte acima do limite legal** (6% do salário) — desconto indevido

## Fontes consultadas

- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm
- Lei 8.036/1990 (FGTS): https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm
- Decreto 99.684/1990: https://www.planalto.gov.br/ccivil_03/decreto/d99684.htm
- Lei 8.212/1991: https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm
- LC 187/2021: https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp187.htm
- Lei 4.090/1962 (13º): https://www.planalto.gov.br/ccivil_03/leis/l4090.htm
- Lei 7.418/1985 (VT): https://www.planalto.gov.br/ccivil_03/leis/l7418.htm
- Decreto 6.957/2009 (FAP): https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d6957.htm
- Última verificação web: 2026-05-06
