---
titulo: "Assinatura digital, PIN e certificado — política e implementação"
tipo: traceability-matrix
publico: "Diretoria, contador, BPO, equipe de TI"
base_legal:
  - "MP nº 2.200-2/2001 — ICP-Brasil (assinatura digital com efeito jurídico)"
  - "Lei nº 14.063/2020 — assinaturas eletrônicas em interações com ente público"
  - "Decreto nº 10.543/2020 — padrões de assinatura eletrônica para Adm. Pública"
  - "Lei nº 13.709/2018 — LGPD (proteção dos dados de identificação e biometria)"
  - "Lei nº 13.019/2014 — MROSC (assinatura de prestação de contas)"
  - "ITI — normas técnicas ICP-Brasil"
sistema_oscpro: "Fluxo: certificado A1 → PIN pessoal → segmentação por área no PDF → assinatura"
ultima_revisao: "2026-05-06"
tags: [assinatura-digital, pin, certificado-a1, icp-brasil, traceability-matrix]
---

# Assinatura digital, PIN e certificado

## Síntese executiva

A **prestação de contas** de uma OSC (especialmente sob MROSC ou contrato de gestão) precisa ser assinada por dirigentes com **efeito jurídico vinculante**. O OSCpro implementa um **fluxo proprietário** combinando:

1. **Certificado digital** (tipo A1, arquivo `.pfx`) carregado pelo usuário com senha
2. **PIN pessoal** com 4-6 dígitos para confirmar cada operação de assinatura
3. **Segmentação por área** no PDF — define que cada assinante assina **partes específicas** do documento
4. **Registro de assinaturas** com data, hora, IP e código do certificado

Esta peça mapeia esse fluxo às normas brasileiras de assinatura eletrônica e traça as condições de **validade jurídica**.

## Quadro normativo brasileiro

### Hierarquia das assinaturas eletrônicas

A **Lei 14.063/2020** (válida para interações com ente público) classifica em **3 níveis**:

| Tipo | Lei 14.063 art. 4º | Quando exige |
|---|---|---|
| **Simples** | Identificação por nome + ato (ex.: clique em "concordo") | Atos de baixo impacto |
| **Avançada** | Vínculo unívoco com signatário + detecção de alteração | Atos de impacto moderado |
| **Qualificada** | Certificado **ICP-Brasil** | Atos com presunção legal de autenticidade plena (MP 2.200-2/2001) |

> A **assinatura qualificada** é a única com presunção de autenticidade equivalente à manuscrita firmada com reconhecimento de firma. As demais têm validade, mas precisam de prova adicional em caso de questionamento.

### Norma que dá lastro jurídico

| Norma | Conteúdo |
|---|---|
| **MP 2.200-2/2001** | Institui ICP-Brasil; assinatura com certificado emitido por AC credenciada tem **presunção de veracidade** em relação aos signatários |
| **Lei 14.063/2020** | Disciplina assinatura eletrônica em atos com ente público |
| **Decreto 10.543/2020** | Detalha padrões para Adm. Pública |
| **CC art. 219** | Declarações constantes de documento particular escrito assinado presumem-se verdadeiras em relação ao signatário |
| **CPC art. 411** | Validade probatória do documento eletrônico |

## Implementação no OSCpro — fluxo

### Etapa 1 — Cadastro do certificado

| Item | Norma | OSCpro |
|---|---|---|
| Tipo de certificado | ICP-Brasil A1 (arquivo `.pfx` válido por 1 ano) | Upload via [`certificateUpload`](../../../4m/osc-web/src/hooks/Authentication/index.ts:182-201) |
| Proteção do certificado | Boas práticas (senha forte) | Senha obrigatória no upload |
| Vinculação ao usuário | (interno) | `id_osc` + dados do usuário |
| Armazenamento | LGPD art. 46 (segurança) | Armazenamento via S3 (operação criptografada em trânsito); chave do certificado fica no backend |

### Etapa 2 — Cadastro do PIN pessoal

| Item | Norma | OSCpro |
|---|---|---|
| Definição do PIN | Boas práticas | [`updatePin`](../../../4m/osc-web/src/hooks/Authentication/index.ts:203-217) |
| Dados do PIN | (cadastrais) | `pin`, `nome_completo`, `cpf`, `expiracao` |
| CPF normalizado | (anti-fraude) | Removido formato no envio (`replace(/\D/g, '')`) |
| Expiração | (boas práticas) | Campo `expiracao` — força renovação periódica |

### Etapa 3 — Segmentação por área no PDF

| Item | OSCpro |
|---|---|
| Coordenadas da área | `pagina`, `x_inicio`, `x_final`, `y_inicio`, `y_final`, `height`, `width` |
| Assinante atribuído | `id_usuario` |
| Endpoint | [`endpoints.accountability.segment.create`](../../../4m/osc-web/src/contexts/Api/settings.ts) |
| Função | Atribuir **uma área específica** do documento a um assinante — modela "Diretor X assina apenas a folha Y; Conselheiro Z assina apenas a página W" |

### Etapa 4 — Envio para assinatura

| Item | OSCpro |
|---|---|
| Endpoint | [`endpoints.accountability.sendSignature`](../../../4m/osc-web/src/contexts/Api/settings.ts) |
| Notificação | Backend dispara para os assinantes vinculados |
| Estado da prestação | Muda para "Aguardando assinaturas" |

### Etapa 5 — Confirmação da assinatura (com PIN)

| Item | OSCpro |
|---|---|
| Endpoint | [`endpoints.accountability.confirmSignature`](../../../4m/osc-web/src/contexts/Api/settings.ts) |
| Payload | `{ id_prestacao, pin }` |
| Backend | Valida PIN; combina com certificado; produz assinatura digital sobre a área do PDF |

### Etapa 6 — Rejeição e solicitação de ajuste

| Item | OSCpro |
|---|---|
| Endpoint | [`endpoints.accountability.sendRequestAdjustment`](../../../4m/osc-web/src/contexts/Api/settings.ts) |
| Payload | `{ id_prestacao, email, descricao }` |
| Função | Em vez de assinar, signatário rejeita com justificativa |

### Etapa 7 — Verificação pública

| Item | OSCpro |
|---|---|
| Endpoint | [`endpoints.accountability.detailPublic`](../../../4m/osc-web/src/contexts/Api/settings.ts) `/prestacao-contas-v2/publico/` |
| Função | Permite verificação pública da prestação assinada (transparência — Lei 13.019/14 art. 65) |
| Dados expostos | `municipio`, `setor`, `contrato`, `mes_inicial`, `mes_final`, `arquivo`, `assinaturas[]` |

## Matriz de Rastreabilidade

| Exigência | Norma | Implementação OSCpro | Classificação Lei 14.063 |
|---|---|---|---|
| Identificação do signatário | MP 2.200-2/2001 + LGPD | Vinculação a usuário cadastrado + PIN com nome completo + CPF | **Avançada** |
| Vínculo com certificado ICP-Brasil | MP 2.200-2/2001 | Upload de A1 vinculado ao usuário | Pode atingir **Qualificada** se A1 for ICP-Brasil válido |
| Detecção de alteração | Lei 14.063/2020 art. 4º, II | Hash + assinatura sobre área do PDF | **Avançada** |
| Não-repúdio | (boas práticas) | PIN pessoal + log de tentativas | **Avançada** |
| Carimbo de tempo | Decreto 10.543/2020 | `data_hora` registrada | Aceitável |
| Trilha de auditoria | LGPD + Lei 13.019/14 | `assinaturas[]` com `id_assinatura`, `assinante`, `data_hora`, `codigo_certificado` | ✓ |
| Verificação pública | Lei 13.019/14 art. 65 | Endpoint `/publico/` com `assinaturas[]` (incluindo `codigo_certificado`) | ✓ |

> **Conclusão**: o fluxo do OSCpro **atinge nível "Avançada"** (Lei 14.063 art. 4º, II) por padrão. **Atinge "Qualificada"** quando o certificado carregado é **A1 ICP-Brasil válido**. A diferença é importante: prestação de contas a ente público pode demandar a forma qualificada.

## Cuidados didáticos

1. **Certificado A1 vence em 1 ano** — calendário de renovação é responsabilidade do dirigente. Cadastrar lembrete antes do vencimento.
2. **PIN não pode ser compartilhado** — é equivalente à assinatura manual. Compartilhar = perda de validade jurídica.
3. **Segmentação por área** não é só estético — é juridicamente importante: um signatário só responde pelo que assinou.
4. **Verificação pública** é **direito do cidadão** (Lei 13.019/14 + Lei de Acesso à Informação 12.527/2011).
5. **Rejeição com motivo** (request adjustment) é parte do fluxo legítimo — preserva integridade do documento.

## Risco e mitigação — perda do PIN

| Cenário | Risco | Mitigação |
|---|---|---|
| Diretor esquece PIN | Bloqueio de prestação | Fluxo de redefinição (verificar se existe `updatePin` permite recuperação) |
| PIN comprometido | Assinatura indevida | Trocar PIN imediatamente + revisar últimas operações |
| Certificado A1 vazado | Falsificação possível | Revogar via AC emissora + reemitir + re-upload no sistema |
| Diretor desligado mantém PIN | Risco persistente | Procedimento de offboarding — desativar usuário + invalidar PIN |

## Política recomendada

```
1. Cadastro do certificado:
   - Apenas o próprio usuário faz upload (não delegado)
   - Senha do A1 não armazenada localmente
   - Lembrete 30 dias antes do vencimento

2. PIN pessoal:
   - Mínimo 4 dígitos (verificar se sistema impõe);
   - Não-trivial (não usar 0000, 1234, ano de nascimento)
   - Trocar a cada N meses (definir política)
   - Nunca compartilhar

3. Assinatura:
   - Conferir conteúdo antes de digitar PIN
   - Revisar área atribuída (segmentação)
   - Em caso de erro, usar Request Adjustment, não assinar
   - Validar verificação pública após assinatura

4. Offboarding:
   - Desligar usuário primeiro no sistema
   - Solicitar revogação de A1 emitido em nome do dirigente
   - Auditar últimas operações
```

## Cruzamentos

- [`papeis-governanca-osc.md`](papeis-governanca-osc.md) — quem pode assinar
- [`01-legislacao/protecao-dados/lei-13709-2018-lgpd.md`](../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md) — proteção dos dados do PIN/A1
- [`01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md`](../../01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md) — exigência de prestação de contas
- [`02-contabilidade/prestacao-de-contas/`](../../02-contabilidade/prestacao-de-contas/) — fluxo da prestação

## Riscos e armadilhas

- **Certificado expirado** assinando documento — assinatura inválida
- **PIN compartilhado** — quebra do não-repúdio
- **Sem segmentação por área** — todos os signatários "assinam tudo", inclusive o que não conferiram
- **Verificação pública não habilitada** — viola transparência (Lei 13.019/14 art. 65)
- **Rejeitar sem motivo claro** — fragilidade probatória futura

## Fontes consultadas

- MP 2.200-2/2001: https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm
- Lei 14.063/2020: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm
- Decreto 10.543/2020: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10543.htm
- ITI — Instituto Nacional de Tecnologia da Informação: https://www.gov.br/iti/pt-br
- Última verificação web: 2026-05-06
