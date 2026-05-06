---
titulo: "Regimes de contratação em OSC-saúde — RPA × PJ × CLT"
tipo: traceability-matrix
publico: "Diretoria OSC, contador, equipe de DP/RH, BPO contábil"
base_legal:
  - "CLT — Decreto-Lei nº 5.452/1943, com Reforma Trabalhista (Lei nº 13.467/2017)"
  - "Lei nº 9.608/1998 — Serviço Voluntário (regime alternativo)"
  - "Lei nº 8.212/1991 — Custeio da Seguridade Social (contribuição autônomos/PJ)"
  - "Decreto nº 3.048/1999 — Regulamento da Previdência Social (RPS)"
  - "Lei nº 5.172/1966 — CTN art. 45 (sujeição passiva IRRF)"
  - "Lei nº 7.713/1988 e RIR/2018 (Decreto nº 9.580/2018) — IRPF retido"
  - "Lei Complementar nº 116/2003 — ISS sobre serviços"
  - "Lei nº 12.842/2013 — Ato Médico (privacidades por categoria)"
  - "Lei nº 7.498/1986 — Exercício da Enfermagem"
sistema_oscpro: "Módulos paralelos ServiceProviders (PF/RPA), Autonomous (PJ) e Clt (CLT) + Payroll/PayrollClt"
ultima_revisao: "2026-05-06"
tags: [regimes-contratacao, rpa, pj, clt, pessoas-rh, traceability-matrix, oscpro]
---

# Regimes de contratação em OSC-saúde — Matriz Norma × Implementação

## Síntese executiva

OSCs gestoras de saúde tipicamente operam **três regimes de contratação simultâneos**: **RPA** (autônomo pessoa física com retenções), **PJ** (pessoa jurídica prestadora de serviços) e **CLT** (empregado celetista). Cada regime tem um conjunto distinto de **deveres legais** (registro, encargos, retenções, obrigações acessórias) e, no software **OSCpro**, é tratado por **um conjunto separado de cadastros, formulários, validações e cálculos**.

Esta peça mapeia, lado a lado:
- **Coluna A — Norma**: o que o ordenamento brasileiro exige para cada regime
- **Coluna B — Implementação**: como o sistema materializa essa exigência (entidade, campo, fluxo, endpoint)

Analogia útil: pense em três "trilhos" paralelos que partem da mesma estação (cadastro do colaborador) e seguem em direções com regras de circulação próprias. A locomotiva (folha mensal) só pode andar no trilho compatível, sob pena de descarrilar (passivo trabalhista, fiscal ou tributário).

---

## 1. Visão comparativa — qual regime usar?

| Dimensão | RPA (autônomo PF) | PJ (pessoa jurídica) | CLT (empregado) |
|---|---|---|---|
| **Vínculo jurídico** | Prestação de serviço autônomo, sem subordinação habitual | Contrato civil entre PJ tomadora e PJ prestadora | Relação de emprego (CLT art. 3º) |
| **Frequência típica** | Plantões esporádicos, substituições | Serviços médicos e técnicos especializados | Equipe permanente (enfermagem, técnicos, administrativo) |
| **Documento operacional** | RPA (Recibo de Pagamento Autônomo) | Nota fiscal de serviços (NFS-e) | Holerite / contracheque |
| **Encargos sobre quem paga (tomador OSC)** | INSS patronal 20% (zero se CEBAS) + SAT/RAT (zero se CEBAS) | Em regra, **sem encargo previdenciário** sobre a NF | INSS patronal 20% + SAT/RAT + FGTS 8% (INSS imune se CEBAS, FGTS sempre devido) |
| **Retenções na fonte** | INSS empregado 11% (teto), IRPF tabela progressiva, ISS conforme município | IRRF 1,5%/4,8% e PIS/COFINS/CSLL retidos quando aplicável | IRRF empregado, INSS empregado |
| **Obrigações acessórias** | eSocial S-2299/S-2200/S-2299 (eventos pertinentes), DCTFWeb, DIRBI | EFD-Reinf (retenções), DCTFWeb | eSocial completo, FGTS Digital, DCTFWeb |
| **Risco trabalhista** | Médio (descaracterização se houver subordinação habitual) | **Alto em saúde** — pejotização médica é alvo do MPT | Baixo (vínculo formal) |
| **Módulo OSCpro** | [`Autonomous`](../../../4m/osc-web/src/hooks/Autonomous) + [`Payroll`](../../../4m/osc-web/src/hooks/Payroll) usa a entidade Prestador de Serviços (PF) com tabela de Folha de Pagamento; o módulo `Autonomous` no menu trata especificamente PJ | **Cadastro PJ** (`/pessoa-juridica`); folha unificada via `Payroll` | [`Clt`](../../../4m/osc-web/src/hooks/Clt) + [`PayrollClt`](../../../4m/osc-web/src/hooks/PayrollClt) |

> **Atenção à terminologia do OSCpro**: o menu "Prestadores de serviços" agrupa pessoas físicas autônomas (RPA), o menu "Prestadores PJ" agrupa pessoas jurídicas, e o menu "CLT" agrupa empregados. As **três folhas** possíveis no sistema são: (a) Folha de Prestadores (RPA), (b) Folha CLT, e (c) eventualmente lançamentos de PJ (cuja contratação geralmente se dá por contrato e NF, fora do "fechamento de folha" mensal clássico).

---

## 2. Regime RPA — Norma × Implementação

### 2.1 Requisitos legais

| Norma | Conteúdo da exigência |
|---|---|
| **CLT art. 3º** | Define o que **NÃO** é vínculo de emprego. RPA pressupõe ausência de subordinação habitual, pessoalidade e onerosidade característica de relação celetista |
| **Lei nº 8.212/1991 art. 22, III** | Cota patronal de **20%** sobre remuneração de contribuintes individuais (autônomos) |
| **Lei nº 8.212/1991 art. 21** | INSS do segurado contribuinte individual: alíquota **11%** sobre o valor recebido, limitado ao teto do RGPS |
| **CF art. 195, §7º + LC 187/2021** | OSC com **CEBAS** é **imune** da cota patronal de 20%, SAT/RAT e contribuições para terceiros (Sistema S) |
| **RIR/2018 (Decreto 9.580/2018)** | IRPF retido na fonte conforme tabela progressiva |
| **LC 116/2003** | ISS retido pelo tomador conforme legislação municipal — em regra, autônomos pessoa física **não geram** retenção de ISS pelo tomador, mas há municípios que exigem |
| **Manual eSocial — leiautes S-2200, S-2299, S-1200** | Eventos relativos a contribuinte individual: cadastramento, desligamento, remuneração |

### 2.2 Implementação no OSCpro

| Campo / Fluxo no OSCpro | Onde mora | Conteúdo |
|---|---|---|
| Cadastro PF do prestador | [`ServicesProvidersFormStep1/2/3`](../../../4m/osc-web/src/hooks/ServiceProviders/types.d.ts) | Dados pessoais, documentos (CPF, RG, CTPS, CNH, **órgão de classe**: COREN/CRM/CRO), banco, lotação, função, data inicial do contrato |
| Folha mensal RPA | [`endpoints.payroll`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/folha-pagamento` | Período por mês (`mes_folha`), com flags `incide_inss`, `tipo_inss`, `incide_iss`, `aliquota_iss`, `porcentagem_gerencial`, `unir_calculo`, `unir_rpa` |
| Cálculo individual do prestador | [`PayrollServiceProviderRequestDetails`](../../../4m/osc-web/src/hooks/Payroll/types.d.ts:68-98) | `valor_bruto`, `valor_inss`, `valor_iss`, `valor_irpf`, `valor_liquido`, `valor_gestao` (taxa de gestão sobre o pagamento) |
| Geração do RPA em lote | [`endpoints.payroll.exportAllRPAs`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/folha-pagamento/todos-rpa` | Saída: arquivo PDF/ZIP com todos os RPAs do período |
| Comprovante de pagamento | [`endpoints.payroll.proofImport`](../../../4m/osc-web/src/contexts/Api/settings.ts) | Upload S3 do comprovante por prestador |
| Remessa bancária FENABRAN | [`endpoints.payroll.exportFenabran`](../../../4m/osc-web/src/contexts/Api/settings.ts) | Exportação multi-banco com `id_banco`, agência, conta, convênio |

### 2.3 Matriz de Rastreabilidade (RPA)

| Item | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| Identificação do prestador | RIR/2018 (CPF obrigatório) | Campo `cpf` validado por [`cpf-cnpj-validator`](../../../4m/osc-web/package.json) | ✓ |
| Cadastro de órgão de classe (CRM/COREN) | Resoluções CFM nº 2.217/2018; COFEN nº 564/2017 | Campos `org_classe_numero`, `org_classe_emissor`, `org_classe_data_expedicao`, `org_classe_validade` | ✓ campo existe; ⚠️ **validação de regularidade ativa não implementada** (gap) |
| INSS patronal 20% (ou imune CEBAS) | Lei 8.212/91 art. 22 + LC 187/2021 art. 9º | Flag `incide_inss` boolean por folha + `tipo_inss` numérico | ✓ parametrizável |
| INSS empregado 11% sobre teto RGPS | Lei 8.212/91 art. 21 + Portaria MTPS anual | Cálculo automático refletido em `valor_inss` | ✓ |
| IRPF retido | RIR/2018 + Tabela Mensal RFB | Cálculo automático em `valor_irpf`; flag `IRPF` por lançamento permite afastar | ✓ |
| ISS retido (municipal) | LC 116/2003 + lei municipal | Flags `incide_iss` (folha) e `ISS` (lançamento) + `aliquota_iss` parametrizável | ✓ |
| Geração de RPA | Prática consolidada para autônomos | Endpoint dedicado, RPA em lote ou individual | ✓ |
| Conta bancária do beneficiário | Resolução CMN; LGPD para dados financeiros | Campos `banco`, `agencia`, `conta`, `chave_pix` no cadastro do prestador | ✓ |
| Remessa para pagamento | FEBRABAN — Padrão CNAB 240/400 (FENABRAN ≈ FEBRABAN) | Exportação por banco (`id_banco`) com convênio; flag de portabilidade | ✓ multi-banco |
| eSocial S-2299/S-1200 | Manual eSocial vigente | Módulo eSocial existe, status enumerado em [`enumEsocialStatus.ts`](../../../4m/osc-web/src/utils/enumEsocialStatus.ts) | ⚠️ parcial — eventos automáticos não verificáveis pelo frontend |

### 2.4 Riscos jurídicos da pejotização disfarçada de RPA

> O RPA recorrente (mesmo prestador, mesmas horas, mesmo local, ao longo de meses) com indícios de **subordinação habitual** é alvo direto do **Ministério Público do Trabalho (MPT)** — pode ser **descaracterizado para CLT** com efeitos retroativos. Documentação contemporânea + termos de adesão claros + segregação operacional são linhas de defesa essenciais (cruzar com [`01-legislacao/trabalhista/clt-aplicada-osc-saude.md`](../../01-legislacao/trabalhista/clt-aplicada-osc-saude.md)).

---

## 3. Regime PJ — Norma × Implementação

### 3.1 Requisitos legais

| Norma | Conteúdo |
|---|---|
| **Código Civil arts. 421 e ss.** | Liberdade contratual entre tomador e prestador PJ |
| **Lei nº 12.546/2011 e RIR/2018 art. 714/716** | IRRF 1,5% (serviços profissionais) ou 4,8% (serviços hospitalares conforme NCM, em casos pontuais) — conferir CNAE e atividade |
| **IN RFB nº 1.234/2012 e atualizações** | Retenções de IR/CSLL/PIS/COFINS por entes públicos e equiparados |
| **STF — Tema 725 (RE 958.252)** | Terceirização de **atividade-fim é lícita** — abre espaço legal à contratação PJ na saúde |
| **Lei nº 12.842/2013 (Lei do Ato Médico)** | Atos privativos do médico — a PJ contratada deve oferecer profissional habilitado |
| **STF — Tema 1118 (RE 688.267)** | Vinculação trabalhista de PJ formada por profissionais autônomos — analisado caso a caso |

### 3.2 Implementação no OSCpro

| Campo / Fluxo | Onde mora | Conteúdo |
|---|---|---|
| Cadastro PJ | [`AutonomousFormValues`](../../../4m/osc-web/src/hooks/Autonomous/types.d.ts) | CNPJ, data abertura, banco, agência, conta, chave PIX, lotação, função |
| Endpoint base | [`endpoints.autonomous`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/pessoa-juridica` | CRUD dedicado para entidade PJ |
| Validação CNPJ | [`cpf-cnpj-validator`](../../../4m/osc-web/package.json) | Validação dos 14 dígitos |
| Inativação | `disable: '/prestadores-servico/inativar'` | Mesmo endpoint usado para PF |

### 3.3 Matriz de Rastreabilidade (PJ)

| Item | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| Cadastro CNPJ válido | RIR/2018; consulta cadastral RFB | Campo `cnpj` com máscara e validação client-side | ✓ |
| Vínculo a contrato e função | LC 116/2003 (definição do serviço para ISS) | `id_contrato`, `id_funcao`, `id_lotacao` no payload | ✓ |
| Pagamento e retenções | IN RFB 1.234/2012 + LC 116/2003 | **NÃO há cálculo automatizado de retenções para PJ** dentro do módulo de folha — pagamento de PJ ocorre **fora do fechamento de folha** | ⚠️ **gap** — retenções de PJ não geridas no módulo Payroll |
| Confirmação de habilitação profissional (CRM/COREN do sócio responsável técnico) | Resoluções CFM/COFEN | **Não vi campos no formulário de PJ que validem RT (responsável técnico)** | ⚠️ gap |
| EFD-Reinf das retenções | IN RFB 2.043/2021 | Não há tela específica de EFD-Reinf | ⚠️ gap |

### 3.4 Pontos críticos

> A pejotização médica é o item de maior risco trabalhista da operação. A defensibilidade da contratação PJ depende de **três pilares**: (i) ausência de subordinação habitual; (ii) prestação por estrutura empresarial real (não apenas o profissional); (iii) documentação cuidada (contrato, NF, ata, parecer jurídico). O OSCpro **registra** o vínculo PJ; **não decide** se é defensável (escopo da consultoria jurídica do cliente, conforme [`06-negocio/proposta-valor.md`](../../06-negocio/proposta-valor.md) seção 4.4).

---

## 4. Regime CLT — Norma × Implementação

### 4.1 Requisitos legais

| Norma | Conteúdo |
|---|---|
| **CLT art. 3º** | Empregado: pessoa física que presta serviço de natureza não eventual a empregador, sob dependência e mediante salário |
| **CLT art. 13** | CTPS obrigatória; registro do empregado |
| **CLT arts. 442 e ss.** | Contrato de trabalho — tipos (indeterminado, determinado, intermitente — Lei 13.467/2017) |
| **CLT arts. 58 e ss.** | Jornada de trabalho — regra geral 8h/dia 44h/semana; escala 12x36 (art. 59-A, Lei 13.467/2017) |
| **Lei nº 8.036/1990** | FGTS — depósito de **8%** sobre remuneração |
| **Lei nº 8.212/1991 art. 22, I** | Cota patronal **20%** sobre folha (imune se CEBAS) |
| **Lei nº 8.212/1991 art. 22, II** | SAT/RAT 1%-3% (imune se CEBAS) |
| **Lei nº 7.787/1989 e Decreto 6.957/2009** | Sistema S — contribuições para terceiros (~5,8%) |
| **CLT art. 477 e Lei nº 13.467/2017** | Rescisão; modalidade comum acordo (art. 484-A) |
| **Lei nº 14.434/2022** | Piso salarial nacional da Enfermagem (sob condicionantes do STF — ADI 7.222) |

### 4.2 Implementação no OSCpro

| Campo / Fluxo | Onde mora | Conteúdo |
|---|---|---|
| Cadastro do empregado | [`useClt`](../../../4m/osc-web/src/hooks/Clt/index.ts) reaproveita [`ServicesProvidersFormValues`](../../../4m/osc-web/src/hooks/ServiceProviders/types.d.ts) | Mesmos formulários da PF (dados pessoais, documentos, banco, lotação, função) + data inicial do contrato |
| Endpoint | [`endpoints.clt`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/funcionarios-clt` | CRUD dedicado |
| Histórico de remuneração | [`endpoints.clt.remuneration`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/funcionarios-clt/remuneracao` | `data_inicial`, `data_final`, `remuneracao` — registra ajustes salariais |
| Folha CLT mensal | [`endpoints.payrollClt`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/folha-pagamento-clt` | Período com `aliquota_fgts`, `aliquota_fpas`, `porcentagem_gerencial`, `tipo_inss` |
| eSocial CLT | [`endpoints.payrollClt.esocial`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/folha-pagamento-clt/esocial` | Geração e sincronização de eventos |
| FGTS | (sem endpoint dedicado no frontend) | Apuração ocorre via eSocial → FGTS Digital (cruzar com [`02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md`](../../02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md)) |

### 4.3 Matriz de Rastreabilidade (CLT)

| Item | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| CTPS (CTPS Digital) | CLT art. 13 + Portaria SEPRT 1.065/2019 | Campos `ctps_numero`, `ctps_serie`, `ctps_uf` | ✓ |
| Data inicial e final do contrato | CLT arts. 443, 477 | `data_inicial_contrato`, `data_final_contrato` | ✓ |
| Salário-base e ajustes | CLT art. 461; CCT/ACT da categoria | Histórico em `/funcionarios-clt/remuneracao` (`data_inicial`, `data_final`, `remuneracao`) | ✓ |
| FGTS 8% sobre remuneração | Lei 8.036/1990 | Folha CLT tem `aliquota_fgts` parametrizável | ✓ — atenção: alíquota **não deveria ser parametrizável** (8% legal). Funcional para representar afastamentos com FGTS reduzido. ⚠️ **conferir uso em produção** |
| Cota patronal 20% / SAT-RAT / Sistema S | Lei 8.212/91 + LC 187/2021 | Flag `incide_inss` + `tipo_inss` (FPAS) + cálculo automático na folha. Imunidade CEBAS via `tipo_inss` específico | ✓ |
| Adicional de insalubridade/periculosidade | CLT arts. 192/193 | Tratado via gratificações (ver [`tipos-gratificacao-desconto.md`](../folha-encargos/tipos-gratificacao-desconto.md)) | ✓ via gratificação |
| Provisão de férias e 13º | CLT arts. 129+ e 13º (Lei 4.090/1962) | **Não vi tela de provisão no frontend** — pode estar no fluxo eSocial/folha | ⚠️ verificar |
| eSocial S-2200 (admissão), S-2299 (desligamento), S-1200 (folha) | Manual eSocial vigente | Endpoint `/folha-pagamento-clt/esocial` | ✓ |
| FGTS Digital | Lei 8.036/90 + Portaria MTE/SIT | **Sem módulo dedicado no frontend** — apuração ocorre por integração eSocial → FGTS Digital | ⚠️ gap de UI |
| Demissão e rescisão | CLT arts. 477 e ss.; Lei 13.467/2017 (484-A) | **Não vi fluxo dedicado de rescisão** com cálculo de verbas | ⚠️ gap |

---

## 5. Comparativo final — Encargos sobre folha

| Encargo | RPA (autônomo PF) | PJ (NF) | CLT |
|---|---|---|---|
| **Cota patronal INSS 20%** | Sim (zero se CEBAS) | Não | Sim (zero se CEBAS) |
| **SAT/RAT 1-3%** | Sim (zero se CEBAS) | Não | Sim (zero se CEBAS) |
| **Sistema S ~5,8%** | Sim (zero se CEBAS) | Não | Sim (zero se CEBAS) |
| **FGTS 8%** | Não | Não | Sim (sempre — sem imunidade) |
| **INSS empregado/segurado** | 11% sobre teto | Não (PJ) | Tabela progressiva |
| **IRRF** | Tabela progressiva | 1,5% / 4,8% conforme atividade | Tabela progressiva |
| **ISS retido** | Conforme município | Conforme município (LC 116/2003) | Não |
| **Provisão férias e 13º** | Não | Não | Sim (regime de competência — NBC TG 25) |

> Em uma **OSC com CEBAS**, a cota patronal de 20%, SAT/RAT e Sistema S **caem para zero** — o efeito é grande para CLT (que mantém FGTS) e para RPA (sem FGTS). A configuração de cada folha no OSCpro reflete isso pelo conjunto `incide_inss` + `tipo_inss`.

---

## 6. Gaps observados (para roadmap de produto OSCpro)

| Gap | Norma de referência | Impacto |
|---|---|---|
| Validação ativa de regularidade no conselho de classe | Resoluções CFM 2.217/2018, COFEN 564/2017 | Pagamento a profissional inativo é vulnerabilidade fiscalizatória |
| Cálculo automático de retenções federais para pagamento PJ | IN RFB 1.234/2012 | OSC contratante de PJ pode reter IR/PIS/COFINS/CSLL — hoje fora do módulo de folha |
| Tela dedicada para FGTS Digital | Lei 8.036/90 + Portaria MTE/SIT | Operação depende de integração eSocial sem visibilidade direta no frontend |
| Tela dedicada para EFD-Reinf | IN RFB 2.043/2021 | Idem — tema em [`02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md`](../../02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md) |
| Fluxo de rescisão CLT com cálculo de verbas | CLT arts. 477 + Lei 13.467/2017 | Atualmente desligamentos são lançamentos pontuais, sem assistente de cálculo |

---

## Cruzamentos com a base

- [`01-legislacao/trabalhista/clt-aplicada-osc-saude.md`](../../01-legislacao/trabalhista/clt-aplicada-osc-saude.md) — base CLT
- [`01-legislacao/trabalhista/lei-12842-2013-ato-medico.md`](../../01-legislacao/trabalhista/lei-12842-2013-ato-medico.md) — privatividades por categoria
- [`01-legislacao/trabalhista/lei-7498-1986-enfermagem.md`](../../01-legislacao/trabalhista/lei-7498-1986-enfermagem.md) — exercício da enfermagem
- [`01-legislacao/tributario/lc-187-2021-cebas.md`](../../01-legislacao/tributario/lc-187-2021-cebas.md) — efeito imunidade
- [`02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md`](../../02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md) — provisões trabalhistas
- [`03-pessoas-rh/folha-encargos/calculo-rpa-taxa-gestao.md`](../folha-encargos/calculo-rpa-taxa-gestao.md) — cálculo de RPA detalhado
- [`03-pessoas-rh/folha-encargos/calculo-folha-clt.md`](../folha-encargos/calculo-folha-clt.md) — cálculo CLT detalhado

## Fontes consultadas

- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm
- Lei 8.212/1991: https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm
- Lei 8.036/1990 (FGTS): https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm
- LC 116/2003 (ISS): https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm
- IN RFB 1.234/2012 e atualizações
- Manual do eSocial — http://sped.rfb.gov.br/projeto/show/1
- STF Tema 725: https://portal.stf.jus.br/jurisprudenciaRepercussao
- Última verificação web: 2026-05-06
