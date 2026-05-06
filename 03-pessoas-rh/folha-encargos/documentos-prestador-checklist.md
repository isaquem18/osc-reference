---
titulo: "Documentos obrigatórios do prestador — checklist documental"
tipo: traceability-matrix
publico: "DP/RH, BPO, contador, gestores de contratos"
base_legal:
  - "CLT — Decreto-Lei 5.452/1943 (CTPS, registro)"
  - "Lei nº 7.116/1983 — RG (Cédula de Identidade)"
  - "Lei nº 9.503/1997 (CTB) — CNH"
  - "Lei nº 7.498/1986 — Enfermagem (registro COREN)"
  - "Decreto-Lei nº 7.661/1958 + Resoluções CFM — registro CRM"
  - "LGPD — Lei nº 13.709/2018 (tratamento de dados pessoais)"
  - "Manual eSocial — eventos de cadastramento (S-2200, S-2300)"
  - "Resolução CFC nº 1.721/2024 — PLD-FT (identificação)"
sistema_oscpro: "Cadastros multi-step ServiceProviders, Autonomous, Clt + módulo Documents"
ultima_revisao: "2026-05-06"
tags: [documentos, checklist, lgpd, traceability-matrix, conselhos-profissionais]
---

# Documentos obrigatórios do prestador

## Síntese executiva

A operação de uma OSC-saúde envolve manuseio de **dados pessoais e sensíveis** (LGPD) de um conjunto grande de pessoas (prestadores PF, PJ, empregados CLT). Cada regime exige conjunto distinto de documentos para:

- **Identificação civil e tributária** (CPF, RG, CNH)
- **Habilitação profissional** (CRM, COREN, CRO, CRP, etc.)
- **Vínculo empregatício/contratual** (CTPS, contratos, termos)
- **Pagamento e prestação de contas** (dados bancários)
- **Compliance e PLD-FT** (identificação completa do beneficiário do pagamento)

Esta peça consolida o **checklist por regime**, citando a base legal de cada documento e o **campo correspondente no OSCpro**.

## Checklist por regime

### A. Prestador de Serviços PF (RPA)

#### A.1 Documentos pessoais

| Documento | Norma | Campo OSCpro |
|---|---|---|
| CPF | RIR/2018 + Lei 4.862/1965 | `cpf` (validado) |
| RG / Cédula de Identidade | Lei 7.116/1983 | `identidade_numero`, `identidade_org_emissor`, `identidade_data_expedicao` |
| Data de nascimento | (cadastral, validação maioridade) | `data_nascimento` |
| Endereço completo | (cadastral) | `tipo_logradouro`, `endereco`, `numero`, `complemento`, `bairro`, `cidade`, `estado`, `pais`, `cep` |
| Estado civil | (cadastral) | `estado_civil` |
| Filiação | (cadastral, eSocial) | `nome_pai`, `nome_mae` |
| Naturalidade | (cadastral, eSocial) | `cidade_nascimento`, `estado_nascimento`, `pais_nascimento` |
| Sexo, cor/raça | IBGE/eSocial (declaração para campo obrigatório) | `sexo`, `cor_raca` |
| Grau de instrução | eSocial S-2200 | `grau_instrucao` |
| Telefone | (contato) | `telefone` |
| Dependentes para IRPF | RIR/2018 | `num_dependentes` |
| PIS/PASEP/NIS | Lei 8.213/91 + eSocial | `PIS` |

#### A.2 Documentos profissionais

| Documento | Quando exigir | Campo OSCpro |
|---|---|---|
| **CTPS** (carteira de trabalho) | Apenas se a relação for celetista; em RPA, **não obrigatório**, mas pode ser cadastrada | `ctps_numero`, `ctps_serie`, `ctps_uf` |
| **CNH** (Carteira Nacional de Habilitação) | Relevante para motoristas e profissionais de transporte sanitário | `cnh_numero`, `cnh_data_expedicao`, `cnh_validade`, `cnh_uf`, `categoria` |
| **Registro em conselho de classe** | **Obrigatório** para profissões regulamentadas (médico, enfermeiro, dentista, fisioterapeuta, psicólogo, etc.) | `org_classe_numero`, `org_classe_emissor`, `org_classe_data_expedicao`, `org_classe_validade` |

#### A.3 Documentos bancários

| Documento | Norma | Campo OSCpro |
|---|---|---|
| Banco, agência, conta | Resolução CMN | `banco`, `agencia`, `conta` |
| Chave PIX | Resolução BC nº 1/2020 | `chave_pix` |
| E-mail (recibo eletrônico) | (operacional) | `email` |
| Data inicial do contrato | (operacional + eSocial) | `data_inicial_contrato` |

### B. Prestador PJ

| Documento | Norma | Campo OSCpro |
|---|---|---|
| CNPJ | RIR/2018 + IN RFB | `cnpj` (validado) |
| Razão social | (cadastral) | `nome` (no formulário PJ) |
| Data de abertura | (cadastral) | `data_abertura` |
| Endereço completo da PJ | (cadastral) | endereço completo |
| Banco/agência/conta da PJ | Resolução CMN | `banco`, `agencia`, `conta`, `chave_pix` |
| Telefone | (contato) | `telefone` |
| Vinculação a função/lotação | (operacional) | `id_funcao`, `id_lotacao` |

#### Documentos esperados externos ao cadastro (recomendados, mas **sem campo dedicado**)

| Documento | Quando | Onde guardar |
|---|---|---|
| Contrato social atualizado | Sempre | Upload via Documentos (módulo `documentos` do prestador) |
| Comprovante de inscrição na RFB (cartão CNPJ) | Sempre | Idem |
| Cartão de inscrição municipal | Quando há ISS | Idem |
| Certidões negativas (RFB, FGTS, trabalhista) | Para pagamentos | Idem |
| Comprovante de habilitação técnica do RT (responsável técnico) | Saúde — sempre | Idem |
| Nota fiscal de serviço (por pagamento) | Sempre | Idem |

### C. Empregado CLT

#### C.1 Documentos pessoais (idêntico ao prestador PF)

Mesma lista de A.1.

#### C.2 Documentos celetistas obrigatórios

| Documento | Norma | Campo OSCpro |
|---|---|---|
| **CTPS** | CLT art. 13 | `ctps_numero`, `ctps_serie`, `ctps_uf` |
| Data inicial do contrato | CLT art. 442 | `data_inicial_contrato` |
| Carteira de Reservista | Lei 4.375/1964 (sexo masculino, em idade) | (não vi campo dedicado — acrescentar como documento) |
| Título de Eleitor | (admissão recomendada) | (idem) |

#### C.3 Documentos profissionais

| Documento | Quando | Campo OSCpro |
|---|---|---|
| Registro em conselho | Profissões regulamentadas | `org_classe_numero` etc. |
| Certificado escolar/diploma | eSocial S-2200 (grau de instrução) | `grau_instrucao` (não vi campo de comprovação documental) |
| Atestado de Saúde Ocupacional (ASO) | NR-7 (PCMSO) | (não vi campo — guardar via Documentos) |

## Documentos pós-admissão / contínuos

| Documento | Periodicidade | Norma | OSCpro |
|---|---|---|---|
| Comprovante de pagamento mensal | Mensal | (controle interno + LGPD) | Upload S3 via `proofImport` |
| Recibo do RPA (autônomo) | Por pagamento | RIR/2018 | Geração em PDF via `payrollRPA` / `exportPayrrolRPAList` |
| Holerite (CLT) | Mensal | CLT art. 464 | Geração via folha CLT |
| Termo de adesão de voluntário | Por entrada | Lei 9.608/1998 art. 2º | (não há módulo de voluntariado — gap) |
| Termo de uso de imagem | Pontual | Lei 9.610/98 + LGPD | (sem campo) |

## Conformidade LGPD

A coleta dessas informações é massiva — a OSC trata **dados pessoais** (CPF, banco) e **dados pessoais sensíveis** (saúde, órgão de classe pode revelar profissão regulamentada). Implicações:

| Exigência LGPD | Aplicação |
|---|---|
| **Base legal** (art. 7º/11) | Cumprimento de obrigação legal/regulatória (eSocial, CLT) + execução de contrato |
| **Princípio da finalidade** (art. 6º, I) | Documentos coletados só para a finalidade declarada |
| **Princípio da minimização** (art. 6º, III) | Não coletar mais do que necessário |
| **Conservação** (art. 16) | Manter pelo tempo legal (FGTS 30 anos com nova regra; trabalhista 5 anos após rescisão; tributário 5 anos) |
| **Compartilhamento com operador** | Contrato com cláusulas LGPD (BPO atua como operador) |
| **Direitos do titular** (art. 18) | Acesso, correção, portabilidade — atender em prazos da Lei |

> Cruzar com [`01-legislacao/protecao-dados/lei-13709-2018-lgpd.md`](../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md).

## Gaps observados no OSCpro

| Item | Gap | Recomendação |
|---|---|---|
| Validação de regularidade no conselho de classe (CRM/COREN) ativa | Campo existe mas não há **validação automática** contra a base do conselho | Implementar consulta periódica antes do pagamento |
| ASO (atestado de saúde ocupacional) | Não há campo dedicado | Incluir campo + alerta de validade (anual em geral) |
| Documentos PJ (contrato social, CNPJ atualizado) | Não há campos específicos | Usar módulo Documentos do prestador |
| Termo de adesão de voluntário | Sem módulo | Cruzamento com [`../voluntariado/operacao-voluntariado.md`](../voluntariado/operacao-voluntariado.md) |
| Termo de uso de imagem | Sem campo | Crítico em comunicação institucional |

## Cuidados didáticos

1. **Coletar é responsabilidade — descartar é dever**: documento que não é mais necessário deve ser **eliminado** (LGPD art. 16).
2. **Validar no momento da admissão**: CRM/COREN inativo é vulnerabilidade fiscalizatória.
3. **Validade dos documentos**: CNH vence, registro em conselho pode ser suspenso, comprovantes de endereço envelhecem. **Lembrete automático** ajuda.
4. **PJ exige due diligence reforçada**: contrato social, sócios, RT — atenção especial em saúde para evitar pejotização disfarçada.

## Cruzamentos

- [`regimes-contratacao-osc-saude.md`](../clt-aplicada/regimes-contratacao-osc-saude.md) — regimes
- [`01-legislacao/protecao-dados/lei-13709-2018-lgpd.md`](../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md) — LGPD
- [`01-legislacao/trabalhista/lei-7498-1986-enfermagem.md`](../../01-legislacao/trabalhista/lei-7498-1986-enfermagem.md) — COREN
- [`01-legislacao/trabalhista/lei-12842-2013-ato-medico.md`](../../01-legislacao/trabalhista/lei-12842-2013-ato-medico.md) — CRM
- [`01-legislacao/compliance-coaf/lei-9613-1998-coaf.md`](../../01-legislacao/compliance-coaf/lei-9613-1998-coaf.md) — PLD-FT (identificação)
- [`../politicas-internas/assinatura-digital-pin.md`](../politicas-internas/assinatura-digital-pin.md) — PIN e certificado

## Riscos e armadilhas

- **Pagar a profissional com registro inativo** — vulnerabilidade ética e regulatória
- **Documento vencido sem alerta** — risco operacional
- **Ausência de termo de uso de imagem** — exposição em campanhas → ação por direito de personalidade
- **Excesso de documentos pessoais** sem necessidade — viola minimização (LGPD)
- **Compartilhamento com BPO sem cláusula** — risco em incidente

## Fontes consultadas

- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm
- Lei 7.116/1983 (RG): https://www.planalto.gov.br/ccivil_03/leis/l7116.htm
- Lei 7.498/1986 (Enfermagem): https://www.planalto.gov.br/ccivil_03/leis/l7498.htm
- Lei 12.842/2013 (Ato Médico): https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12842.htm
- Lei 13.709/2018 (LGPD): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709compilado.htm
- Manual eSocial — leiautes S-2200, S-2300, S-2299
- Última verificação web: 2026-05-06
