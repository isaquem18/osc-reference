---
titulo: "Calendário operacional mensal da folha — passo a passo"
tipo: modelo-documento
publico: "Operação BPO, equipe de DP/RH da OSC, contador"
base_legal:
  - "Lei nº 8.036/1990 — prazo de recolhimento FGTS"
  - "Lei nº 8.212/1991 — prazo de recolhimento INSS"
  - "Manual eSocial — prazos de fechamento"
  - "IN RFB nº 2.005/2021 e atualizações — DCTFWeb"
  - "IN RFB nº 2.043/2021 — EFD-Reinf"
  - "IN RFB nº 2.198/2024 — DIRBI"
  - "Lei nº 7.418/1985 — vale-transporte (antecipado)"
sistema_oscpro: "Fluxo: criar folha → lançar valores → autorização → exportar remessa → conciliar → fechar"
ultima_revisao: "2026-05-06"
tags: [calendario, operacao-mensal, folha, prazos, traceability-matrix]
---

# Calendário operacional mensal da folha

## Síntese executiva

Operar folha de uma OSC-saúde de pequeno/médio porte é **disciplina temporal**: cada obrigação tem prazo legal, e atrasar uma fase **bloqueia a próxima**. Esta peça organiza o fluxo mensal típico, com **âncoras legais** e **passos no OSCpro**, em formato cronológico.

Convenções:
- **D** = primeiro dia útil do mês de referência (ex.: 01/06/2026 para folha de maio/2026)
- **D+N** = N dias úteis após D
- **MS** = mês subsequente (M+1)

## Fluxo geral

```
ANTES DO FECHAMENTO          FECHAMENTO              APÓS FECHAMENTO
(durante o mês de comp.)     (D+1 a D+15 do MS)       (D+16 a fim do MS)
─────────────────────────    ─────────────────       ─────────────────────
Lançamentos contínuos        Apuração e fechamento   Recolhimento e acessórias
- Admissões                  - Conferência            - DARF (DCTFWeb)
- Desligamentos              - Lançamentos finais     - FGTS Digital
- Variáveis (escala, faltas) - Geração de RPA/holerite- DIRBI
- Autorizações por lotação   - Comprovantes upload    - Conciliação banc.
                             - Remessa FENABRAN       - Prestação de contas
```

## Etapas detalhadas

### Etapa 1 — Configuração da folha (antes do início do mês)

| Tarefa | Norma | Onde no OSCpro |
|---|---|---|
| Criar período da folha (RPA e/ou CLT) | Regime de competência (NBC TG 26) | [`endpoints.payroll.create`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/folha-pagamento` |
| Configurar flags (incide_inss, tipo_inss, aliquota_iss, porcentagem_gerencial) | LC 187/2021, Lei 8.212/91, LC 116/2003 | [`configuracoes-folha-parametrizacao.md`](configuracoes-folha-parametrizacao.md) |
| (Opcional) Importar de folha anterior | (operacional) | `id_folha_importacao` |

### Etapa 2 — Lançamentos durante o mês (D-30 até fim do mês)

| Tarefa | Norma | Onde no OSCpro |
|---|---|---|
| Cadastro de novo prestador (admissão) | CLT art. 13 (CTPS) + eSocial S-2200 (CLT) | Cadastro PF/PJ/CLT |
| Lançamento de valores (RPA) por prestador | RIR/2018 | [`PayrollSendValues`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Payroll/DetailPayroll/PayrollSendValues) |
| Lançamento de gratificações/descontos | CLT 457-462 | [`PayrollGratification`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Payroll/DetailPayroll/PayrollGratification) |
| Autorização por lotação (anexar PDF) | (controle interno + plano de trabalho MROSC art. 42 Lei 13.019/14) | [`AddPermissionButton`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Payroll/DetailPayroll/AddPermissionButton) |
| Desligamento de empregado | CLT art. 477 + eSocial S-2299 | (cadastro CLT, marcar inativação) |
| Vale-transporte do mês seguinte | Lei 7.418/85 (antecipado) | Lançamento adiantamento (gratificação tipo desconto positivo no anterior, depois compensa) |

### Etapa 3 — Pré-fechamento (último dia do mês de competência)

| Tarefa | Onde no OSCpro |
|---|---|
| Conferir todos os prestadores ativos | Filtros em `listServiceProvidersPayroll` |
| Identificar prestadores **sem comprovante** | Filtro `lista_sem_comprovante=true` |
| Conferir gratificações/descontos pendentes | Listagem de gratificações por prestador |

### Etapa 4 — Fechamento (D+1 a D+5 do mês subsequente)

| Tarefa | Norma | Onde no OSCpro |
|---|---|---|
| Conferência final de valores | (controle interno) | UI de detalhamento |
| Geração de RPA (ou holerite) em lote | RIR/2018 + prática | [`exportPayrrolRPAList`](../../../4m/osc-web/src/hooks/Payroll/index.ts) |
| Exportação XLS para auditoria interna | (controle interno) | [`getPayrollExport`](../../../4m/osc-web/src/hooks/Payroll/index.ts) |
| Geração de remessa FENABRAN | Padrão FEBRABAN CNAB | [`exportPayrollFenabran`](../../../4m/osc-web/src/hooks/Payroll/index.ts) |
| Envio remessa ao banco | (operacional bancário) | (fora do sistema — via internet banking) |

### Etapa 5 — Pagamento e comprovação (D+5 a D+10)

| Tarefa | Norma | Onde no OSCpro |
|---|---|---|
| Pagamento bancário | (banco) | (externo) |
| Conciliação do retorno bancário | Padrão CNAB retorno | [`Remittance/Result.tsx`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Remittance/Result.tsx) |
| Upload de comprovantes (por prestador ou consolidado) | (controle interno) | [`getKeyFileProofBeforeUpload`](../../../4m/osc-web/src/hooks/Payroll/index.ts) e `proofImport` |
| Finalização automática quando todos os comprovantes estão presentes | (controle interno) | [`checkAndFinalizePayroll`](../../../4m/osc-web/src/hooks/Payroll/index.ts:627-673) |

### Etapa 6 — Obrigações acessórias (até D+15 do mês subsequente)

| Tarefa | Prazo legal | Onde no OSCpro / Externo |
|---|---|---|
| Recolhimento FGTS | **Até dia 20 do mês subsequente** (Lei 8.036/90 com nova regra do FGTS Digital) | FGTS Digital (externo) |
| Fechamento eSocial — eventos periódicos S-1200 | Conforme manual eSocial (geralmente até dia 15) | Externo + integração |
| EFD-Reinf | Mensal — até dia 15 do MS | Externo (sem UI dedicada no OSCpro) |
| DCTFWeb — confissão de débitos | Mensal — até dia 15 do MS (após fechamento eSocial e EFD-Reinf) | Externo |
| Pagamento DARF (INSS, IRRF, etc.) | Conforme tipo — geralmente dia 20 ou data específica | Externo |
| **DIRBI** — declaração de benefícios fiscais | **Até dia 20 do segundo mês subsequente** (IN 2.198/2024) | Externo (sem UI dedicada no OSCpro) |

### Etapa 7 — Prestação de contas mensal (D+15 a fim do mês)

| Tarefa | Norma | Onde no OSCpro |
|---|---|---|
| Demonstrativo da execução por contrato | Lei 13.019/14 arts. 63-65 | [`Accountability`](../../../4m/osc-web/src/hooks/Accountability) |
| Conciliação bancária da conta específica | Lei 13.019/14 art. 51 | (manual + cruzamento de extrato) |
| Anexação de comprovantes | Lei 13.019/14 art. 65 | Upload na prestação |
| Envio para assinatura digital | (controle interno) | [`sendSignature`](../../../4m/osc-web/src/hooks/Accountability) |
| Publicação na plataforma de transparência | Lei 13.019/14 art. 65 | (externo) |

## Calendário-resumo (visão de 1 página)

```
DIA  |  TAREFA                                                | NORMA / SISTEMA
─────┼────────────────────────────────────────────────────────┼─────────────────
M-30 | Configurar folha do mês M                              | OSCpro (criar folha)
~M-1 | Lançamentos finais do mês M (variáveis, escala)         | OSCpro
M+1  | Conferência geral, fechamento de lançamentos          | OSCpro
M+1-5| Geração de RPA/holerite, remessa FENABRAN              | OSCpro
M+5-10| Pagamento bancário e conciliação                      | Internet banking + OSCpro
M+10 | Upload comprovantes (S3) e finalização                 | OSCpro
M+15 | Fechamento eSocial S-1200, EFD-Reinf, DCTFWeb          | Externo
M+15 | DARF de IRRF, INSS empregado retido                    | Externo
M+20 | FGTS Digital (CLT)                                     | Externo (Lei 8.036/90)
M+20 | DIRBI (mês M-1, segundo mês subsequente)               | Externo (IN 2.198/2024)
M+30 | Prestação de contas mensal por contrato                | OSCpro Accountability + Lei 13.019/14
```

## Matriz de Rastreabilidade — calendário × prazos legais

| Prazo | Norma | Status no OSCpro |
|---|---|---|
| FGTS recolhimento | Lei 8.036/90 — geralmente dia 20 (FGTS Digital) | Cálculo via folha + recolhimento externo |
| INSS folha (empregados + autônomos retidos) | Lei 8.212/91 — geralmente dia 20 | DCTFWeb gera DARF |
| IRRF | RIR/2018 — geralmente dia 20 | Idem |
| eSocial S-1200 | Manual vigente | Eventos por integração |
| DCTFWeb | IN 2.005/2021 | Externo |
| EFD-Reinf | IN 2.043/2021 | Externo (sem UI no OSCpro) |
| DIRBI | IN 2.198/2024 — dia 20 do 2º mês subsequente | Externo (sem UI no OSCpro) |
| Prestação de contas (MROSC parcial) | Lei 13.019/14 + termo | Módulo Accountability |
| Plataforma de transparência | Lei 13.019/14 art. 65 | Externo |

## Cuidados didáticos

1. **Marcar todos os prazos no calendário** com folga: o feriado nacional ou municipal pode atrapalhar.
2. **Não atrasar fechamento eSocial**: o atraso bloqueia DCTFWeb, que bloqueia a DARF — efeito dominó.
3. **Conferência tripla** antes do fechamento: (a) RH × folha × backend, (b) folha × extrato bancário pós-pagamento, (c) demonstrativo × prestação de contas.
4. **Documentação contemporânea**: subir comprovante imediatamente após pagamento, não no fim do mês.
5. **Vale-transporte é antecipado**: o mês M+1 já deve ter sido provido até o final do mês M.

## Cruzamentos

- [`configuracoes-folha-parametrizacao.md`](configuracoes-folha-parametrizacao.md) — etapa 1
- [`calculo-rpa-taxa-gestao.md`](calculo-rpa-taxa-gestao.md) — etapa 2 (RPA)
- [`calculo-folha-clt.md`](calculo-folha-clt.md) — etapa 2 (CLT)
- [`02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md`](../../02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md) — etapa 6
- [`02-contabilidade/obrigacoes-acessorias/dirbi.md`](../../02-contabilidade/obrigacoes-acessorias/dirbi.md) — etapa 6
- [`02-contabilidade/prestacao-de-contas/prestacao-mrosc.md`](../../02-contabilidade/prestacao-de-contas/prestacao-mrosc.md) — etapa 7

## Riscos e armadilhas

- **Atraso na exportação FENABRAN** — pagamento atrasa, gera reclamações de prestadores
- **Comprovantes não conciliados** — folha não fecha automaticamente
- **Esquecer DIRBI** (norma de 2024, ainda em assimilação) — multa
- **Prestação de contas atrasada** — sanções administrativas conforme Lei 13.019/14 art. 70
- **Conferência só no fim do mês** — descobrir erros já em produção, com retrabalho

## Fontes consultadas

- Lei 8.036/1990: https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm
- Lei 8.212/1991: https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm
- Manual eSocial: http://www.gov.br/esocial
- IN RFB 2.005/2021 (DCTFWeb)
- IN RFB 2.043/2021 (EFD-Reinf)
- IN RFB 2.198/2024 (DIRBI)
- Lei 13.019/2014 (MROSC): https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm
- Última verificação web: 2026-05-06
