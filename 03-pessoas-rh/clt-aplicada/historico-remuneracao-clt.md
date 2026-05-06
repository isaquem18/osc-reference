---
titulo: "Histórico de remuneração CLT — política de ajustes salariais"
tipo: traceability-matrix
publico: "DP/RH, contador, equipe administrativo-financeira"
base_legal:
  - "CLT art. 461 — equiparação salarial"
  - "CLT art. 7º, XXVI, CF — convenções e acordos coletivos"
  - "Lei nº 14.434/2022 — piso salarial da Enfermagem (com efeitos sob ADI 7.222 STF)"
  - "Lei Complementar nº 103/2000 — pisos estaduais"
  - "CLT arts. 460-462 — remuneração e descontos"
  - "Súmula TST 372 — gratificação de função recebida por mais de 10 anos"
sistema_oscpro: "Submódulo `clt.remuneration` em `/funcionarios-clt/remuneracao`"
ultima_revisao: "2026-05-06"
tags: [remuneracao, clt, historico, piso-enfermagem, ccp, traceability-matrix]
---

# Histórico de remuneração CLT

## Síntese executiva

A remuneração de empregado CLT **não é estática**: muda por dissídio coletivo, por progressão funcional, por promoção, por correção do piso (caso enfermagem), por ato unilateral do empregador. Cada alteração precisa ser **registrada com data inicial e data final** — para que (i) a folha do mês X aplique a remuneração vigente em X, (ii) provisões de férias/13º sejam calculadas sobre a remuneração correta, (iii) eventual demanda judicial possa ser instruída com o histórico.

O OSCpro mantém esse histórico no submódulo `clt.remuneration`, com endpoint dedicado.

## Norma × Implementação

### Norma aplicável

| Norma | Conteúdo |
|---|---|
| **CLT arts. 460-462** | Remuneração; descontos só com previsão legal/coletiva/expressa |
| **CLT art. 461** | Equiparação salarial — empregados em mesma função, com mesma produtividade e perfeição técnica, na mesma localidade, mesmo empregador |
| **CF art. 7º, XXVI** | Reconhecimento das convenções e acordos coletivos |
| **Lei 14.434/2022** | Piso da Enfermagem (Enfermeiros, Técnicos, Auxiliares, Parteiras) — aplicação condicionada por decisões do STF (ADI 7.222 e correlatas) |
| **LC 103/2000** | Pisos estaduais para profissões não regulamentadas |
| **CLT art. 468** | Princípio da inalterabilidade contratual lesiva — reduzir salário só com norma coletiva |
| **Súmula TST 372** | Gratificação de função recebida por mais de 10 anos integra-se ao salário (com cuidados após Reforma Trabalhista) |

### Implementação no OSCpro

| Item | Detalhe |
|---|---|
| Endpoint base | [`/funcionarios-clt/remuneracao`](../../../4m/osc-web/src/contexts/Api/settings.ts) |
| Estrutura de dados | [`Remuneration`](../../../4m/osc-web/src/hooks/Clt/types.d.ts:9-14): `id_remuneracao_clt`, `remuneracao` (numérico), `data_inicial` (YYYY-MM-DD), `data_final` (YYYY-MM-DD) |
| Operações | `list`, `create`, `detail`, `delete`, `edit` |
| Lista por empregado | [`useClt.listRemuneration`](../../../4m/osc-web/src/hooks/Clt/index.ts:121-136) — paginada, filtrada por `id_prestador_servico` |
| Criação | [`useClt.createRemuneration`](../../../4m/osc-web/src/hooks/Clt/index.ts:138-149) — recebe `id_prestador_servico`, `remuneracao`, `data_inicial` |
| Página de listagem | [`pages/.../Remuneration/ListRemuneration`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Remuneration/ListRemuneration/index.tsx) |
| Modal de criação | [`pages/.../Remuneration/CreateRemunerationDialog`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Remuneration/CreateRemunerationDialog/index.tsx) |

## Matriz de Rastreabilidade

| Aspecto | Norma de referência | Implementação OSCpro | Status / Gap |
|---|---|---|---|
| Histórico vigente em data específica | CLT (regime de competência por mês) | `data_inicial` e `data_final` definem janela; folha do mês busca remuneração vigente | ✓ |
| Registro de origem do reajuste (CCT, ato administrativo, promoção) | CCT/ACT da categoria; ato unilateral do empregador | **Não há campo `motivo` ou `tipo_reajuste`** | ⚠️ gap — recomenda-se acrescentar campo livre para documentar |
| Aplicação de piso da Enfermagem (Lei 14.434/2022) | Lei 14.434/2022 + STF ADI 7.222 | **Não há regra de "alerta de piso"** que avise quando salário < piso vigente | ⚠️ gap — boa oportunidade de evolução do produto |
| Equiparação salarial (CLT art. 461) | CLT art. 461 | **Não há análise comparativa** entre empregados em mesma função | ⚠️ gap |
| Inalterabilidade lesiva (CLT art. 468) | CLT art. 468 | **Sem trava** para impedir registro de remuneração inferior à anterior sem justificativa | ⚠️ gap |
| Edição/Exclusão de histórico | (auditoria interna) | Operações `edit` e `delete` existem; **não há trilha de auditoria visível no frontend** | ⚠️ gap |

## Boas práticas operacionais (didático)

1. **Registrar todo reajuste** com data inicial precisa, não apenas o salário atual. Folhas retroativas dependem disso.
2. **Documentar a fonte** (CCT/ACT, ata de assembleia, ato da diretoria, decisão judicial). Mesmo que o sistema não tenha campo, anexar como documento do prestador.
3. **Calendário de dissídio** — categorias têm data-base distinta. Para enfermagem em saúde, atenção especial à Lei 14.434/2022 e atualizações.
4. **Cuidado com remuneração variável** (gratificações de função, comissões) — devem entrar via gratificações da folha, não como ajuste de salário-base, salvo quando se incorporam por força de norma ou súmula (ex.: TST 372).

## Cruzamentos

- [`regimes-contratacao-osc-saude.md`](regimes-contratacao-osc-saude.md) — visão de regimes
- [`01-legislacao/trabalhista/clt-aplicada-osc-saude.md`](../../01-legislacao/trabalhista/clt-aplicada-osc-saude.md) — base CLT
- [`01-legislacao/trabalhista/lei-7498-1986-enfermagem.md`](../../01-legislacao/trabalhista/lei-7498-1986-enfermagem.md) — Lei 14.434/2022 e jurisprudência STF
- [`02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md`](../../02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md) — provisões dependem da remuneração vigente
- [`03-pessoas-rh/folha-encargos/calculo-folha-clt.md`](../folha-encargos/calculo-folha-clt.md) — cálculo da folha mensal

## Riscos e armadilhas

- **Histórico inexistente** — folha pega salário atual e aplica em meses retroativos: erro material e potencial passivo
- **Piso da Enfermagem não monitorado** — risco de questionamento pelo COREN, MPT ou ação coletiva
- **Reajuste sem motivo documentado** — fragilidade em auditoria
- **Reajuste retroativo sem ato formal** — atenção a CLT art. 468

## Fontes consultadas

- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm
- Lei 14.434/2022: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14434.htm
- STF ADI 7.222: portal STF
- Súmula TST 372: TST
- Última verificação web: 2026-05-06
