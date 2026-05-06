---
titulo: "Configurações da folha — guia de parametrização (Norma × OSCpro)"
tipo: traceability-matrix
publico: "Operação BPO, contador responsável técnico, gestor da folha"
base_legal:
  - "Lei nº 8.212/1991 — custeio da seguridade social"
  - "Decreto nº 3.048/1999 — RPS (Regulamento da Previdência Social)"
  - "LC nº 187/2021 — CEBAS (imunidade do art. 195, §7º CF)"
  - "RIR/2018 — Decreto nº 9.580/2018 (IRRF)"
  - "LC nº 116/2003 — ISS sobre serviços"
  - "Manual eSocial vigente — leiautes S-1000, S-1005, S-1010 (códigos de classificação)"
  - "FPAS — códigos de Fundo da Previdência e Assistência Social (anexo do Decreto 3.048/99)"
sistema_oscpro: "Configurações em CreatePayrollFormValues e CreatePayrollCltFormValues"
ultima_revisao: "2026-05-06"
tags: [configuracao-folha, fpas, tipo-inss, aliquota, parametrizacao, traceability-matrix]
---

# Configurações da folha — parametrização

## Síntese executiva

Cada folha (de prestadores RPA ou de empregados CLT) no OSCpro é criada com um conjunto de **flags** que ditam **como o cálculo se comportará** durante o mês: incidência de INSS, alíquota de ISS, percentual gerencial (taxa de gestão), tipo de INSS aplicado (FPAS), entre outros. Esses controles existem porque a OSC pode ter:

- **Status tributário variado** (com ou sem CEBAS)
- **Categorias de prestadores diferentes** que mudam o tratamento previdenciário
- **Contratos com regras municipais distintas** (ISS varia por município)
- **Necessidade pontual** de unificar cálculos ou RPAs

Esta peça documenta cada flag, qual norma a sustenta, e o efeito prático no cálculo.

## Configurações da Folha de Prestadores (RPA)

Estrutura: [`CreatePayrollFormValues`](../../../4m/osc-web/src/hooks/Payroll/types.d.ts:23-35) + [`PayrollRequestDetails`](../../../4m/osc-web/src/hooks/Payroll/types.d.ts:53-66)

### Matriz de configuração — Folha de Prestadores

| Campo no OSCpro | Norma | Função | Quando ligar / desligar |
|---|---|---|---|
| `mes_folha` | Regime de competência (NBC TG 26) | Mês-base de competência da folha | Sempre — formato YYYY-MM-01 |
| `descricao` | (interno) | Texto descritivo livre | Em folhas especiais (ex.: 13º, complemento) |
| `incide_inss` (boolean) | Lei 8.212/91 art. 22, III + LC 187/2021 art. 9º | Define se a cota patronal de INSS de 20% incide sobre os pagamentos | **Desligar** quando OSC tem CEBAS válido (imunidade art. 195 §7º). **Ligar** quando OSC não tem CEBAS ou quando a categoria do prestador foge da imunidade |
| `tipo_inss` (numérico) | Manual eSocial — códigos FPAS (anexo Dec 3.048/99) | Código que identifica o "regime previdenciário" da folha — afeta cálculo de cota patronal e descontos do segurado | Vincular ao **CNAE/atividade da OSC** e ao perfil dos prestadores. Em saúde, varia conforme as atividades exercidas |
| `incide_iss` (boolean) | LC 116/2003 + lei municipal | Define se o pagamento gera retenção de ISS pelo tomador | Conferir lei municipal — em regra, autônomo PF (RPA) **não gera** ISS retido pelo tomador, mas alguns municípios exigem |
| `aliquota_iss` (string formatada) | Lei municipal | Alíquota de ISS aplicável | Variável por município (geralmente 2% a 5%) |
| `porcentagem_gerencial` (string formatada) | Cláusula do contrato OSC × município | **Taxa de gestão** sobre o pagamento — montante que a OSC retém para custos administrativos da operação | Conforme contrato de gestão / termo de fomento. Tipicamente 5-15%, com teto contratual |
| `unir_calculo` (boolean) | (operacional) | Unifica cálculos de prestadores que têm múltiplos lançamentos no mês | Ligar quando há vários pagamentos para o **mesmo CPF** no mês e se quer **somar a base** para retenção (importante para tabela progressiva de IRPF e teto de INSS) |
| `unir_rpa` (boolean) | (operacional) | Gera **um único RPA** consolidado por prestador no mês | Ligar para reduzir volume documental quando o cliente preferir um RPA por mês por prestador |
| `especial` (boolean) | (operacional) | Marca a folha como "especial" (ex.: 13º, rescisão, complemento) | Ligar em folhas extraordinárias |
| `id_folha_importacao` | (operacional) | Permite importar lançamentos de uma folha anterior como base | Útil para folhas recorrentes — copia prestadores e valores; ajustes feitos manualmente |

### Combinações típicas (didático)

| Cenário | `incide_inss` | `tipo_inss` | `incide_iss` | `aliquota_iss` | `porcentagem_gerencial` |
|---|---|---|---|---|---|
| OSC **com CEBAS**, contrato com município X (ISS 5%) | `false` | (código compatível com imunidade) | `true` | 5,00 | conforme contrato |
| OSC **sem CEBAS**, contrato com município Y (sem retenção ISS) | `true` | (código FPAS padrão) | `false` | — | conforme contrato |
| OSC com CEBAS em adequação (parcialmente imune) | `true` ou `false` | conforme parecer | conforme município | conforme município | conforme contrato |

> **Importante**: a flag `incide_inss` controla o que aparece no **cálculo da folha**. A imunidade efetiva depende de **CEBAS válido** (LC 187/2021), atendimento aos requisitos do CTN art. 14, e correta declaração na ECF (Bloco U) e DIRBI.

## Configurações da Folha CLT

Estrutura: [`CreatePayrollCltFormValues`](../../../4m/osc-web/src/hooks/PayrollClt/types.d.ts:18-29) + [`PayrollCltRequestDetails`](../../../4m/osc-web/src/hooks/PayrollClt/types.d.ts:51-66)

### Matriz de configuração — Folha CLT

| Campo no OSCpro | Norma | Função |
|---|---|---|
| `mes_folha` | Regime de competência | Mês-base |
| `aliquota_fgts` (string formatada) | Lei 8.036/1990 art. 15 | Alíquota de FGTS — **regra geral 8%**; em casos específicos (afastamento doente, contratos verde-amarelo extintos, etc.) pode variar |
| `aliquota_fpas` (string formatada) | Anexo Decreto 3.048/99 | Alíquota associada ao código FPAS — mais comum em saúde-OSC: variações para terceiros (Sistema S) |
| `porcentagem_gerencial` | Contrato OSC × município | Taxa de gestão (igual à folha RPA) |
| `tipo_inss` (numérico) | Manual eSocial | Código identifica o regime previdenciário da folha CLT |
| `unir_calculo` / `unir_rpa` | (operacional) | Mesma lógica da folha de prestadores |
| `especial` | (operacional) | Folha extra (13º, rescisão) |
| `id_folha_importacao` | (operacional) | Importar de folha anterior |

> A folha CLT **não tem** `incide_inss` boolean — em CLT o INSS patronal é regra (e a imunidade CEBAS é tratada no `tipo_inss` específico). O `aliquota_fgts` permite parametrizar casos especiais sem alterar a lei.

## Análise comparativa — Prestadores × CLT

| Aspecto | Folha Prestadores (RPA) | Folha CLT |
|---|---|---|
| Tipo de vínculo | Autônomo PF (segurado contribuinte individual) | Empregado celetista |
| Tabela base de cálculo | Tabela progressiva IRPF + teto RGPS para INSS 11% | Tabela IRPF + teto INSS empregado + descontos (DSR, faltas, etc.) |
| FGTS | Não devido | Devido (regra 8%) |
| Provisões mensais | Não há (pagamento autônomo é evento isolado) | Férias, 13º, encargos sobre eles (NBC TG 25) |
| Unicidade do RPA | Vários lançamentos podem virar um RPA (`unir_rpa`) | Holerite mensal único por contrato |
| Output operacional | RPA gerado em PDF | Holerite formal |

## Matriz de Rastreabilidade (cruzada)

| Exigência legal | Implementação OSCpro | Status |
|---|---|---|
| Cálculo de INSS empregado (autônomo) com 11% e teto RGPS | Cálculo automático no campo `valor_inss` do prestador, via flag `INSS` por lançamento | ✓ |
| Cálculo de IRPF tabela progressiva | Cálculo em `valor_irpf` com flag `IRPF` por lançamento | ✓ |
| Imunidade CEBAS sobre cota patronal | Flag `incide_inss` + `tipo_inss` adequado | ✓ |
| Declaração de imunidades (DIRBI) | **Não há tela DIRBI no OSCpro** | ⚠️ gap (cruzar com [`02-contabilidade/obrigacoes-acessorias/dirbi.md`](../../02-contabilidade/obrigacoes-acessorias/dirbi.md)) |
| Auditoria de mudanças nas configurações da folha | **Não há trilha de auditoria visível no frontend** | ⚠️ gap |
| Validação cruzada com CEBAS válido | **Não há validação automática** que garanta consistência entre `incide_inss=false` e CEBAS vigente | ⚠️ gap |
| Apuração e fechamento de competência (regime de competência NBC TG 26) | Fluxo `closePayroll` + finalização automática quando todos os comprovantes chegam | ✓ |

## Cuidados didáticos

1. **Trocar `incide_inss` em folha já em curso é perigoso**: pode invalidar cálculos já feitos. Em produção, a regra deve ser configurar uma vez no início da folha.
2. **`aliquota_fgts` parametrizável é flexibilidade, não brecha**: sempre usar o valor da lei (8%) salvo casos legítimos (afastamento por doença com FGTS reduzido, situações específicas previstas).
3. **`tipo_inss` reflete o FPAS**: se a OSC opera várias frentes (saúde + assistência social, por exemplo), pode haver mais de um código FPAS aplicável. Conferir no momento de criar a folha.
4. **`porcentagem_gerencial` impacta diretamente a prestação de contas**: o "valor de gestão" calculado entra no demonstrativo. Se o contrato com o município limita a "taxa administrativa" a, digamos, 5%, e a OSC parametrizou 7%, há **glosa potencial**.

## Cruzamentos

- [`calculo-rpa-taxa-gestao.md`](calculo-rpa-taxa-gestao.md) — cálculo do RPA com a taxa de gestão
- [`calculo-folha-clt.md`](calculo-folha-clt.md) — cálculo CLT detalhado
- [`tipos-gratificacao-desconto.md`](tipos-gratificacao-desconto.md) — adicionais e descontos
- [`01-legislacao/tributario/lc-187-2021-cebas.md`](../../01-legislacao/tributario/lc-187-2021-cebas.md) — efeito CEBAS
- [`02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md`](../../02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md) — obrigações acessórias

## Riscos e armadilhas

- **Tipo de INSS errado** — gera DCTFWeb inconsistente, retrabalho na DIRBI
- **`aliquota_iss` configurada com município errado** — gera retenção indevida ou faltante
- **`porcentagem_gerencial` acima do teto contratual** — glosa em fiscalização
- **Conflito CEBAS × `incide_inss=true`** — pagamento indevido de cota patronal sobre folha imune
- **Trocar configurações no meio do mês** — distorção dos lançamentos já feitos

## Fontes consultadas

- Lei 8.212/1991: https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm
- Decreto 3.048/1999 (RPS): https://www.planalto.gov.br/ccivil_03/decreto/d3048compilado.htm
- LC 187/2021: https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp187.htm
- LC 116/2003: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm
- Manual eSocial: http://www.gov.br/esocial
- Tabela FPAS — anexo III do RPS
- Última verificação web: 2026-05-06
