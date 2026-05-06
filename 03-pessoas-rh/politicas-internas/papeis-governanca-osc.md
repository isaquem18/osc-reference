---
titulo: "Papéis de governança e segregação de funções na OSC"
tipo: traceability-matrix
publico: "Diretoria, conselho fiscal, BPO, contador"
base_legal:
  - "Código Civil arts. 53-69 — Associações e Fundações"
  - "Lei nº 13.019/2014 — MROSC (governança em parcerias)"
  - "Lei Complementar nº 187/2021 — CEBAS (governança específica)"
  - "Lei nº 13.151/2015 — remuneração de dirigentes"
  - "Lei nº 12.846/2013 — Anticorrupção (compliance)"
  - "Lei nº 13.709/2018 — LGPD (governança de dados)"
  - "ITG 2002 (R1) — divulgação em notas explicativas"
sistema_oscpro: "Modelo de papéis em EPermission + matriz Roles × Permissions"
ultima_revisao: "2026-05-06"
tags: [governanca, papeis, segregacao-funcoes, permissoes, traceability-matrix]
---

# Papéis de governança e segregação de funções na OSC

## Síntese executiva

A governança de uma OSC envolve **camadas hierárquicas** definidas em estatuto, em normas externas (LC 187/2021, MROSC) e em sistemas operacionais (como o OSCpro). A operação de folha + prestação de contas é especialmente sensível: **manipula recursos públicos**, **decide sobre pagamentos a terceiros**, **assina documentos com efeito jurídico**.

A boa prática (e, em vários casos, a exigência legal) é **segregação de funções** — quem cadastra não aprova; quem aprova não paga; quem paga não concilia. O OSCpro materializa essa segregação por **matriz de permissões granular**.

## Modelo de papéis no OSCpro

### Papéis padrão (enumeração)

Definidos em [`utils/enums.ts`](../../../4m/osc-web/src/utils/enums.ts:1-7):

| Código | Papel | Escopo típico |
|---|---|---|
| `CONFIGURADOR_OSC` (1) | Administrador-mor da OSC | Configura tudo: usuários, permissões, contratos, municípios |
| `GESTOR_OSC` (2) | Gestor-geral da OSC | Opera todos os contratos da OSC |
| `GESTOR_INSTITUICAO` (3) | Gestor de uma instituição (município) específica | Opera apenas contratos vinculados àquele município |
| `FUNCIONARIO_INSTITUICAO` (4) | Funcionário operacional dentro de uma instituição | Acesso restrito conforme matriz de permissões |

> Esses são **papéis de plataforma** — independentes do papel jurídico do usuário na OSC (presidente, diretor, voluntário, BPO externo).

### Matriz de permissões (features × ações)

Definida em [`PermissoesProps`](../../../4m/osc-web/src/hooks/Roles/types.d.ts:19-30) e [`defaultPermissionList.ts`](../../../4m/osc-web/src/components/PermissionList/defaultPermissionList.ts):

| Feature | Identificador interno | Significado |
|---|---|---|
| Usuários | `usuarios` | Gestão de usuários do sistema |
| Municípios | `municipios` | Cadastro de instituições/municípios |
| Secretarias | `secretarias` | Cadastro de secretarias municipais |
| Contratos | `contratos` | Contratos com municípios |
| Programas (Lotação) | `lotacao` | Programas/centros de custo |
| Prestadores de serviço | `prestadores_servico` | Cadastro PF/PJ/CLT |
| Relatórios | `relatorios` | Relatórios gerenciais |
| Folha | `folha` | Folha de pagamento (RPA e CLT) |
| Prestação de conta | `prestacao_conta` | Prestação de contas com assinatura digital |
| Exportação | `exportacao` | Exportação de relatórios e remessas |
| Funções | `funcoes` (opcional) | Funções/cargos no sistema |

### Granularidade — 4 níveis de ação por feature

Cada feature tem array `boolean[4]`:

| Índice | Significado |
|---|---|
| `[0]` | **Criar / Cadastrar** — pode incluir novo registro |
| `[1]` | **Listar / Visualizar** — pode consultar |
| `[2]` | **Editar** — pode alterar registro existente |
| `[3]` | (4º nível, semântica não clara no frontend — tipicamente "excluir" ou "aprovar") |

> A matriz inicial vem com tudo `false` ([`defaultPermissionList.ts:1-12`](../../../4m/osc-web/src/components/PermissionList/defaultPermissionList.ts)). O Configurador escolhe explicitamente o que cada papel pode fazer.

## Norma × Implementação — exigências de governança

### A. Código Civil (Associações e Fundações)

| Norma | Conteúdo | Implementação OSCpro |
|---|---|---|
| **CC arts. 53-61** (Associações) | Estatuto define órgãos deliberativos, gestores, deveres | Modelo de papéis suporta segregação |
| **CC arts. 62-69** (Fundações) | Velamento do MP; alteração estatutária com aprovação MP em 45 dias (Lei 13.151/15) | Não aplicável diretamente ao sistema (governança jurídica externa) |

### B. MROSC (Lei 13.019/2014)

| Norma | Conteúdo | Implementação OSCpro |
|---|---|---|
| **Art. 33** | Habilitação da OSC — exigência de governança mínima | Estrutura de Roles permite registrar quem é responsável por cada parceria |
| **Art. 42** | Plano de trabalho com responsáveis | Vínculo de usuário a contrato (`stageKey: privateContracts` + `selectedContractID`) |
| **Art. 71** | Solidariedade do dirigente quando comprovado dolo ou culpa | Trilha de auditoria mínima — quem fez o quê, quando |

### C. CEBAS (LC 187/2021)

| Norma | Conteúdo | Implementação OSCpro |
|---|---|---|
| **Art. 3º** | Cláusulas estatutárias de governança | Externo ao sistema |
| **Art. 5º** | Remuneração de dirigentes (com requisitos) | Não há campo "dirigente remunerado" no perfil de usuário — controle externo |
| **Cap. II — Demonstrações contábeis** | Padrão e prazo + auditoria quando exigida | Externo (módulo contábil pleno) |

### D. Anticorrupção (Lei 12.846/2013)

| Norma | Conteúdo | Implementação OSCpro |
|---|---|---|
| **Art. 7º, VIII** | Programas de integridade | Matriz de permissões + segregação contribuem para o pilar **controles internos** |
| **Princípio da responsabilidade objetiva** | PJ responde por atos contra Adm. Pública | Trilha de auditoria de operações sensíveis (pagamentos, prestação de contas) |

### E. LGPD (Lei 13.709/2018)

| Norma | Conteúdo | Implementação OSCpro |
|---|---|---|
| **Art. 41** | Encarregado de proteção de dados (DPO) | Não há perfil "DPO" no sistema — designação externa |
| **Art. 50** | Boas práticas e governança | Matriz de permissões granular = controle de acesso |

## Padrão recomendado de segregação de funções

### Papéis recomendados — exemplo prático para uma OSC do ICP

| Papel sugerido | Permissões em alto nível | Justificativa |
|---|---|---|
| **Diretor administrativo-financeiro** | Tudo, exceto auditoria final | Decisão executiva |
| **Coordenador de DP/RH** | Cadastro e edição em prestadores e folha; sem prestação de contas | Foco operacional |
| **Operador BPO (externo)** | Cadastro em folha, prestadores; **não excluir**; prestação de contas até "criar" e "editar" (não "publicar") | Operação delegada |
| **Contador responsável** | Tudo em folha e prestação; sem cadastro de usuários | Responsabilidade técnica |
| **Auditor/Conselho fiscal** | Apenas leitura (`[0]=false, [1]=true, [2]=false, [3]=false` em todas as features) | Independência |
| **Diretoria executiva (assinante)** | Acesso à prestação para assinar (com PIN); leitura nas demais | Decisão executiva final |

### Princípios

| Princípio | Aplicação |
|---|---|
| **Quem cadastra ≠ quem aprova** | Operador cadastra; coordenador aprova lançamento (validação de valores) |
| **Quem aprova ≠ quem paga** | Aprovação financeira é da diretoria; pagamento é operacional |
| **Quem paga ≠ quem concilia** | Conciliação é do contábil/auditor |
| **Acesso por mínimo necessário** | LGPD princípio da minimização |
| **Trilha de auditoria** | Toda operação relevante registra autor + data |

## Matriz de Rastreabilidade — papéis × ações sensíveis

| Ação no OSCpro | Papel sugerido (criar/aprovar) | Risco se mal segregado |
|---|---|---|
| Criar usuário | Configurador OSC | Acesso indevido |
| Atribuir permissões | Configurador OSC | Esculhambação de matriz |
| Cadastrar contrato | Gestor OSC | Pagamentos para contrato fictício |
| Cadastrar prestador | Operador → Coordenador valida | Beneficiário fraudulento |
| Lançar valores na folha | Operador → Coordenador valida | Pagamento errado |
| Aprovar autorização (lotação) | Gestor responsável | Pagamento sem aprovação documental |
| Fechar folha | Coordenador / Diretor | Lançamentos posteriores impossíveis |
| Reabrir folha | **Apenas papéis altos** | Manipulação após fechamento |
| Gerar remessa FENABRAN | Operador (gera) → Diretor (envia ao banco) | Pagamento desviado |
| Conciliar retorno | Contador / Auditor | Falha não detectada |
| Criar prestação de contas | Coordenador / Contador | Documento incompleto |
| Enviar para assinatura | Coordenador | Documento não revisado |
| Assinar prestação (com PIN) | Diretor / Assinante autorizado | Vinculação jurídica indevida |
| Reabrir prestação | **Papel alto** | Adulteração após publicação |

## Gaps observados no OSCpro

| Item | Gap | Recomendação |
|---|---|---|
| Trilha de auditoria visível ao usuário | Não há **histórico** acessível pelo frontend mostrando "quem fez o quê" | Implementar log auditável e exibição |
| Aprovação em duas etapas para operações sensíveis | Sistema permite ação direta após permissão | Implementar **dual approval** para fechamento de folha e prestação |
| Perfis pré-definidos (templates) | Hoje a matriz é montada manualmente | Templates "Operador BPO", "Diretor", "Auditor" facilitariam onboarding |
| Indicação de DPO (LGPD) | Sem perfil específico | Designação externa — documentar em política interna |

## Cuidados didáticos

1. **Senioridade ≠ acesso total**: o presidente da OSC raramente precisa criar/excluir registros operacionais. Princípio da minimização aplicado.
2. **BPO é operador (LGPD)**: contrato com cláusulas LGPD obrigatórias.
3. **Auditor independente** deve ter perfil **só leitura** — para preservar independência.
4. **Reabrir folha/prestação**: exceção. Logar e exigir justificativa.
5. **Revisão semestral** da matriz de permissões: pessoas mudam de função; permissões precisam acompanhar.

## Cruzamentos

- [`assinatura-digital-pin.md`](assinatura-digital-pin.md) — controle do PIN
- [`01-legislacao/direito-civil/cc-arts-53-69-associacoes-fundacoes.md`](../../01-legislacao/direito-civil/cc-arts-53-69-associacoes-fundacoes.md) — base civil
- [`01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md`](../../01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md) — MROSC
- [`01-legislacao/tributario/lc-187-2021-cebas.md`](../../01-legislacao/tributario/lc-187-2021-cebas.md) — CEBAS art. 5º (remuneração de dirigentes)
- [`01-legislacao/protecao-dados/lei-13709-2018-lgpd.md`](../../01-legislacao/protecao-dados/lei-13709-2018-lgpd.md) — LGPD
- [`01-legislacao/compliance-coaf/lei-9613-1998-coaf.md`](../../01-legislacao/compliance-coaf/lei-9613-1998-coaf.md) — PLD-FT

## Riscos e armadilhas

- **Matriz herdada do "configurador inicial"** sem revisão — todo mundo herda permissão excessiva
- **Função compartilhada** (login compartilhado entre operadores) — invalida a trilha de auditoria
- **Reabertura de folha sem registro de motivo** — janela de manipulação
- **Auditor com poder de edição** — viola independência

## Fontes consultadas

- Código Civil: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
- Lei 13.019/2014: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm
- LC 187/2021: https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp187.htm
- Lei 12.846/2013: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm
- Lei 13.709/2018 (LGPD): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709compilado.htm
- Última verificação web: 2026-05-06
