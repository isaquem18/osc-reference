---
titulo: "Serviços"
tipo: estrategia
status: rascunho
ultima_revisao: "2026-04-29"
---

# Serviços

A oferta é composta por **duas linhas comercializadas** — uma recorrente e uma de implementação — sustentadas por uma **camada tecnológica** e uma **camada de proteção operacional** que não são vendidas como serviços autônomos, mas integram a entrega.

| Linha | Recorrência | Modelo | Status |
|---|---|---|---|
| **L1 — BPO Folha & Compliance Contábil-Fiscal** | Mensal | Contrato anual com renovação tácita | Núcleo da operação |
| **L2 — Implementação / Onboarding** | One-shot | Valor fixo, no início do ciclo | Pré-requisito da L1 |

---

## Linha 1 — BPO Folha & Compliance Contábil-Fiscal

Operação completa da folha mensal, da escala ao pagamento, **a partir das definições contratuais e jurídicas do cliente**, sob responsabilidade técnica contábil registrada no CFC.

### 1.1 Escopo do serviço

#### Cadastros e gestão de profissionais
- Manutenção de cadastros de prestadores autônomos, empregados CLT e prestadores PJ
- Vínculo de cada profissional a contratos, programas e unidades
- Tratamento de admissões, desligamentos, transferências e alterações cadastrais
- Validação periódica de regularidade junto a conselhos profissionais (CRM, COREN, CRO e demais)

#### Folha mensal
- Importação ou lançamento de variáveis (escala, plantão, horas, faltas, adicionais, descontos e gratificações)
- Cálculo de proventos, descontos, encargos patronais e retenções
- Rateio proporcional de salário e encargos por contrato, programa e unidade
- Geração de holerite (CLT) e RPA (autônomos) em lote
- Conferência interna por dupla checagem antes do fechamento

#### Pagamento
- Geração de remessa bancária no padrão FENABRAN, multi-banco
- Conciliação automatizada do retorno bancário
- Tratamento de pagamentos rejeitados, em portabilidade ou em divergência

#### Obrigações acessórias mensais
- eSocial — eventos não-periódicos e periódicos aplicáveis
- EFD-Reinf
- DCTFWeb (vinculada à apuração do eSocial e EFD-Reinf)
- FGTS Digital
- Apuração e geração de DARF e GPS conforme regime aplicável (com ou sem CEBAS)

#### Demonstrativos e prestação de contas
- Demonstrativo mensal por contrato/parceria, com identificação granular de profissionais, unidades, rubricas e encargos proporcionais
- Pacote pronto para anexar à prestação de contas no formato exigido por cada parceria (MROSC, contrato de gestão, termo de parceria)
- Provisões mensais (13º, férias, rescisão) com rastreabilidade contábil
- Relatório executivo de fechamento (resumo, divergências tratadas, alertas de observabilidade)

#### Suporte e atendimento
- Canal dedicado para a equipe interna do cliente (tickets, e-mail, telefone)
- SLA de resposta para dúvidas operacionais
- Reuniões periódicas de revisão (cadência a contratualizar)
- Documentação operacional específica do cliente, mantida atualizada

#### Apoio em fiscalizações de natureza contábil-fiscal
- Resposta a diligências de TCE, TCM, MP estadual e controle interno municipal nos pontos cobertos pela operação
- Geração de evidências auditáveis a partir do histórico do sistema (rastreabilidade granular)

### 1.2 Entregáveis mensais

- Folha fechada com holerites/RPAs gerados e disponibilizados ao colaborador
- Remessa bancária transmitida e conciliada
- Eventos eSocial transmitidos e protocolados
- DCTFWeb confessada e protocolada
- FGTS Digital recolhido
- EFD-Reinf transmitida
- Demonstrativo por contrato/parceria pronto para prestação de contas
- Relatório executivo de fechamento entregue à diretoria

### 1.3 Pré-requisitos do cliente

- Contratos públicos vigentes e seus planos de trabalho disponibilizados
- Cadastros base de profissionais (importáveis ou em planilha)
- Acesso a certificados digitais necessários (eSocial, DCTFWeb, EFD-Reinf)
- Definição clara de regime de contratação por colaborador, com pareceres jurídicos arquivados quando aplicáveis
- Contas bancárias por parceria com movimentação habilitada
- Indicação formal de interlocutor único na OSC

### 1.4 O que **não** está incluso

- Decisão sobre regime de contratação (RPA, PJ ou CLT) — atribuição do cliente e de seu assessoramento jurídico
- Pareceres jurídicos de qualquer natureza
- Defesa em ações trabalhistas individuais ou coletivas
- Defesa em fiscalizações de natureza estritamente trabalhista (MPT)
- Negociação coletiva (ACT, CCT)
- Auditoria contábil independente
- Captação de recursos
- Contabilidade geral da OSC além do escopo de folha (balanço, DRE, demonstrações completas)

> Itens fora do escopo podem ser endereçados via **rede de parceiros jurídicos e auditores** mantida pela operação, com encaminhamento e acompanhamento — sem que a operação assuma a execução ou a responsabilidade técnica da matéria correspondente.

### 1.5 SLAs indicativos (a contratualizar caso a caso)

| Indicador | Faixa indicativa |
|---|---|
| Prazo de fechamento da folha mensal | Até o dia útil acordado no calendário do cliente, dentro da janela legal |
| Tempo de resposta para dúvida operacional padrão | 1 dia útil |
| Tempo de resposta para dúvida operacional urgente | 4 horas em horário comercial |
| Tempo de resposta para fiscalização (escopo coberto) | 1 dia útil para acusar recebimento; prazo da resposta substantiva conforme demandante |
| Disponibilidade da plataforma | Objetivo de 99,5% mensal |
| Cadência de reuniões de revisão | Mensal padrão; ad-hoc por demanda |

### 1.6 Modelo de contratação e preço

| Componente | Lógica | Recorrência |
|---|---|---|
| Mensalidade base | Custo fixo de manter o cliente ativo (operação, plataforma, contador responsável) | Mensal |
| Por colaborador ativo | Reflete volume real de processamento | Mensal |
| Por contrato/parceria gerido | Reflete complexidade de rateio e prestação de contas | Mensal |
| Reajuste | Anual, indexado a índice de inflação acordado | Anual |

Faixas de valor são calibradas com os primeiros pilotos. Como ordem de grandeza, o valor mensal tende a representar **menos de 0,5% do valor do contrato da OSC com o município**.

---

## Linha 2 — Implementação / Onboarding

Migração estruturada da OSC para a operação BPO. **Pré-requisito** para entrada na Linha 1.

### 2.1 Escopo do serviço

#### Diagnóstico inicial
- Levantamento de dados, contratos vigentes e regimes de contratação utilizados
- Mapeamento de unidades, programas e lotações
- Inventário de obrigações acessórias atuais e status de regularidade
- Análise de gaps (registros, documentação, configurações)

#### Configuração da plataforma
- Configuração da plataforma para a realidade do cliente (parametrização de regime, alíquotas, rubricas)
- Carga inicial de cadastros de profissionais
- Mapeamento de plano de contas e centros de custo
- Configuração de rateio por contrato/programa/unidade
- Definição de fluxo de autorização de pagamento

#### Operação em paralelo
- 1 a 2 ciclos completos de folha operados em paralelo à operação atual do cliente
- Reconciliação de divergências, lote a lote
- Validação cruzada com a operação anterior antes do aceite formal

#### Treinamento
- Equipe interna de DP/RH da OSC
- Equipe financeira/contábil
- Diretoria (visão executiva)

#### Documentação
- Manual operacional específico do cliente
- Calendário operacional do ciclo mensal
- Procedimento de comunicação e escalonamento
- Mapa de responsabilidades entre cliente e operação

### 2.2 Duração típica

60 a 120 dias, conforme porte do cliente, número de contratos vigentes e qualidade dos cadastros de origem.

### 2.3 Entregáveis

- Plataforma configurada e validada
- Cadastros migrados, validados e aceitos
- Operação em modo regular após termo de aceite assinado
- Documentação entregue
- Equipe do cliente treinada

### 2.4 Modelo de contratação e preço

Valor fixo definido no início do ciclo, em função do porte (número de colaboradores e contratos), com pagamento parcelado em **gateways de aceite** (diagnóstico → configuração → operação em paralelo → entrega final).

---

## Camada tecnológica (transversal às duas linhas)

A operação é executada sobre **plataforma web proprietária**, em uso operacional. Não é comercializada separadamente nesta fase. Capacidades atuais, em evolução, foram detalhadas na proposta de valor (seção 4.3).

A camada de **inteligência artificial / RAG** sobre legislação curada, jurisprudência e contratos do cliente é desenvolvida em paralelo à expansão funcional da plataforma e será introduzida em ondas — primeiro como copiloto interno da operação, posteriormente como copiloto disponível ao cliente.

---

## Camada de proteção operacional (transversal, não comercializada)

Os mecanismos de proteção descritos na proposta de valor (seção 4.4) — política interna de "vermelhos", alerta de observabilidade, rede de parceiros jurídicos e cláusula contratual de não-decisão jurídica — integram a entrega e não constituem serviço autônomo.

---

## Resumo comparativo

| Aspecto | L1 — BPO Folha | L2 — Implementação |
|---|---|---|
| Recorrência | Mensal | One-shot |
| Duração | Indeterminada (renovação tácita anual) | 60 a 120 dias |
| Pré-requisito | Implementação concluída | Contrato comercial assinado |
| Modelo de preço | Mensalidade base + colaborador + contrato | Valor fixo por gateways |
| Responsável técnico | Contador habilitado no CRC | Contador habilitado no CRC |
| Plataforma | Em operação contínua | Configurada e validada |
| Cancelamento | Aviso prévio contratual | Conclusão por gateways |

---

> **Status do documento**: rascunho v1. SLAs específicos, faixas de preço definitivas, calendário-padrão de operação e procedimentos de escalonamento serão refinados após calibração com os primeiros pilotos e formalizados em **Anexo de Nível de Serviço** dos contratos.
