---
titulo: "DFC — Demonstração dos Fluxos de Caixa"
tipo: modelo-documento
publico: "Contador da OSC, equipe contábil, BPO contábil"
base_legal:
  - "ITG 2002 (R1) — Resolução CFC 1.409/2012, atualizada pela NBC RES 29/2024"
  - "NBC TG 03 — Demonstração dos Fluxos de Caixa"
  - "NBC TG 26 — Apresentação das Demonstrações"
ultima_revisao: "2026-05-06"
tags: [dfc, fluxo-caixa, demonstracao, nbc-tg-03, modelo, didatico]
---

# DFC — Demonstração dos Fluxos de Caixa

## Quando usar

A **Demonstração dos Fluxos de Caixa (DFC)** evidencia as **entradas e saídas de caixa e equivalentes de caixa** durante o período, agrupadas por três atividades:

1. **Operacionais** — fluxos relacionados à atividade-fim
2. **Investimento** — aquisição/alienação de ativos não circulantes
3. **Financiamento** — captação/amortização de recursos de longo prazo

É demonstração **obrigatória** (NBC TG 26) e regulada pela **NBC TG 03**, equivalente ao **CPC 03** e ao **IAS 7**.

## Métodos de elaboração

A NBC TG 03 admite dois métodos:

### Método Direto

Apresenta as **principais classes de recebimentos e pagamentos brutos**:

```
ATIVIDADES OPERACIONAIS
  Recebimentos de parcerias públicas              ...
  Recebimentos de doações                         ...
  Recebimentos de convênios SUS                   ...
  Pagamentos a fornecedores                       (...)
  Pagamentos a empregados                         (...)
  Pagamentos de tributos                          (...)
                                                ────────
  Caixa Líquido das Atividades Operacionais       ...
```

### Método Indireto

Parte do **Superávit/Déficit do Exercício** e ajusta itens não-caixa (depreciação, provisões) e variações nas contas operacionais (estoques, fornecedores):

```
ATIVIDADES OPERACIONAIS
  Superávit (Déficit) do Exercício               ...
  Ajustes:
    Depreciação e amortização                    ...
    Provisões constituídas/revertidas            ...
    Resultado de equivalência (raro em OSC)      ...
  Variações em ativos e passivos:
    (Aumento)/Redução em contas a receber        (...)
    (Aumento)/Redução em estoques                (...)
    Aumento/(Redução) em fornecedores            ...
    Aumento/(Redução) em obrigações trabalhistas ...
    Aumento/(Redução) em recursos a executar     ...
                                                ────────
  Caixa Líquido das Atividades Operacionais      ...
```

> Para OSCs, o **método direto** tende a ser mais didático e útil para prestação de contas (mostra explicitamente os recebimentos por parceria). Mas exige sistema de classificação dos recebimentos/pagamentos por natureza, geralmente possível em ERPs maduros.

## Modelo de DFC — método direto

```
                                                       2026             2025
ATIVIDADES OPERACIONAIS

  Recebimentos
    Recebimentos de Contrato de Gestão              9.500.000        8.700.000
    Recebimentos de Termos de Fomento               1.800.000        1.500.000
    Recebimentos de Termos de Colaboração             600.000          500.000
    Recebimentos de Convênios SUS                     420.000          380.000
    Recebimentos de Doações                           450.000          400.000
    Recebimentos de Receitas Financeiras              290.000          245.000
    Outros Recebimentos Operacionais                   80.000           65.000
                                                  ──────────       ──────────
    Total de Recebimentos Operacionais             13.140.000       11.790.000

  Pagamentos
    Pagamento a Fornecedores de Materiais          (1.470.000)      (1.360.000)
    Pagamento de Salários e Encargos               (5.300.000)      (4.900.000)
    Pagamento de Serviços Terceirizados            (1.350.000)      (1.200.000)
    Pagamento de Despesas Administrativas            (820.000)        (720.000)
    Pagamento de Tributos                            (140.000)        (130.000)
    Pagamento de Despesas Financeiras                 (35.000)         (32.000)
    Outros Pagamentos Operacionais                   (708.000)        (635.000)
                                                  ──────────       ──────────
    Total de Pagamentos Operacionais               (9.823.000)      (8.977.000)

  CAIXA LÍQUIDO DAS ATIVIDADES OPERACIONAIS         3.317.000        2.813.000

ATIVIDADES DE INVESTIMENTO
  Aquisição de Imobilizado                          (320.000)        (280.000)
  Alienação de Imobilizado                            12.000            8.000
  Aquisição de Intangível                             (20.000)         (15.000)
                                                  ──────────       ──────────
  CAIXA LÍQUIDO DAS ATIVIDADES DE INVESTIMENTO      (328.000)        (287.000)

ATIVIDADES DE FINANCIAMENTO
  Captação de Empréstimos                                  0                0
  Amortização de Empréstimos                               0                0
                                                  ──────────       ──────────
  CAIXA LÍQUIDO DAS ATIVIDADES DE FINANCIAMENTO            0                0

VARIAÇÃO LÍQUIDA DE CAIXA E EQUIVALENTES           2.989.000        2.526.000

CAIXA E EQUIVALENTES NO INÍCIO DO PERÍODO            980.000          454.000
                                                  ──────────       ──────────
CAIXA E EQUIVALENTES NO FIM DO PERÍODO             3.969.000        2.980.000
```

> Os valores são ilustrativos. A consistência fundamental é: **variação líquida de caixa + saldo inicial = saldo final**, e **saldo final coincide com o caixa do BP**.

## Pontos críticos para OSC-saúde

### 1. Recebimentos de parcerias

Aparecem em "Operacionais" por se relacionarem à atividade-fim (gestão de saúde). Para fins gerenciais e regulatórios, é útil **decompor por parceria**, como no modelo acima.

### 2. Caixas vinculados a parcerias

A DFC consolidada apresenta o caixa total da OSC. Em notas explicativas, é recomendável detalhar os saldos por conta específica (Lei 13.019/2014 art. 51) — útil para conciliação e prestação de contas.

### 3. Aquisição de imobilizado com recursos de parceria

Quando um equipamento é adquirido com recurso de parceria:

- O **fluxo de caixa** sai como "Aquisição de imobilizado" em **investimento**
- Não há entrada simultânea (porque o recurso já entrou anteriormente como recebimento operacional)
- A receita correspondente reconhecida na DRE é não-caixa (vem do "recursos a executar")

### 4. Itens não-caixa relevantes

| Item | Tratamento na DFC (indireto) |
|---|---|
| Depreciação | Soma ao superávit (item não-caixa) |
| Amortização | Idem |
| Provisões constituídas | Soma (passivo não-caixa) |
| Provisões revertidas | Subtrai |
| Trabalho voluntário (receita = despesa) | Eliminação — efeito zero, sem fluxo |
| Imunidade tributária | Sem efeito (não é receita nem despesa real) |

### 5. Variação dos "Recursos a Executar"

A linha "Aumento/(Redução) em recursos a executar" (no método indireto) reflete:

- Recebimento de novas parcerias **menos** execução do período
- Geralmente **positiva** quando a OSC está captando mais do que executando (recursos retidos)

## Caixa e equivalentes — definição (NBC TG 03)

| Tipo | Critério |
|---|---|
| **Caixa** | Numerário em mãos |
| **Equivalentes de caixa** | Aplicações de curtíssimo prazo, alta liquidez, conversíveis em valor conhecido, com risco insignificante de mudança de valor |

> Aplicações com prazo superior a 90 dias **não** são equivalentes — vão para "Aplicações Financeiras" no ativo circulante, e seus movimentos podem aparecer em "Investimento" (se de aplicação prolongada).

## Cruzamento com outras peças da base

- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — base normativa
- [`02-contabilidade/normas-cfc/nbc-tg-26-apresentacao-demonstracoes.md`](../normas-cfc/nbc-tg-26-apresentacao-demonstracoes.md) — estrutura geral
- [`02-contabilidade/demonstracoes/balanco-patrimonial.md`](balanco-patrimonial.md) — saldo de caixa do BP coincide com final da DFC

## Riscos e armadilhas comuns

- **Saldo final da DFC ≠ caixa do BP** — divergência crítica
- **Misturar atividades** (ex.: pagamento de fornecedor de imobilizado em "Operacional") — viola NBC TG 03
- **Esquecer itens não-caixa** no método indireto — distorce o resultado operacional de caixa
- **Aplicações de longo prazo** classificadas como equivalentes
- **DFC sem detalhamento por parceria** — perde valor para prestação de contas
- **Trabalho voluntário** afetando o caixa — erro conceitual (efeito zero)
- **Falta de período comparativo** — viola NBC TG 26
