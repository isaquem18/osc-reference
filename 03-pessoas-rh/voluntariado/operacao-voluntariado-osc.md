---
titulo: "Operação de voluntariado em OSC-saúde — política e procedimentos"
tipo: traceability-matrix
publico: "Diretoria, coordenação de voluntários, jurídico, contador"
base_legal:
  - "Lei nº 9.608/1998 — Lei do Serviço Voluntário (alterada pela Lei 13.297/2016)"
  - "ITG 2002 (R1) item 19 — mensuração e divulgação contábil do trabalho voluntário"
  - "Lei nº 13.709/2018 — LGPD (dados pessoais do voluntário)"
  - "CLT — para evitar descaracterização"
  - "TST — jurisprudência sobre descaracterização do voluntariado"
sistema_oscpro: "Não há módulo dedicado a voluntariado no OSCpro — tratamento via processo manual"
ultima_revisao: "2026-05-06"
tags: [voluntariado, lei-9608, itg-2002, descaracterizacao, gap-sistema, traceability-matrix]
---

# Operação de voluntariado em OSC-saúde

## Síntese executiva

A Lei nº 9.608/1998 (alterada pela Lei 13.297/2016) define o **serviço voluntário** como atividade não remunerada prestada por pessoa física a entidade pública ou privada sem fins lucrativos, com objetivos cívicos, culturais, educacionais, científicos, recreativos ou de **assistência à pessoa**. Quando atendidos os requisitos legais, o voluntariado **não gera vínculo empregatício, nem obrigação de natureza trabalhista, previdenciária ou afim**.

Em **OSC-saúde**, voluntariado é menos comum que em outras áreas (a operação assistencial é feita por profissionais contratados), mas pode existir em:
- Programas comunitários (campanhas de prevenção, ações educativas)
- Atividades de apoio (humanização, acolhimento, recreação em pediatria)
- Conselhos consultivos
- Ações pontuais (mutirões, eventos)

> **Importante**: o **OSCpro não tem módulo dedicado a voluntariado** — esta peça documenta o tratamento operacional **fora do sistema** + recomendações para futura integração.

## Norma × prática

### Lei 9.608/1998 — requisitos para caracterização

| Norma | Conteúdo | Operação |
|---|---|---|
| **Art. 1º** | Define serviço voluntário; áreas-fim; **não geração de vínculo** | Verificar enquadramento da atividade nas áreas listadas |
| **Art. 2º** | **Termo de adesão** entre entidade e voluntário, com objeto e condições | Termo formal escrito, assinado por ambas as partes (cruzar com [`../politicas-internas/assinatura-digital-pin.md`](../politicas-internas/assinatura-digital-pin.md)) |
| **Art. 3º** | Permite **ressarcimento de despesas** comprovadas | Ressarcimento contra recibo/comprovante; nunca em valor fixo "ajuda de custo" |

### Requisitos para caracterização adequada (cumulativos)

| Requisito | Por quê | Como comprovar |
|---|---|---|
| **Atividade não remunerada** | Lei 9.608 art. 1º | Termo + ausência de pagamento na folha |
| **Termo de adesão formalizado** | Lei 9.608 art. 2º | Documento assinado, datado, com objeto |
| **Ausência de subordinação habitual** | Defesa contra CLT art. 3º | Atividade flexível, sem horário rígido típico de emprego |
| **Atividade compatível com áreas listadas** | Lei 9.608 art. 1º | Descrição clara no termo |
| **Entidade beneficiária qualificada** | Lei 9.608 art. 1º | OSC sem fins lucrativos (sempre o caso) |

### Tratamento contábil — ITG 2002 (R1) item 19

| Exigência ITG 2002 | Conteúdo |
|---|---|
| **Mensurar** o trabalho voluntário | Valor justo dos serviços prestados (referência: salário de mercado para função equivalente × horas trabalhadas) |
| **Reconhecer** como receita e despesa correspondente | Efeito líquido **zero** no resultado |
| **Divulgar** em notas explicativas | Quantidade, áreas, valor justo, metodologia |

> Cruzar com [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../../02-contabilidade/normas-cfc/itg-2002-r1.md) e [`02-contabilidade/demonstracoes/notas-explicativas.md`](../../02-contabilidade/demonstracoes/notas-explicativas.md).

## Modelo operacional recomendado

### Etapa 1 — Cadastro do voluntário

> Como o OSCpro não tem módulo dedicado, o cadastro pode ser feito em **planilha controlada** ou em sistema auxiliar até que o OSCpro implemente esse módulo.

**Dados mínimos a coletar (com base legal LGPD)**:

| Dado | Por quê | Base legal LGPD |
|---|---|---|
| Nome completo | Identificação | Cumprimento de obrigação legal (Lei 9.608) |
| CPF | Identificação | Idem |
| RG | Identificação | Idem |
| Endereço, telefone, e-mail | Contato | Execução do termo |
| Área de interesse | Alocação | Execução |
| Disponibilidade | Alocação | Execução |
| Atestado médico (quando relevante) | Saúde do voluntário em atividades específicas | Tutela da saúde |

> **Princípio da minimização** (LGPD art. 6º, III): coletar apenas o necessário. Para voluntário pontual em campanha, dados como filiação e cor/raça **não são necessários** — diferente do empregado CLT.

### Etapa 2 — Termo de adesão (modelo essencial)

Cláusulas mínimas:

```
1. Qualificação das partes (OSC + voluntário)
2. Objeto: descrição da atividade voluntária
3. Áreas (referência expressa às alíneas do art. 1º Lei 9.608/98 alterada)
4. Período (datas de início e fim, ou indeterminado com possibilidade de denúncia)
5. Carga horária estimada e flexibilidade
6. Local de atuação
7. Caráter gratuito e ausência de vínculo (declaração expressa)
8. Possibilidade de ressarcimento de despesas comprovadas (se aplicável)
9. Regras internas a observar (código de conduta, LGPD, sigilo)
10. Foro (em caso de controvérsia)
11. Datas e assinaturas
```

### Etapa 3 — Controle de horas

Recomendado: registro de **entrada e saída** das atividades voluntárias, com:

- Data
- Atividade
- Horas
- Assinatura/confirmação do voluntário e do supervisor

> Em escala, esse controle alimenta:
> - **Mensuração contábil** (ITG 2002 item 19)
> - **Demonstração de impacto social** (relatórios)
> - **Defesa em eventual ação trabalhista** (controle de habitualidade)

### Etapa 4 — Ressarcimento de despesas

Quando aplicável:

| Boa prática | Por quê |
|---|---|
| Ressarcir contra **recibo/nota** | Caracteriza ressarcimento, não remuneração disfarçada |
| Não fixar "ajuda de custo" mensal | Risco alto de descaracterização (jurisprudência) |
| Limites coerentes (alimentação, transporte) | Razoabilidade |
| Tratamento contábil como despesa indenizatória | Conta específica em [`02-contabilidade/plano-de-contas/plano-de-contas-detalhado.md`](../../02-contabilidade/plano-de-contas/plano-de-contas-detalhado.md) (criar conta "Reembolso de Voluntários") |

### Etapa 5 — Mensuração contábil mensal

```
Para cada mês:
  total_horas_voluntarias = soma das horas de todos os voluntários
  valor_justo = total_horas × valor_hora_referencia (mercado)

Lançamento contábil:
  D Despesa de Trabalho Voluntário      R$ valor_justo
  C Receita de Trabalho Voluntário      R$ valor_justo

Efeito no resultado: zero
Efeito divulgativo (NE): valor mobilizado
```

## Riscos jurídicos — descaracterização

A jurisprudência do TST e dos TRTs reconheceu **vínculo empregatício** em casos onde:

| Sinal | Risco |
|---|---|
| Atividade habitual e regular (todo dia, mesmo horário) | Indício de emprego |
| Subordinação efetiva (cumprimento de ordens, fardamento, ponto) | Caracterização forte |
| Pagamento "ajuda de custo" em valor fixo, sem comprovação | Remuneração disfarçada |
| Profissional regulamentado (médico, enfermeiro) "voluntariando" em plantão recorrente | Descaracterização quase certa |
| Sem termo de adesão | Já é vulnerabilidade básica |

> **Médico ou enfermeiro voluntariando em plantão recorrente** é o cenário mais sensível. Risco trabalhista alto e atratividade direta do MPT.

## Implementação no OSCpro — gap e proposta

### Estado atual

O OSCpro **não tem módulo de voluntariado**. As entidades operam:
- Cadastros em planilhas
- Termos físicos
- Mensuração manual em fechamento contábil

### Proposta de evolução

| Funcionalidade sugerida | Justificativa |
|---|---|
| Cadastro de voluntário (mínimo necessário) | LGPD + Lei 9.608 |
| Termo de adesão gerado por modelo | Conformidade |
| Registro de horas | Mensuração + defesa |
| Cálculo automático de valor justo | ITG 2002 item 19 |
| Relatório de impacto (horas × valor justo) | Comunicação institucional |
| Alertas de habitualidade excessiva | Prevenção contra descaracterização |

## Matriz de Rastreabilidade — Lei 9.608 × OSCpro

| Exigência | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| Termo de adesão formal | Lei 9.608 art. 2º | **Sem módulo** — termo manual | ⚠️ gap |
| Identificação do voluntário | (cadastral) | Sem módulo | ⚠️ gap |
| Registro de atividades | (controle) | Sem módulo | ⚠️ gap |
| Mensuração contábil | ITG 2002 item 19 | Externo (lançamento manual) | ⚠️ gap |
| Divulgação em notas explicativas | ITG 2002 itens 20-27 | Externa | ⚠️ gap |
| Ressarcimento contra comprovante | Lei 9.608 art. 3º | Sem módulo (lançamento como despesa) | ⚠️ gap |
| Não-pagamento via folha | Lei 9.608 + CLT art. 3º (não emprego) | Voluntário **não deve** estar cadastrado como prestador da folha | ✓ por exclusão |

## Cuidados didáticos

1. **Voluntariado não é gratuidade do trabalho de profissional regulamentado em sua atividade-fim** — médico não "voluntaria" plantão sem alto risco de descaracterização.
2. **Termo de adesão é o mínimo absoluto** — ausência é o erro mais frequente e mais caro.
3. **Documentação contemporânea** vale mais do que post-fato.
4. **Mensuração contábil mensal** reforça o caráter institucional do voluntariado e enriquece a transparência.
5. **Habitualidade controlada** — voluntário regular faz parte da operação, mas precisa ter controle (volume de horas, periodicidade) que o diferencie de empregado.

## Cruzamentos

- [`01-legislacao/voluntariado/lei-9608-1998-voluntariado.md`](../../01-legislacao/voluntariado/lei-9608-1998-voluntariado.md) — base legal
- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../../02-contabilidade/normas-cfc/itg-2002-r1.md) — item 19
- [`02-contabilidade/demonstracoes/notas-explicativas.md`](../../02-contabilidade/demonstracoes/notas-explicativas.md) — divulgação
- [`02-contabilidade/plano-de-contas/plano-de-contas-detalhado.md`](../../02-contabilidade/plano-de-contas/plano-de-contas-detalhado.md) — contas (Trabalho Voluntário)
- [`../clt-aplicada/regimes-contratacao-osc-saude.md`](../clt-aplicada/regimes-contratacao-osc-saude.md) — comparação com CLT/RPA
- [`01-legislacao/protecao-dados/lei-13709-2018-lgpd.md`](../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md) — LGPD aplicada

## Riscos e armadilhas

- **Termo genérico ou ausente** — descaracterização imediata
- **Médico/enfermeiro "voluntariando" em plantão recorrente** — alvo do MPT
- **Ajuda de custo fixa** sem comprovação — remuneração disfarçada
- **Habitualidade + subordinação** — caracterização clássica
- **Não mensuração contábil** — descumprimento da ITG 2002 item 19
- **Coleta de dados além do necessário** (LGPD)

## Fontes consultadas

- Lei 9.608/1998: https://www.planalto.gov.br/ccivil_03/leis/l9608.htm
- Lei 13.297/2016: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13297.htm
- ITG 2002 (R1) — Resolução CFC 1.409/2012 + NBC RES 29/2024
- Lei 13.709/2018 (LGPD)
- Última verificação web: 2026-05-06
