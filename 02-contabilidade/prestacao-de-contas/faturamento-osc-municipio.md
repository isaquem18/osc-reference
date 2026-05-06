---
titulo: "Faturamento da OSC para o município — fatura, NFS-e e comprovação"
tipo: traceability-matrix
publico: "Contador, BPO, financeiro, gestor de contratos"
base_legal:
  - "Lei nº 13.019/2014 — MROSC"
  - "Lei nº 9.637/1998 — contrato de gestão"
  - "LC nº 116/2003 — ISS sobre serviços"
  - "Lei nº 5.172/1966 (CTN) — sujeição passiva tributária"
  - "ITG 2002 (R1) — receita por execução"
  - "NBC TG 07 (R2) — subvenção governamental"
  - "Lei municipal de cada ente — NFS-e e ISS"
sistema_oscpro: "Módulo Invoice em /fatura"
ultima_revisao: "2026-05-06"
tags: [faturamento, fatura, nfs-e, iss, traceability-matrix]
---

# Faturamento da OSC para o município

## Síntese executiva

Em alguns modelos contratuais, a OSC **fatura** ao município pelo serviço prestado — geralmente em contrato de gestão (Lei 9.637/1998) ou em modelos que envolvem produção/atendimento por procedimento. Mesmo em parcerias MROSC (Lei 13.019/2014), em que a lógica é de **repasse para execução de plano de trabalho**, pode haver emissão de **fatura administrativa** ou nota fiscal de serviço (NFS-e) conforme exigência do município.

O OSCpro implementa um **módulo de Fatura** (Invoice) com cadastro de setor, dados do serviço, valores, descrição. Esta peça mapeia o fluxo + as exigências fiscais.

## Norma × Implementação

### Estrutura do módulo Invoice no OSCpro

| Item | Onde |
|---|---|
| Endpoint base | [`endpoints.invoices`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/fatura` |
| Hook | [`useInvoices`](../../../4m/osc-web/src/hooks/Invoices/index.ts) |
| Operações | `list`, `sectorsList`, `invoiceCustomer`, `createInvoice`, `delete` |
| Páginas | [`Invoice/CreateInvoices`](../../../4m/osc-web/src/pages/PrivateRoutesConfig/Invoice/CreateInvoices) e [`Invoice/ListInvoices`](../../../4m/osc-web/src/pages/PrivateRoutesConfig/Invoice/ListInvoices) |
| Listagem | Por `id_instituicao` (município), paginada |

### Estrutura do payload

```typescript
{
  id_osc: number,           // OSC emissora
  id_setor: number,          // setor da prestação (relevante para alíquota e enquadramento)
  dados_servico: [           // itens do serviço
    {
      descricao: string,
      quantidade: number,
      valor: number          // em centavos / formato monetário
    }
  ],
  descricao: object[]         // descrição complementar (livre)
}
```

### Áreas distintas conforme o tipo de contrato

| Tipo de contrato | Lógica de "fatura" | Implementação OSCpro |
|---|---|---|
| **Contrato de gestão (Lei 9.637/98)** | Pagamento por meta + parte fixa; pode haver NFS-e mensal | Cadastro de fatura mensal no módulo Invoice |
| **Termo de fomento (MROSC)** | Repasse conforme cronograma; NF não é regra (recurso é repasse, não contraprestação) | Pode haver fatura administrativa (relatório) |
| **Convênio SUS — produção** | Por procedimento (AIH/SIA); banco de dados próprio | Geralmente fora do módulo Invoice (alimentado por integração) |

> Cuidado conceitual: **subvenção governamental ≠ contraprestação por serviço**. NBC TG 07 trata subvenções como reconhecimento por execução. Fatura/NF é mais comum em modelo de **prestação de serviço** (contrato de gestão com pagamento por meta) do que em parcerias MROSC.

## Aspectos fiscais — ISS

### Norma (LC 116/2003)

| Aspecto | Conteúdo |
|---|---|
| Fato gerador | Prestação de serviços listados no anexo da LC 116 |
| Sujeição passiva | Prestador (regra) ou tomador (substituição tributária) conforme legislação municipal |
| Imunidade | OSC com **imunidade do art. 150, VI, "c"** da CF é **imune de ISS** sobre serviços vinculados às atividades essenciais (jurisprudência STF consolidada — cruzar com [`01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md`](../../01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md)) |
| Alíquota | 2% mínimo (CF art. 156, §3º, I) e 5% máximo (LC 116) |
| Local de tributação | Em regra, local do estabelecimento prestador (art. 3º LC 116) — com exceções |

### Implicação prática

| Cenário | Tratamento |
|---|---|
| OSC com imunidade tributária + serviço vinculado às atividades-fim | **Imune de ISS** sobre as receitas. NF emitida com indicação de imunidade. Município reconhece pela documentação de imunidade e estatuto |
| OSC sem imunidade ou com receita estranha à finalidade | ISS devido conforme alíquota municipal (2% a 5%) |

> A **imunidade não é automática**: o município pode exigir cadastro específico, declaração ou processo administrativo para reconhecê-la. O contador deve cuidar dessa formalização.

## Matriz de Rastreabilidade

| Aspecto | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| Cadastro do tomador (município) | (cadastral) | `id_instituicao` (filtra por instituição) | ✓ |
| Cadastro do setor | (cadastral) | `id_setor` no payload + `listInvoicesSectors` | ✓ |
| Itens do serviço (descrição, quantidade, valor) | LC 116 (descrição do serviço para tributação) | Array `dados_servico` | ✓ |
| Cálculo automático de ISS conforme município | LC 116 + lei municipal | **Não vi cálculo automático no payload** — alíquota é externa ao módulo de fatura | ⚠️ gap |
| Indicação de imunidade na NF | CF + jurisprudência STF | Não há campo "imune" — depende de modelo de NF externo | ⚠️ gap |
| Geração de NFS-e (formato XML conforme município) | Padrão municipal | **OSCpro registra a fatura interna** — emissão da NFS-e oficial geralmente externa, no portal do município | ⚠️ gap (limitação previsível: cada município tem padrão próprio) |
| Vinculação a parceria/contrato | Lei 13.019/14 art. 51 + ITG 2002 | Filtro por `id_setor` + `id_osc` | ⚠️ não vi `id_contrato` no payload — possível gap |
| Histórico de faturas por município | (auditoria) | `listInvoices` paginada | ✓ |
| Exclusão de fatura | (controle interno) | `deleteInvoice` | ✓ — sem registro de motivo |

## Reconhecimento contábil

| Tipo de operação | Tratamento contábil |
|---|---|
| Fatura por contrato de gestão (com produção atingida) | Receita reconhecida pela competência da execução (NBC TG 07 — subvenção condicionada) |
| Fatura administrativa em parceria MROSC | Receita reconhecida conforme execução do plano (NBC TG 07) |
| Convênio SUS produção (AIH/SIA) | Receita reconhecida pela produção mensal aceita |
| Imunidade tributária | **Não é receita** (ITG 2002 + NBC TG 07) — divulgar em notas explicativas |

> Cruzar com [`../normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md), [`../normas-cfc/nbc-tg-07-subvencao.md`](../normas-cfc/nbc-tg-07-subvencao.md) e [`../demonstracoes/notas-explicativas.md`](../demonstracoes/notas-explicativas.md).

## Fluxo operacional

```
1. Mensalmente, ao fim do período de competência:
   - Apurar produção/execução da OSC no contrato com o município
   - Identificar valores faturáveis
   
2. Cadastrar a fatura no OSCpro:
   - Selecionar setor (id_setor)
   - Preencher itens (dados_servico): descrição, quantidade, valor unitário
   - Adicionar descrição complementar
   
3. Externamente, emitir a NFS-e oficial no portal do município:
   - Usar dados do cadastro de fatura como referência
   - Aplicar imunidade quando cabível
   - Calcular ISS quando aplicável
   
4. Anexar NFS-e oficial à fatura no OSCpro (recomendado, embora sem campo dedicado)

5. Acompanhar pagamento pelo município
   - Conciliação com extrato bancário
   - Lançamento de receita conforme NBC TG 07
```

## Gaps observados

| Gap | Impacto | Recomendação |
|---|---|---|
| Cálculo automático de ISS | Erro de retenção | Implementar tabela de alíquotas por município |
| Indicação de imunidade | NF emitida com tributação indevida | Adicionar campo "imune (CF art. 150)" + parecer jurídico anexo |
| Integração com NFS-e | Operação dupla (cadastro interno + portal) | Cada município tem padrão próprio — integração prioritária para municípios maiores |
| Vinculação a contrato | Rastreabilidade fraca em OSC com vários contratos | Acrescentar `id_contrato` no payload |
| Workflow (rascunho/emitida/paga/cancelada) | Não há estados visíveis | Implementar máquina de estados similar à da prestação |

## Cuidados didáticos

1. **Imunidade não é "isenção"** — não confundir. Cruzar com [`01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md`](../../01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md).
2. **Fatura interna ≠ NFS-e**: o cadastro no OSCpro **não substitui** a emissão oficial.
3. **Conferir pagamento** com extrato — não confiar no "deveria ter caído".
4. **Discrepância entre fatura e produção real** sinaliza erro — não emitir até resolver.
5. **Receita extra-finalidade** (raro, mas possível) tem tratamento contábil distinto e pode descaracterizar parcialmente o regime de imunidade — atenção a volumes.

## Cruzamentos

- [`prestacao-mrosc.md`](prestacao-mrosc.md) — base legal
- [`prestacao-contrato-gestao.md`](prestacao-contrato-gestao.md) — contrato de gestão
- [`../normas-cfc/nbc-tg-07-subvencao.md`](../normas-cfc/nbc-tg-07-subvencao.md) — subvenção
- [`../plano-de-contas/segregacao-recursos-restritos.md`](../plano-de-contas/segregacao-recursos-restritos.md) — segregação
- [`../../01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md`](../../01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md) — ISS imune

## Riscos e armadilhas

- **NF emitida com ISS incidente** quando OSC é imune — recolhimento indevido (recuperável, mas com retrabalho)
- **Fatura sem vínculo a contrato/parceria** — perde rastreabilidade na prestação de contas
- **Fatura emitida sem produção real** — risco fiscal e em controle interno
- **Pagamento não conciliado** — saldo errado na parceria
- **Atraso na emissão** — afeta fluxo de caixa

## Fontes consultadas

- LC 116/2003: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm
- Lei 13.019/2014: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm
- Lei 9.637/1998: https://www.planalto.gov.br/ccivil_03/leis/l9637.htm
- ITG 2002 (R1) + NBC TG 07 (R2)
- Última verificação web: 2026-05-06
