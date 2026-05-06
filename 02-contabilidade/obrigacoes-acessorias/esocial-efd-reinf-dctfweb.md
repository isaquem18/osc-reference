---
titulo: "Obrigações acessórias da folha — eSocial, EFD-Reinf, DCTFWeb e FGTS Digital"
norma: "Conjunto de instruções normativas e decretos que regulam as obrigações acessórias digitais da folha de pagamento"
apelido: "Obrigações Acessórias Digitais"
tipo: sintese-tecnica
fonte_oficial: "http://sped.rfb.gov.br/"
data_publicacao: "—"
vigencia_inicio: "—"
vigencia_fim: null
status: vigente
ultima_revisao: "2026-04-29"
revisado_por: ""
normas_principais:
  - "Decreto nº 8.373/2014 — institui o eSocial"
  - "IN RFB nº 2.043/2021 — EFD-Reinf"
  - "IN RFB nº 2.005/2021 e atualizações — DCTFWeb"
  - "IN RFB nº 2.237/2024 — extingue DCTF tradicional a partir de 01/01/2025"
  - "Lei nº 8.036/1990 e regramento do FGTS Digital"
tags: [esocial, efd-reinf, dctfweb, fgts-digital, obrigacoes-acessorias, sped]
---

# Obrigações acessórias da folha — síntese técnica

## Síntese executiva

A operação de folha de pagamento no Brasil é instrumentalizada por **quatro sistemas digitais centrais**, todos vinculados ao SPED (Sistema Público de Escrituração Digital): **eSocial**, **EFD-Reinf**, **DCTFWeb** e **FGTS Digital**. Esses sistemas substituíram, ao longo dos últimos anos, declarações tradicionais (GFIP, RAIS, CAGED, DIRF, DCTF tradicional) e formam o **núcleo das obrigações acessórias** que toda OSC gestora de saúde precisa cumprir mensalmente — inclusive quando imune ou isenta.

Esta peça é uma **síntese técnica consolidada** do papel de cada sistema, suas interdependências, prazos típicos e cuidados específicos no nicho OSC-saúde. Para detalhes técnicos de leiautes, eventos e codificações, consultar a documentação oficial atualizada do SPED e os manuais de cada sistema.

## Vigência detalhada

| Aspecto | Conteúdo |
|---|---|
| eSocial | Vigente, com obrigatoriedade gradual desde 2018; abrange empregadores em geral, inclusive imunes/isentos |
| EFD-Reinf | Vigente; obriga inclusive entidades imunes ou isentas, com algumas exceções |
| DCTFWeb | Vigente; consolida débitos previdenciários a partir de eSocial e EFD-Reinf |
| **DCTF tradicional** | **Extinta a partir de 01/01/2025** pela IN RFB nº 2.237/2024, sendo substituída pela DCTFWeb |
| FGTS Digital | Implementado em 2024; substitui parcialmente a GFIP no que tange ao FGTS |
| GFIP | Em fase final de substituição — mantida apenas para fatos geradores anteriores aos prazos de migração |

## Os quatro sistemas

### 1. eSocial

| Aspecto | Conteúdo |
|---|---|
| Marco legal | Decreto nº 8.373/2014 |
| Função | Repositório central de eventos relacionados a empregados, empregadores e prestadores de serviço (admissão, desligamento, alteração contratual, folha mensal, afastamento, etc.) |
| Eventos | Periódicos (folha mensal, fechamento) e não-periódicos (admissão, desligamento, etc.) |
| Quem entrega | Toda OSC com empregado, dirigente remunerado, prestador autônomo retido |
| Periodicidade | Eventos contínuos; fechamento mensal |

### 2. EFD-Reinf

| Aspecto | Conteúdo |
|---|---|
| Marco legal | IN RFB nº 2.043/2021 e atualizações |
| Função | Reportar retenções de tributos federais que não decorrem da folha (PIS/COFINS/CSLL retidos, retenções de IRRF de prestadores PJ, contribuições previdenciárias de cooperativas, etc.) e algumas relacionadas |
| Substituição | Substituiu boa parte da função da DIRF (extinta a partir de 2024) |
| Quem entrega | Toda OSC que faz retenção, **inclusive imune ou isenta** (ressalvas pontuais) |
| Periodicidade | Mensal |

### 3. DCTFWeb

| Aspecto | Conteúdo |
|---|---|
| Marco legal | IN RFB nº 2.005/2021 e atualizações; **IN RFB nº 2.237/2024** que extingue a DCTF tradicional a partir de 01/01/2025 |
| Função | Confessar débitos tributários federais — INSS patronal, IRRF, CSLL, PIS/COFINS retidos, etc. — consolidando informações do **eSocial** e da **EFD-Reinf** |
| Geração da DARF | A DCTFWeb gera a guia DARF para pagamento |
| Quem entrega | Toda OSC com fatos geradores tributários federais (inclusive imunes/isentas, quando há débito ou retenção) |
| Periodicidade | Mensal |

### 4. FGTS Digital

| Aspecto | Conteúdo |
|---|---|
| Marco legal | Lei nº 8.036/1990 (FGTS) e regulamentação específica |
| Função | Recolhimento mensal e movimentação do FGTS (depósitos, multas rescisórias, tomadas de decisão sobre conta vinculada) |
| Substituição | Substitui parcialmente a GFIP no que se refere ao FGTS |
| Quem entrega | Todo empregador com vínculo CLT |
| Periodicidade | Mensal (depósito) e eventos (rescisão, etc.) |

## Interdependências entre os sistemas

```
              ┌──────────────────────────┐
              │       eSocial            │
              │  (vínculos + folha)      │
              └─────┬──────────────┬─────┘
                    │              │
                    ▼              ▼
        ┌────────────────┐   ┌────────────────┐
        │  EFD-Reinf     │   │  FGTS Digital  │
        │  (retenções)   │   │  (depósitos)   │
        └───────┬────────┘   └────────────────┘
                │
                ▼
        ┌────────────────┐
        │   DCTFWeb      │
        │ (confissão de  │
        │   débitos)     │
        └───────┬────────┘
                │
                ▼
        ┌────────────────┐
        │     DARF       │
        │ (recolhimento) │
        └────────────────┘
```

## Calendário típico (orientativo, sujeito a normatização)

| Dia útil aprox. | Tarefa |
|---|---|
| Até dia 7 do mês seguinte | Recolhimento de FGTS via FGTS Digital |
| Até dia 15 do mês seguinte | Fechamento eSocial; envio EFD-Reinf; geração e confissão DCTFWeb; recolhimento via DARF |
| Até dia 20 do mês seguinte | Fechamento eSocial dos eventos periódicos (S-1299) |

## Aplicação prática no nicho OSC-saúde

A operação BPO de folha em OSC-saúde precisa:

- Manter **certificados digitais válidos** (e-CNPJ A1 ou A3) para cada cliente
- **Calendário operacional** que respeite os prazos legais com folga interna
- **Conciliação mensal** entre eSocial, EFD-Reinf, DCTFWeb e folha contábil
- **Controle de eventos não-periódicos** (admissão, desligamento, afastamento, alteração) em D+0 ou D+1
- **Validação de divergências** antes do fechamento — qualquer inconsistência em DCTFWeb posterga a DARF
- **Plano de contingência** para indisponibilidade de portal (ocorre eventualmente)
- **Regime tributário do cliente** parametrizado corretamente — diferencia OSC com e sem CEBAS, com impacto direto sobre as alíquotas

## Especificidades para entidade imune ou isenta

- **eSocial e EFD-Reinf** devem ser entregues mesmo por entidade imune ou isenta — a obrigação acessória independe do regime
- **DCTFWeb** é entregue quando há fato gerador (retenções, débitos)
- **FGTS Digital** é obrigatório para todo empregador com vínculo CLT, independentemente do regime tributário
- **CEBAS** afeta o cálculo da cota patronal, mas **não** afeta a obrigação de entrega — apenas o valor a recolher

## Cruzamento com outras peças da base

- [`01-legislacao/trabalhista/clt-aplicada-osc-saude.md`](../../01-legislacao/trabalhista/clt-aplicada-osc-saude.md) — relação de emprego que alimenta as obrigações
- [`01-legislacao/tributario/lc-187-2021-cebas.md`](../../01-legislacao/tributario/lc-187-2021-cebas.md) — imunidade afeta o cálculo, não a obrigação de entrega
- [`01-legislacao/protecao-dados/lei-13709-2018-lgpd.md`](../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md) — dados transmitidos pelos sistemas estão no escopo da LGPD

## Riscos e armadilhas comuns

- **Atraso de fechamento eSocial** — gera pendências que bloqueiam DCTFWeb e DARF
- **Inconsistência entre eSocial, EFD-Reinf e folha contábil** — impede confissão correta
- **Subnotificação de retenções de PJ** na EFD-Reinf — pode caracterizar omissão fiscal
- **Certificado digital expirado** durante a janela de fechamento — paralisa a operação
- **Não acompanhamento de IN RFB** — sistemas mudam frequentemente (ex.: extinção da DCTF tradicional pela IN 2.237/2024)
- **Regime tributário parametrizado incorretamente** — alíquotas erradas em DCTFWeb

## Fontes consultadas

- Portal do SPED: http://sped.rfb.gov.br/
- IN RFB nº 2.237/2024 (extingue DCTF tradicional)
- Manual da DCTFWeb (atualização janeiro/2025) — Receita Federal
- Manual da EFD-Reinf — Receita Federal
- FGTS Digital — Caixa Econômica Federal
- Última verificação web: 2026-04-29
