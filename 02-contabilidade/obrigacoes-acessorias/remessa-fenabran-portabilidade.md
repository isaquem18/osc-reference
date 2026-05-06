---
titulo: "Remessa bancária FENABRAN/CNAB e portabilidade — pagamento em massa"
tipo: traceability-matrix
publico: "BPO, contador, equipe financeira"
base_legal:
  - "Lei nº 9.069/1995 — pagamentos por conta corrente"
  - "Resolução CMN nº 4.658/2018 e atualizações — segurança bancária"
  - "FEBRABAN — Padrão CNAB 240/400 (manuais técnicos)"
  - "Resolução BC nº 1/2020 — Pix"
  - "Resolução CMN nº 4.527/2016 — portabilidade de salário"
  - "Lei nº 13.709/2018 — LGPD (dados financeiros)"
  - "Lei nº 13.019/2014 art. 51 — conta específica por parceria"
sistema_oscpro: "Endpoints exportFenabran (Payroll e PayrollClt) + Remittance/Validate e /Result"
ultima_revisao: "2026-05-06"
tags: [fenabran, febraban, cnab, remessa, portabilidade, pagamento, traceability-matrix]
---

# Remessa bancária CNAB/FENABRAN e portabilidade

## Síntese executiva

Quando uma OSC paga **dezenas a centenas de prestadores** simultaneamente, gerar transferências individuais é inviável. A solução é a **remessa em lote** — um arquivo no padrão **CNAB (Centro Nacional de Automação Bancária)** que o banco recebe e processa, transferindo de uma só vez. O OSCpro implementa exportação de remessa multi-banco com flag de **portabilidade**.

> Nota terminológica: **FEBRABAN** é a Federação Brasileira de Bancos. **CNAB** é o padrão técnico (240/400 posições). O termo "FENABRAN" usado no código do OSCpro é provavelmente uma variação informal — o padrão real é **CNAB FEBRABAN**. Esta peça padroniza para CNAB/FEBRABAN, indicando que o módulo do sistema chama-se "FENABRAN".

## Padrão CNAB — visão geral

| Aspecto | CNAB 240 | CNAB 400 |
|---|---|---|
| Tamanho do registro | 240 posições | 400 posições |
| Estrutura | Header de arquivo + Header de lote + Detalhes + Trailer de lote + Trailer de arquivo | Header + Detalhes + Trailer |
| Uso típico | Padrão moderno; suporte amplo | Legado |
| Recomendado | **CNAB 240** | (usar apenas se o banco exigir) |

> Cada banco tem **manual técnico próprio** detalhando o leiaute para suas operações (pagamento, cobrança, débito automático).

## Norma × Implementação

### Estrutura no OSCpro

| Item | Onde |
|---|---|
| Endpoint Payroll (RPA) | [`endpoints.payroll.exportFenabran`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/folha-pagamento/exportar/remessa-fenabran` |
| Endpoint PayrollClt | [`endpoints.payrollClt.exportFenabran`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/folha-pagamento-clt/exportar/remessa-fenabran` |
| Modelo de input (RPA) | [`CreateExportFenabranFormValues`](../../../4m/osc-web/src/hooks/Payroll/types.d.ts:311-318) |
| Modelo de input (CLT) | [`CreateExportFenabranCltFormValues`](../../../4m/osc-web/src/hooks/PayrollClt/types.d.ts:284-292) |
| Validação de retorno | [`pages/.../Remittance/Validate.tsx`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Remittance/Validate.tsx) e [`Result.tsx`](../../../4m/osc-web/src/pages/PrivateRoutesContracts/Remittance/Result.tsx) |
| Função de geração | [`exportPayrollFenabran`](../../../4m/osc-web/src/hooks/Payroll/index.ts:612-625) |

### Campos do payload

```typescript
interface CreateExportFenabranFormValues {
  id_banco: number;          // banco para a remessa
  agencia: number;            // agência da OSC (origem do pagamento)
  agencia_digito: number;
  conta: number;              // conta bancária da OSC
  conta_digito: number;
  convenio: string;           // convênio bancário (chave fornecida pelo banco)
}
```

### Flag de portabilidade (apenas Payroll RPA)

Em [`ShippingRequestData`](../../../4m/osc-web/src/hooks/Payroll/types.d.ts:271-275) há flag `tipo: boolean`:

| `tipo` | Significado |
|---|---|
| `false` (ou padrão) | Remessa **normal** (todos os pagamentos para contas dos prestadores) |
| `true` | Remessa de **portabilidade** (pagamento entra na conta-salário do prestador no banco escolhido pela OSC, com possibilidade do prestador portar para outro banco posteriormente sem custo) |

> A **portabilidade de salário** (Resolução CMN 4.527/2016) é um direito do trabalhador: a empresa paga em conta-salário no banco contratado pela empresa, mas o trabalhador pode optar por receber em conta-corrente em outro banco. Em prestadores autônomos com pagamentos recorrentes, a operação pode usar "remessa de portabilidade" para benefícios bancários (ex.: convênio com banco X que oferece tarifa zero).

## Exigências por norma

### Lei 13.019/2014 art. 51 — conta específica

| Norma | Exigência | OSCpro |
|---|---|---|
| Art. 51 caput | Movimentação dos recursos da parceria em **conta bancária específica** | Plano de contas tem subcontas por parceria (ex.: `1.1.1.02.02 Banco — Conta Específica CG-2024-001`) |
| Art. 51 §3º | Recursos depositados deverão ser aplicados em CDB (curto prazo) ou poupança | Apuração contábil — sistema não automatiza CDB; controle manual |

> **Implicação**: a remessa CNAB **deve sair da conta específica** do contrato/parceria que financia aqueles pagamentos. O OSCpro recebe `id_banco`/`agencia`/`conta` no payload — a operação BPO deve garantir que esses dados correspondem à conta específica correta. **O sistema não valida** automaticamente que a conta informada é a conta específica do contrato selecionado — gap.

### Resolução CMN 4.658/2018 — segurança cibernética

| Exigência | OSCpro |
|---|---|
| Política de segurança cibernética nas instituições | Plataforma usa HTTPS + JWT + tokens; acesso por usuário com PIN |
| Plano de continuidade | (operacional — fora do escopo do frontend) |
| Comunicação de incidentes | (procedimento de incidente do BPO/OSC) |

### LGPD — dados financeiros

| Exigência | OSCpro |
|---|---|
| Base legal para o tratamento (execução de contrato + obrigação legal) | ✓ |
| Minimização (só dados necessários) | Cadastro coleta agência, conta, chave PIX |
| Segurança | Armazenamento em backend; tráfego HTTPS |
| Compartilhamento com banco | Necessário para pagamento — sob amparo de obrigação legal |

## Fluxo operacional

### Etapa 1 — Pré-requisitos

```
1. Folha fechada (status compatível para gerar remessa)
2. Todos os prestadores com dados bancários válidos:
   - banco (id_banco)
   - agencia
   - conta
   (validar no cadastro — campo `banco`, `agencia`, `conta`)
3. Conta de origem da OSC configurada (a conta específica do contrato)
4. Convênio bancário ativo (chave fornecida pelo banco para identificar a OSC)
```

### Etapa 2 — Geração

```
1. Selecionar banco (dropdown com bancos cadastrados via BrasilAPI)
2. Informar agência, conta, dígitos
3. Informar convênio
4. Selecionar lotações (ShippingRequestData.id_lotacao: number[])
5. Decidir portabilidade (tipo: boolean)
6. Submeter -> backend gera arquivo CNAB no padrão do banco escolhido
7. Receber URL do arquivo (S3) para download
```

### Etapa 3 — Envio ao banco

```
1. Download do arquivo CNAB
2. Upload no Internet Banking da OSC (área de "Remessa em lote" / "Pagamento em lote")
3. Aprovação no IB (geralmente exige token + segunda assinatura)
```

### Etapa 4 — Recebimento do retorno

```
1. Banco gera arquivo de retorno (também CNAB) com status de cada pagamento:
   - Aprovado / Pago
   - Rejeitado (motivo: conta inválida, agência fechada, etc.)
   - Pendente (em processamento)
2. Operador recebe o arquivo e faz upload no OSCpro
3. Página /Remittance/Validate processa e exibe lista de status
4. Página /Remittance/Result mostra resultado consolidado
```

### Etapa 5 — Tratamento de exceções

| Exceção | Tratamento |
|---|---|
| Pagamento rejeitado | Reabrir folha (com permissão) → corrigir dados → gerar nova remessa apenas para os rejeitados |
| Mudança de banco do prestador | Atualizar cadastro → próxima folha já reflete |
| Pagamento em duplicidade | Acionar banco para estorno; ajustar contabilmente |

## Matriz de Rastreabilidade

| Exigência | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| Padrão CNAB 240 | FEBRABAN — manuais técnicos | Geração no backend (não verificável pelo frontend) | ✓ funcional |
| Multi-banco | Cada banco tem leiaute próprio | Endpoint aceita `id_banco`; backend deve ter leiautes por banco | ✓ |
| Portabilidade | Resolução CMN 4.527/2016 | Flag `tipo: boolean` em remessa RPA | ✓ |
| Conta específica por parceria | Lei 13.019/14 art. 51 | Configurada manualmente; **sem validação automática** que casa contrato selecionado × conta de origem | ⚠️ gap |
| Convênio bancário | Boas práticas | Campo `convenio` obrigatório | ✓ |
| Validação do retorno (CNAB retorno) | Reconciliação contábil | Páginas dedicadas Validate + Result | ✓ |
| Conciliação com extrato bancário | (controle interno) | Integração externa | ⚠️ gap |
| Auditoria de quem gerou a remessa | (controle interno + LGPD) | Não vi log na UI | ⚠️ gap |
| Limite por usuário (segurança) | (boas práticas) | Sem trava de "valor máximo por remessa" por usuário | ⚠️ gap |

## Cuidados didáticos

1. **Convênio bancário é credencial** — quem tem o convênio + conta + senha do IB pode pagar. Tratá-lo com nível de credencial financeira.
2. **Conta de origem ≠ conta da OSC genérica**: para parcerias MROSC, a conta específica é **a única que deve sair pagamento**. Conferir a cada remessa.
3. **Rejeições aumentam com o tempo**: prestadores trocam de banco, contas mudam. Atualização cadastral é responsabilidade contínua do DP/RH.
4. **Portabilidade não é obrigatória**: depende do convênio que a OSC tem. Em parceria com município, pode ser exigida pelo termo.
5. **Auditar antes de aprovar no IB**: a aprovação no Internet Banking é **a última barreira**. Conferir totais, número de prestadores, valores extremos antes de aprovar.

## Cruzamentos

- [`../normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — segregação por contrato
- [`../plano-de-contas/segregacao-recursos-restritos.md`](../plano-de-contas/segregacao-recursos-restritos.md) — conta específica
- [`../prestacao-de-contas/prestacao-mrosc.md`](../prestacao-de-contas/prestacao-mrosc.md) — Lei 13.019/14 art. 51
- [`../../03-pessoas-rh/folha-encargos/calendario-mensal-folha.md`](../../03-pessoas-rh/folha-encargos/calendario-mensal-folha.md) — onde a remessa entra no calendário
- [`../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md`](../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md) — proteção dos dados bancários

## Riscos e armadilhas

- **Pagar de conta errada** (genérica em vez de específica) — viola Lei 13.019/14 art. 51 → glosa
- **Convênio comprometido** — risco financeiro grave
- **Rejeições não tratadas** — prestadores não recebidos viram crise
- **Remessa duplicada** — pagamento em dobro; difícil reverter
- **Portabilidade aplicada por engano** — confusão para o prestador
- **Sem auditoria de geração** — quem fez? quando? por quê?

## Fontes consultadas

- FEBRABAN — Padrão CNAB: https://portal.febraban.org.br/
- Resolução CMN 4.527/2016 (portabilidade de salário): site BCB
- Resolução CMN 4.658/2018 (segurança cibernética): site BCB
- Lei 13.019/2014 art. 51: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm
- Resolução BC 1/2020 (Pix): site BCB
- Última verificação web: 2026-05-06
