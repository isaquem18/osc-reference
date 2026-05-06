---
titulo: "Segregação de recursos com restrição — guia operacional"
tipo: modelo-documento
publico: "Contador da OSC, equipe contábil, BPO contábil"
base_legal:
  - "ITG 2002 (R1) — Resolução CFC 1.409/2012, atualizada pela NBC RES 29/2024"
  - "NBC TG 07 (R2) — Subvenção e Assistência Governamentais"
  - "Lei 13.019/2014 — MROSC, art. 51 (conta específica)"
ultima_revisao: "2026-05-06"
tags: [segregacao, recursos-restritos, itg-2002, fundos, subvencao, prestacao-de-contas]
---

# Segregação de recursos com restrição — guia operacional

## Quando usar

Toda OSC que recebe recursos de fontes externas com **finalidade vinculada** — convênios públicos, contratos de gestão, termos do MROSC, doações restritas, fundo patrimonial — precisa **segregar contabilmente** esses recursos. Este guia mostra como fazer na prática, alinhado à ITG 2002 (R1) e à NBC TG 07.

## Conceitos centrais

A ITG 2002 (R1), seguindo a estrutura conceitual brasileira, distingue três tipos de recurso conforme o nível de restrição:

| Tipo de recurso | Definição | Exemplos típicos |
|---|---|---|
| **Sem restrição** | Disponíveis para qualquer finalidade da entidade, dentro do estatuto | Doações livres, mensalidades de associados, eventos sem destinação |
| **Com restrição temporária** | Vinculados a finalidade específica até a execução; após execução, liberam-se | Termo de fomento, contrato de gestão, doações com finalidade específica |
| **Com restrição permanente** | Vinculados a fundo patrimonial intocável (apenas rendimentos podem ser usados) | Endowment, fundos perpétuos |

## Onde a segregação aparece

A segregação ocorre simultaneamente em **três pontos** da contabilidade:

### 1. No Patrimônio Social (Balanço)

| Subgrupo | Conteúdo |
|---|---|
| **PS sem restrição** | Patrimônio Social inicial, reservas livres, superávits/déficits acumulados sem restrição |
| **PS com restrição temporária** | Saldos não executados de parcerias e doações restritas — uma subconta por parceria/doação |
| **PS com restrição permanente** | Fundo patrimonial — capital + ganhos capitalizados |

> Alguns autores e ERPs colocam os "recursos a executar" no **passivo circulante** (subconta "recursos a executar"), em vez do PS. As duas leituras são defendidas, mas o **mais coerente com a ITG 2002 (R1) é tratar como receita diferida no passivo até o reconhecimento conforme execução** — alinhado à NBC TG 07. O PS com restrição registra apenas o que já foi reconhecido como receita mas tem destinação específica.

### 2. Nas receitas (DRE)

Receita com restrição é reconhecida **conforme a execução** (NBC TG 07). Antes da execução, fica como **receita diferida no passivo**. À medida que a OSC executa o plano de trabalho, a receita migra do passivo para a DRE — **na mesma medida das despesas correspondentes**.

| Tratamento | Passo |
|---|---|
| **Recebimento** | D Bancos / C Recursos a Executar (passivo) |
| **Execução** | D Despesa / C Fornecedor (ou C Bancos), simultaneamente D Recursos a Executar / C Receita |
| **Saldo a executar** | Permanece no passivo |
| **Reconhecimento integral** | Quando o plano de trabalho é totalmente executado |

### 3. Nas notas explicativas

A ITG 2002 (R1) exige notas explicativas detalhadas mostrando:

- Quanto foi recebido por parceria
- Quanto foi executado
- Saldo remanescente
- Conta bancária específica
- Conformidade com o plano de trabalho

## Como aplicar na prática (cenário típico)

### Cenário: OSC recebe R$ 1.000.000 de termo de fomento em 01/03/2026 para executar em 12 meses

#### Lançamento 1 — Recebimento (01/03/2026)

```
D 1.1.1.02.03 — Bancos — Conta Específica TF-2026-001         R$ 1.000.000,00
C 2.1.6.02.01 — Recursos de Termo de Fomento a Executar       R$ 1.000.000,00
```

#### Lançamento 2 — Execução do mês (ex.: salários, encargos, materiais — abril/2026)

Total executado em abril: R$ 80.000

```
D 5.1.1.01.01 — Salários — Médicos                            R$ 50.000,00
D 5.1.4.01.01 — Encargos Sociais                              R$  5.000,00
D 5.2.1.01.01 — Medicamentos Consumidos                       R$ 20.000,00
D 6.1.1.04.01 — Aluguel                                       R$  5.000,00
C 1.1.1.02.03 — Bancos — Conta Específica TF-2026-001         R$ 80.000,00
```

Simultaneamente, **reclassificar receita** correspondente:

```
D 2.1.6.02.01 — Recursos de TF a Executar                     R$ 80.000,00
C 4.3.1.02.01 — Receita de Termo de Fomento                   R$ 80.000,00
```

#### Resultado

- **Receita reconhecida no resultado**: R$ 80.000 (= total executado)
- **Despesa reconhecida no resultado**: R$ 80.000
- **Saldo a executar (passivo)**: R$ 920.000
- **Saldo bancário da conta específica**: R$ 920.000 (mais rendimentos de aplicação, se houver)
- **Resultado da parceria no mês**: zero (receita = despesa correspondente, conforme NBC TG 07)

#### Ao fim do exercício

Se a parceria não for integralmente executada, o saldo permanece no passivo (e na conta bancária específica) até o exercício seguinte.

## Cenários especiais

### Rendimentos de aplicação financeira da conta específica

Os rendimentos auferidos sobre o saldo aplicado da conta específica geralmente **devem ser aplicados na execução da própria parceria** (Lei 13.019/2014, art. 51, §3º; instrumento da parceria).

| Tratamento | Lançamento |
|---|---|
| Rendimento auferido | D Bancos / C Receitas Financeiras Vinculadas a Parcerias |
| Reclassificação | D Receitas Financeiras / C Recursos a Executar (incorpora ao recurso da parceria) |

### Saldo não executado ao fim da parceria

Se ao fim da vigência sobrar saldo, o tratamento depende do instrumento:

| Instrumento | Tratamento típico |
|---|---|
| **Termo de fomento/colaboração (MROSC)** | **Devolução ao ente público** (Lei 13.019/2014, art. 52). Lançar: D Recursos a Executar / C Bancos |
| **Contrato de gestão (Lei 9.637/1998)** | Conforme cláusula contratual — geralmente devolução |
| **Doação restrita expirada** | Conforme a doação — pode ser realocação para outra finalidade da entidade ou devolução ao doador |

### Doações restritas — alocação cruzada vedada

OSC recebeu doação restrita de empresa A para "construir centro de fisioterapia". Posteriormente, decide aplicar parte na "campanha de vacinação".

**Não pode**, sem autorização formal do doador. Usar recurso restrito em finalidade diferente é desvio de finalidade — pode gerar:

- Glosa em prestação de contas
- Perda de credibilidade
- Para parcerias públicas: sanção administrativa e ressarcimento

A regra é: respeitar a destinação até obter alteração formal (aditivo) ou execução integral.

### Aporte para aquisição de bem (NBC TG 07 — subvenção relacionada a ativo)

Quando o recurso da parceria é destinado a comprar um bem (ex.: um equipamento médico):

| Opção | Tratamento |
|---|---|
| **Receita diferida no passivo** | Reconhecida como receita ao longo da vida útil do bem, na mesma proporção da depreciação |
| **Conta redutora do ativo** | Ativo apresentado pelo valor líquido (custo - subvenção) |

A ITG 2002 e a NBC TG 07 admitem ambos. A escolha deve ser **consistente** ao longo do tempo.

## Conta bancária específica (Lei 13.019/2014, art. 51)

A lei exige **conta bancária específica por parceria** para termos de fomento e colaboração. Implicações:

- Uma parceria = uma conta = uma subconta no plano (ex.: 1.1.1.02.03)
- **Não usar** a conta de uma parceria para pagamento de despesa de outra
- **Não transferir** valores entre contas específicas sem ato formal
- **Conciliação mensal** entre extrato bancário e razão contábil é obrigatória

> Movimentação cruzada gera **glosa imediata** em fiscalização do TCE.

## Aplicação ao CEBAS

A LC 187/2021 e o Decreto 11.791/2023 exigem demonstrações contábeis padrão ITG 2002 — o que pressupõe segregação. A demonstração de gratuidade depende de:

- Identificar **receitas com restrição vinculadas ao SUS** (recursos do contrato de gestão, termos com gestor SUS, convênios SUS)
- Identificar **custos dos serviços beneficentes** correspondentes
- Calcular **% de gratuidade** = custos beneficentes / custo total dos serviços

Sem segregação adequada, a apuração CEBAS é inviável.

## Cruzamento com outras peças da base

- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — base normativa
- [`02-contabilidade/normas-cfc/nbc-tg-07-subvencao.md`](../normas-cfc/nbc-tg-07-subvencao.md) — subvenções
- [`02-contabilidade/plano-de-contas/modelo-conceitual.md`](modelo-conceitual.md) — princípios estruturantes
- [`01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md`](../../01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md) — art. 51 e prestação de contas
- [`02-contabilidade/prestacao-de-contas/`](../prestacao-de-contas/) — peças de prestação por modalidade

## Riscos e armadilhas comuns

- **Reconhecer receita integral no recebimento** (em vez de conforme execução) — viola NBC TG 07
- **Conta bancária única para todas as parcerias** — viola Lei 13.019/2014 art. 51
- **Movimentação cruzada** entre parcerias — glosa imediata
- **Patrimônio Social sem segregação por restrição** — viola ITG 2002
- **Saldo a executar no PL em vez de passivo** — divergência conceitual com NBC TG 07
- **Trabalhar com saldo agregado** (sem visibilidade por parceria) — impede prestação de contas
- **Esquecer rendimentos de aplicação** vinculados — geram pendência em prestação de contas
- **Tratar imunidade tributária como subvenção** — viola NBC TG 07 (imunidade não é subvenção)
