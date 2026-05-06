---
titulo: "Estados e workflow da prestação de contas e da folha — diagrama operacional"
tipo: traceability-matrix
publico: "Operação BPO, contador, auditoria, diretoria"
base_legal:
  - "Lei nº 13.019/2014 — MROSC (arts. 63-72 prestação de contas)"
  - "Lei nº 9.637/1998 — contrato de gestão"
  - "ITG 2002 (R1) — base contábil"
  - "MP nº 2.200-2/2001 e Lei nº 14.063/2020 — assinatura digital"
sistema_oscpro: "Estados em status (folha) e em pendências aberta/em_resolucao/resolvida"
ultima_revisao: "2026-05-06"
tags: [workflow, estados, status, prestacao-contas, folha, traceability-matrix]
---

# Estados e workflow — folha e prestação de contas

## Síntese executiva

Operações sensíveis em uma OSC passam por **estados sequenciais** com regras de transição específicas. Um documento "fechado" não pode ser editado livremente; uma prestação "assinada" tem efeito jurídico; uma pendência "resolvida" não pode voltar à "aberta" sem trilha. Esta peça mapeia os **estados** observáveis no OSCpro e suas regras.

## Workflow da Folha de Pagamento

### Estados observados no código

A partir de [`PayrollRequestDetails.status: string`](../../../4m/osc-web/src/hooks/Payroll/types.d.ts:53-66) e [`checkAndFinalizePayroll`](../../../4m/osc-web/src/hooks/Payroll/index.ts:627-673), são observáveis pelo menos os seguintes estados:

| Estado | Significado | Origem no código |
|---|---|---|
| **Em edição** (implícito) | Folha aberta para lançamentos | Estado inicial ao criar |
| **Para pagamento** | Folha fechada, aguardando comprovantes/pagamento | `payrollData?.status === 'Para pagamento'` em [Payroll/index.ts:638](../../../4m/osc-web/src/hooks/Payroll/index.ts) |
| **Finalizada** | Folha encerrada (todos os comprovantes enviados) | Mensagem "Folha finalizada automaticamente" em [Payroll/index.ts:660](../../../4m/osc-web/src/hooks/Payroll/index.ts) |
| **Reaberta** (implícito) | Folha que voltou à edição via `reopenPayroll` | Endpoint `/folha-pagamento/reabrir` |

> Estados adicionais podem existir no backend (ex.: "Em conciliação", "Cancelada"). O frontend não expõe enumeração completa.

### Diagrama de transições

```
                    [criar folha]
                          │
                          ▼
                   ┌──────────────┐
                   │  EM EDIÇÃO   │ ──── lançamentos contínuos ────┐
                   └──────┬───────┘                                 │
                          │                                          │
                          │ [closePayroll]                           │
                          ▼                                          │
                   ┌──────────────┐                                  │
                   │ PARA PAGAMENTO │                                │
                   └──────┬───────┘                                  │
                          │                                          │
                          │ [todos os comprovantes recebidos]        │
                          │  via checkAndFinalizePayroll             │
                          ▼                                          │
                   ┌──────────────┐                                  │
                   │  FINALIZADA  │                                  │
                   └──────┬───────┘                                  │
                          │                                          │
                          │ [reopenPayroll - permissão necessária]   │
                          └──────────────────────────────────────────┘
```

### Regras de transição

| De | Para | Gatilho | Condição |
|---|---|---|---|
| (vazio) | Em edição | `createPayroll` | Permissão de criar folha |
| Em edição | Para pagamento | `closePayroll` | Lançamentos finalizados |
| Para pagamento | Finalizada | `checkAndFinalizePayroll` | Todos os prestadores com `arquivo_comprovante !== null` |
| Finalizada | Em edição | `reopenPayroll` | Permissão alta + justificativa (recomendado) |
| Em edição | (excluída) | `deletePayroll` | Permissão de exclusão |

### Implicações operacionais

| Estado | O que pode fazer | O que NÃO pode |
|---|---|---|
| Em edição | Lançar valores, gratificações, autorização, importar comprovantes, adicionar prestador | — |
| Para pagamento | Subir comprovantes, gerar remessa, exportar XLS/RPAs | Lançar novos valores; alterar configurações |
| Finalizada | Consultar, exportar | Lançar; alterar; subir comprovante |

## Workflow da Prestação de Contas

### Estados observáveis

Não há enumeração explícita publicada no frontend, mas pelos endpoints e estruturas é possível inferir:

| Estado | Significado |
|---|---|
| **Em criação / Edição** | Prestação criada, organizando arquivos |
| **Aguardando assinaturas** | Enviada para signatários (`sendSignature`) |
| **Em ajuste** | Algum signatário rejeitou com pedido de ajuste (`sendRequestAdjustment`) |
| **Assinada** | Todos os signatários confirmaram com PIN (`confirmSignature`) |
| **Reaberta** | Voltou à edição após assinatura (`reopen`) |

### Subworkflow das pendências

Estrutura: [`listPendingAccountability`](../../../4m/osc-web/src/hooks/Accountability/index.ts:554-572) retorna 3 listas:

| Coluna | Significado |
|---|---|
| `aberta` | Pendência criada, aguardando ação |
| `em_resolucao` | Alguém está trabalhando na correção |
| `resolvida` | Pendência tratada |

Diagrama:

```
   [createPendingAccountability]
              │
              ▼
        ┌─────────┐
        │ ABERTA  │ ────┐
        └────┬────┘     │
             │ [updatePendingAccountabilityStatus]
             ▼
       ┌─────────────┐
       │ EM RESOLUÇÃO│
       └──────┬──────┘
              │ [updatePendingAccountabilityStatus]
              ▼
        ┌──────────┐
        │ RESOLVIDA│ ────────┐
        └──────────┘          │
                              │
       (pode ser excluída via deletePendingAccountability)
```

### Diagrama da prestação

```
       [createAccountability]
              │
              ▼
     ┌────────────────┐
     │   EM CRIAÇÃO   │ ──── upload de arquivos, organização DnD,
     └────────┬───────┘       criação de página editável, lançamento de pendências
              │
              │ [sendSignature]
              ▼
   ┌────────────────────┐
   │ AGUARDANDO ASSINAT.│
   └─────────┬──────────┘
             │
             ├──── [confirmSignature por todos] ──→ ASSINADA ──→ (publicada)
             │
             └──── [sendRequestAdjustment] ──→ EM AJUSTE ──→ volta a Em criação
```

### Regras de transição

| De | Para | Gatilho | Implicação |
|---|---|---|---|
| (vazio) | Em criação | `createAccountability` | Inicia o documento |
| Em criação | Aguardando assinaturas | `sendSignature` | Notifica signatários por email |
| Aguardando assinaturas | Assinada | `confirmSignature` (todos) | Documento ganha efeito jurídico |
| Aguardando assinaturas | Em ajuste | `sendRequestAdjustment` | Signatário rejeitou; volta ao operador |
| Em ajuste | Em criação | (correção do operador) | Ajustar e reenviar |
| Assinada | Em criação | `reopenAccountability` | Permissão alta — quebra integridade da assinatura |

## Norma × Estados — exigências legais

### Lei 13.019/2014 (MROSC)

| Norma | Conteúdo | Aplicação no workflow |
|---|---|---|
| **Art. 63** | Prestação de contas final ao término da execução; admite parcial em parcerias plurianuais | Cada prestação criada deve referenciar período (`mes_inicial`, `mes_final`) e contrato |
| **Art. 64** | Conteúdo do plano de trabalho — referência para análise | Documento da prestação inclui plano de trabalho e relatório |
| **Art. 65** | Plataforma eletrônica — informações públicas | Endpoint público `/prestacao-contas-v2/publico/` |
| **Art. 66** | Análise: regular / regular com ressalva / irregular | **Não vi enumeração desses status** no frontend — gap (esses são estados pós-análise pelo gestor público, não pela OSC) |
| **Art. 71** | Solidariedade do dirigente em caso de dolo/culpa | Trilha de auditoria (assinatura) torna explícita a responsabilidade |

### MP 2.200-2/2001 + Lei 14.063/2020

| Norma | Conteúdo | Aplicação |
|---|---|---|
| MP 2.200-2/2001 | Assinatura ICP-Brasil = presunção de autenticidade | Estado **Assinada** confere efeito jurídico pleno se certificado A1 ICP-Brasil |
| Lei 14.063/2020 art. 4º | Níveis simples/avançada/qualificada | Combinação certificado + PIN posiciona em **avançada** ou **qualificada** |

## Matriz de Rastreabilidade — workflow

| Aspecto | Norma | Implementação OSCpro | Status |
|---|---|---|---|
| Estado **Em edição** com bloqueio de operações pós-fechamento | (boas práticas) | `closePayroll` muda estado | ✓ |
| Reabertura controlada por permissão | (controle interno) | `reopenPayroll` / `reopenAccountability` | ✓ — sem registro visível de motivo |
| Trilha de auditoria de mudanças de estado | LGPD + Lei 13.019/14 | Não há histórico de transições visível no frontend | ⚠️ gap |
| Justificativa obrigatória ao reabrir | (boas práticas) | Sem campo de justificativa | ⚠️ gap |
| Notificação a signatários | (operacional) | Backend dispara notificação ao `sendSignature` | ✓ |
| Verificação pública do estado "Assinada" | Lei 13.019/14 art. 65 | Endpoint público | ✓ |
| Status de análise pelo gestor (regular / ressalva / irregular) | Lei 13.019/14 art. 66 | **Sem campo no OSCpro** — esses status são externos (do gestor público) | ⚠️ pode ser modelado como "Resultado da análise externa" |

## Cuidados didáticos

1. **Estado é proteção** — bloqueia operações fora de hora. Ignorar (forçar reabertura sem motivo) elimina a proteção.
2. **Cada transição é evento auditável** — quem fez, quando, por quê. Mesmo que o sistema não registre tudo, a operação BPO deve manter registro paralelo.
3. **Assinatura digital muda a natureza** — antes da assinatura é rascunho; depois é documento jurídico vinculante.
4. **Reabrir prestação assinada** é exceção rara — implica tornar sem efeito a assinatura anterior. Cuidado.
5. **Pendências não são opcionais** — funcionam como to-do list compartilhada. "Resolvida" deve ter prova (anexo, relato, alteração no documento).

## Cruzamentos

- [`prestacao-mrosc.md`](prestacao-mrosc.md) — base legal MROSC
- [`prestacao-contrato-gestao.md`](prestacao-contrato-gestao.md) — contrato de gestão
- [`../obrigacoes-acessorias/remessa-fenabran-portabilidade.md`](../obrigacoes-acessorias/remessa-fenabran-portabilidade.md) — etapa anterior à finalização
- [`../../03-pessoas-rh/politicas-internas/assinatura-digital-pin.md`](../../03-pessoas-rh/politicas-internas/assinatura-digital-pin.md) — fluxo de assinatura
- [`../../03-pessoas-rh/politicas-internas/papeis-governanca-osc.md`](../../03-pessoas-rh/politicas-internas/papeis-governanca-osc.md) — quem tem permissão para cada transição
- [`../../03-pessoas-rh/folha-encargos/calendario-mensal-folha.md`](../../03-pessoas-rh/folha-encargos/calendario-mensal-folha.md) — calendário

## Riscos e armadilhas

- **Reabrir folha/prestação sem motivo** — quebra a integridade do estado
- **Pendência marcada como "resolvida" sem evidência** — vício formal
- **Assinatura sem segmentação por área** — todos os signatários assinam tudo, mesmo o que não conferiram
- **Não notificar signatários** — atraso e fragilidade
- **Estado externo (análise pelo gestor público)** não modelado — perde rastreabilidade do ciclo completo

## Fontes consultadas

- Lei 13.019/2014 arts. 63-72: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm
- MP 2.200-2/2001: https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm
- Lei 14.063/2020: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm
- ITG 2002 (R1)
- Última verificação web: 2026-05-06
