---
titulo: "Modelos de contrato com prestadores — política e implementação"
tipo: traceability-matrix
publico: "Diretoria, jurídico (parceiro), DP/RH, BPO"
base_legal:
  - "Código Civil arts. 421 e ss. — liberdade contratual"
  - "CLT — relação celetista"
  - "Lei nº 12.842/2013 — Ato Médico (cláusulas mínimas em contratos com médicos)"
  - "Lei nº 7.498/1986 — Enfermagem"
  - "Lei nº 13.019/2014 — MROSC (despesas custeáveis e cláusulas obrigatórias)"
  - "STF Tema 725 — terceirização lícita inclusive em atividade-fim"
  - "STF Tema 1118 — pejotização e vínculo trabalhista"
sistema_oscpro: "Módulo ContractModels com editor Quill e geração por prestador ou função"
ultima_revisao: "2026-05-06"
tags: [modelos-contrato, contratos, prestadores, pejotizacao, traceability-matrix]
---

# Modelos de contrato com prestadores

## Síntese executiva

Toda contratação (RPA, PJ ou CLT) exige contrato. Em uma OSC com **dezenas a centenas de prestadores**, manter contratos manuais é inviável e insegular: erros de cláusula, datas inconsistentes, dificuldade de atualização em massa. O OSCpro implementa **modelos versionáveis** com geração automática por prestador ou em lote por função.

Esta peça mapeia:
- O que **deve** constar em um contrato com prestador (cláusulas mínimas legais)
- Como o OSCpro implementa modelos e geração
- Pontos de atenção para defensibilidade trabalhista (pejotização)

## Cláusulas mínimas — Norma × Modelo

### Cláusulas comuns (qualquer regime)

| Cláusula | Norma | Conteúdo essencial |
|---|---|---|
| Qualificação das partes | CC art. 104 | Razão social/nome, CNPJ/CPF, endereço, representante |
| Objeto | CC art. 421 | Descrição clara do serviço prestado, escopo |
| Prazo e vigência | CC + CLT art. 443 (CLT) | Início, fim ou indeterminado, condições de prorrogação |
| Local de prestação | (operacional) | Endereço da unidade, programa, cidade |
| Remuneração | CLT/CC | Valor, forma e periodicidade de pagamento |
| Reajuste | CCT (CLT) ou contratual (RPA/PJ) | Índice (IPCA, IGPM) e periodicidade |
| Obrigações do prestador | CC + ética profissional | Cumprimento de horários, atualização de dados, conduta |
| Obrigações da OSC tomadora | CC | Pagamento em dia, fornecimento de condições |
| Confidencialidade e LGPD | LGPD art. 50 | Tratamento de dados pessoais e sigilo profissional |
| Resilição/Rescisão | CC + CLT (se for o caso) | Hipóteses, prazos de aviso, multas |
| Foro | CPC art. 63 | Comarca para dirimir controvérsias |

### Cláusulas específicas por regime

#### RPA (autônomo PF)

| Cláusula | Por quê |
|---|---|
| **Ausência de subordinação habitual, pessoalidade e exclusividade** | Defesa contra descaracterização para CLT |
| Forma de chamamento (escala/plantão) | Demonstrar autonomia |
| Horários e local — flexibilidade | Idem |
| Responsabilidade civil profissional | Médico/enfermeiro responde pelo ato técnico |

#### PJ

| Cláusula | Por quê |
|---|---|
| **Identificação do RT (responsável técnico)** habilitado no conselho | Exigência legal para serviços de saúde |
| Prestação por equipe da PJ (não exclusivamente o sócio) | Defesa contra Tema 1118 STF |
| Estrutura empresarial real (sede, equipe, capital) | Idem |
| Faturamento por nota fiscal de serviço | Exigência fiscal |
| Retenções aplicáveis (IRRF/PIS/COFINS/CSLL) | IN RFB 1.234/2012 |

#### CLT

| Cláusula | Por quê |
|---|---|
| Função e CBO | CLT + eSocial |
| Jornada de trabalho (incluindo escala 12x36 se for o caso, com referência a CCT) | CLT art. 59-A (Reforma) |
| Salário-base e adicionais | CLT art. 457 |
| Período de experiência (até 90 dias) | CLT art. 445 |
| Confidencialidade e propriedade intelectual | LGPD + CC |
| Disciplina (regulamento interno) | Boas práticas |

### Cláusulas exigidas pelo MROSC (quando aplicável)

| Cláusula | Norma | Aplicação |
|---|---|---|
| Vínculo a parceria (contrato/termo) | Lei 13.019/14 art. 42 | Contrato deve identificar a parceria que o financia |
| Despesas custeáveis | Lei 13.019/14 art. 46 + Decreto 11.948/24 | Pagamento ao prestador deve estar no plano de trabalho |
| Vedação a dirigente | Lei 13.019/14 + CEBAS | Dirigente não pode receber por parceria sem previsão expressa |
| Identificação do programa/lotação | (operacional MROSC) | Vínculo a centro de custo |

## Implementação no OSCpro

### Estrutura de modelos

| Item | Onde no código |
|---|---|
| Endpoint base | [`endpoints.ContractModels`](../../../4m/osc-web/src/contexts/Api/settings.ts) |
| Hook | [`useContractModals`](../../../4m/osc-web/src/hooks/ContractModals/index.ts) |
| Operações | `list`, `details`, `create`, `edit`, `delete`, `preview` |
| Editor | **Quill** (rich-text WYSIWYG) — ver `EditTab` em [`pages/PrivateRoutesConfig/ContractModels`](../../../4m/osc-web/src/pages/PrivateRoutesConfig/ContractModels) |
| Geração individual | [`linkContractToProvider`](../../../4m/osc-web/src/hooks/ContractModals/index.ts:92-103) `/modelo-contrato/gera` |
| Geração em lote por função | [`linkContractToProviderMission`](../../../4m/osc-web/src/hooks/ContractModals/index.ts:117-128) |

### Fluxo operacional

```
1. Configurador OSC cria/edita modelo com placeholders ({nome}, {cpf}, {função}, {valor}, {data})
2. Salvar modelo (vinculado a id_contrato)
3. Para gerar contrato individual:
   - Selecionar prestador
   - Sistema preenche placeholders com dados do prestador
   - Gera PDF via /modelo-contrato/gera
   - Retorna url_arquivo (S3) para download/assinatura
4. Para geração em lote por função:
   - Selecionar função (ex.: "Médico Plantonista")
   - Sistema gera contratos para todos os prestadores vinculados àquela função no contrato
```

### Pontos do editor Quill

O Quill é editor rich-text padrão (negrito, itálico, listas, alinhamento, links). Para contratos, o **conjunto de placeholders** é fundamental — define onde os dados dinâmicos entram. (Códigos exatos dos placeholders dependem do backend.)

## Matriz de Rastreabilidade

| Aspecto | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| Padrão de cláusulas mínimas | CC + CLT/RPA específicos | Modelo com placeholders | ✓ depende da qualidade do modelo cadastrado |
| Geração em lote | (operacional) | Endpoint específico para `/modelo-contrato/funcao` | ✓ |
| Versionamento de modelos | (boas práticas) | **Não vi histórico de versões** — `edit` substitui o atual | ⚠️ gap |
| Assinatura do contrato gerado | MP 2.200-2/2001 + Lei 14.063/2020 | **Geração produz arquivo PDF** — assinatura ocorre fora do módulo (impressão + assinatura física, ou via outra plataforma) | ⚠️ gap (nem todo OSCpro tem fluxo de assinatura nativa para contratos com prestador, embora exista para prestação de contas) |
| Cláusulas obrigatórias específicas (Ato Médico, Enfermagem) | Lei 12.842/2013, Lei 7.498/1986 | Depende do modelo cadastrado | ✓ se modelo for bem feito |
| Anexação a parceria (MROSC) | Lei 13.019/14 art. 42 | Modelo vinculado a `id_contrato` da parceria | ✓ |

## Boas práticas de modelo (didático)

### Para RPA (autônomo PF)

```
- Caracterizar prestação eventual / por demanda
- Evitar cláusulas que sugiram exclusividade
- Não fixar horário rígido
- Não usar termos como "empregado", "salário", "férias"
- Incluir cláusula de responsabilidade civil profissional
- Anexar termo de adesão ao plantão por mês (controle complementar)
```

### Para PJ (saúde)

```
- Qualificar a PJ (não apenas o sócio)
- Identificar o Responsável Técnico (RT) e a habilitação dele
- Mencionar a possibilidade de substituição por outro profissional habilitado
- Vincular pagamento à apresentação de NF
- Detalhar retenções aplicáveis
- Cláusula de compliance (anticorrupção, LGPD)
- Foro
```

### Para CLT

```
- Função, CBO, jornada (com referência a CCT)
- Salário-base + adicionais previstos
- Período de experiência (max 90 dias — CLT art. 445)
- Confidencialidade
- Política interna referenciada
- Foro
```

## Gaps e oportunidades

| Gap | Impacto | Recomendação |
|---|---|---|
| Versionamento de modelos | Alterar modelo afeta apenas contratos futuros — não há rastreabilidade de qual versão foi usada em qual prestador | Implementar versionamento ou snapshot do modelo no momento da geração |
| Assinatura nativa do contrato gerado | OSC precisa imprimir + assinar fisicamente, ou usar plataforma externa | Estender fluxo de assinatura digital (que já existe para prestação de contas) ao contrato com prestador |
| Validação de cláusulas obrigatórias por regime | Não há trava | Implementar checklist de cláusulas mínimas no editor |
| Biblioteca de cláusulas reutilizáveis | Cada modelo é construído do zero | "Snippets" / blocos de cláusula reutilizáveis |

## Cruzamentos

- [`../clt-aplicada/regimes-contratacao-osc-saude.md`](../clt-aplicada/regimes-contratacao-osc-saude.md) — regimes
- [`../folha-encargos/documentos-prestador-checklist.md`](../folha-encargos/documentos-prestador-checklist.md) — documentos
- [`papeis-governanca-osc.md`](papeis-governanca-osc.md) — quem assina
- [`assinatura-digital-pin.md`](assinatura-digital-pin.md) — fluxo de assinatura
- [`01-legislacao/trabalhista/clt-aplicada-osc-saude.md`](../../01-legislacao/trabalhista/clt-aplicada-osc-saude.md)
- [`01-legislacao/trabalhista/lei-12842-2013-ato-medico.md`](../../01-legislacao/trabalhista/lei-12842-2013-ato-medico.md)
- [`01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md`](../../01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md)

## Riscos e armadilhas

- **Modelo desatualizado** — gera contrato com referência a norma revogada (Súmulas TST mudaram com a Reforma; Lei do Estágio mudou em 2008; etc.)
- **Cláusula de pejotização disfarçada** em PJ — convite para descaracterização
- **Geração em lote sem revisão individual** — cláusula que não cabe a um prestador específico
- **Modelo sem placeholder de data** — contrato fica sem vigência
- **Sem versionamento** — auditoria não consegue saber qual versão foi assinada

## Fontes consultadas

- Código Civil: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm
- Lei 12.842/2013: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12842.htm
- Lei 13.019/2014: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm
- STF — Tema 725 e Tema 1118
- Última verificação web: 2026-05-06
