---
titulo: "Plano de contas detalhado para OSC-saúde — Modelo de referência"
tipo: modelo-documento
publico: "Contador da OSC, equipe contábil, BPO contábil"
base_legal:
  - "ITG 2002 (R1) — Resolução CFC 1.409/2012, atualizada pela NBC RES 29/2024"
  - "NBC TG 26 — Apresentação das Demonstrações"
  - "NBC TG 07 (R2) — Subvenção"
  - "NBC TG 25 — Provisões"
  - "NBC TG 27 — Imobilizado"
  - "NBC TG 16 — Estoques"
  - "Lei 13.019/2014 — MROSC"
ultima_revisao: "2026-05-06"
tags: [plano-de-contas, modelo, detalhado, contas-contabeis, terceiro-setor]
---

# Plano de contas detalhado — modelo de referência

## Como adaptar

Este é um **modelo de referência** com cerca de 250 contas, organizado em 6 grupos. Ao usar:

1. **Verifique o ERP**: muitos ERPs têm plano-base — adaptar este modelo a ele
2. **Ajuste a granularidade**: pequenas OSCs podem agrupar contas; OSCs grandes podem desdobrar mais
3. **Codifique no padrão do cliente**: este modelo usa numeração de 7 dígitos (X.X.X.XX.XX) — pode ser ajustada
4. **Reflita a realidade**: contas sem movimento previsível devem ser removidas para não poluir; contas com alto movimento devem ser desdobradas
5. **Atribua atributos paralelos**: cada conta deve receber, na cadastração do ERP, atributos de **dedutibilidade**, **natureza tributária** (deduz da base de cálculo? gera retenção?), **centro de custo padrão** e **rubrica eSocial** quando aplicável

> A leitura recomendada antes desta é [`modelo-conceitual.md`](modelo-conceitual.md), que estabelece os princípios estruturantes.

---

## 1 — ATIVO

### 1.1 — Ativo Circulante

#### 1.1.1 — Caixa e Equivalentes de Caixa

| Código | Conta | Observações |
|---|---|---|
| 1.1.1.01.01 | Caixa | Pequeno valor; controle por boletim |
| 1.1.1.02.01 | Bancos — Conta Movimento Geral | Conta operacional sem vinculação de parceria |
| 1.1.1.02.02 | Bancos — Conta Específica Contrato de Gestão CG-XXXX | **Uma conta por parceria** (Lei 13.019/2014, art. 51) |
| 1.1.1.02.03 | Bancos — Conta Específica Termo de Fomento TF-XXXX | Idem |
| 1.1.1.02.04 | Bancos — Conta Específica Termo de Colaboração TC-XXXX | Idem |
| 1.1.1.03.01 | Aplicações Financeiras de Liquidez Imediata | CDB, fundo DI, etc. |
| 1.1.1.03.02 | Aplicações Financeiras Vinculadas a Parcerias | Saldo não executado aplicado em RF, conforme exigência |

#### 1.1.2 — Contas a Receber

| Código | Conta | Observações |
|---|---|---|
| 1.1.2.01.01 | Repasses a Receber — Contrato de Gestão | Parcelas vencidas e não recebidas |
| 1.1.2.01.02 | Repasses a Receber — Termos MROSC | Idem |
| 1.1.2.02.01 | Recebíveis de Convênios SUS | Produção entregue, fatura aprovada, aguardando pagamento |
| 1.1.2.03.01 | Doações a Receber | Doações comprometidas formalmente |
| 1.1.2.04.01 | Outras Contas a Receber | Itens diversos |
| 1.1.2.05.01 | (-) Perdas Estimadas em Créditos de Liquidação Duvidosa | Conta redutora |

#### 1.1.3 — Estoques

Mensuração: NBC TG 16. Método: PEPS ou Custo Médio.

| Código | Conta | Observações |
|---|---|---|
| 1.1.3.01.01 | Medicamentos | Por unidade física: subdividir por almoxarifado |
| 1.1.3.01.02 | Materiais Médico-Hospitalares | |
| 1.1.3.01.03 | Materiais de Laboratório | |
| 1.1.3.02.01 | Materiais de Limpeza e Higiene | Consumo administrativo |
| 1.1.3.02.02 | Materiais de Escritório | |
| 1.1.3.03.01 | Próteses, Órteses e Materiais Especiais (OPME) | Alto valor — controle individual |
| 1.1.3.04.01 | Estoques em Trânsito | Adquirido, ainda não recebido |
| 1.1.3.05.01 | (-) Perdas Estimadas em Estoques | Conta redutora (vencimentos, avarias) |

#### 1.1.4 — Outros Ativos Circulantes

| Código | Conta | Observações |
|---|---|---|
| 1.1.4.01.01 | Adiantamentos a Fornecedores | |
| 1.1.4.01.02 | Adiantamentos a Empregados | |
| 1.1.4.02.01 | Despesas Antecipadas — Seguros | |
| 1.1.4.02.02 | Despesas Antecipadas — Aluguéis | |
| 1.1.4.02.03 | Despesas Antecipadas — Outros | |
| 1.1.4.03.01 | Tributos a Recuperar | PIS/COFINS retido, INSS retido, etc. |
| 1.1.4.03.02 | IRRF a Recuperar | Retido em aplicações financeiras |
| 1.1.4.04.01 | Depósitos Judiciais — CP | Ações trabalhistas, etc. |

### 1.2 — Ativo Não Circulante

#### 1.2.1 — Realizável a Longo Prazo

| Código | Conta | Observações |
|---|---|---|
| 1.2.1.01.01 | Depósitos Judiciais — LP | |
| 1.2.1.02.01 | Tributos a Recuperar — LP | |
| 1.2.1.03.01 | Outros Realizáveis a LP | |

#### 1.2.2 — Investimentos

| Código | Conta | Observações |
|---|---|---|
| 1.2.2.01.01 | Participações em Outras Entidades | Raro em OSC |
| 1.2.2.02.01 | Investimentos em Fundo Patrimonial | Endowment, se houver |

#### 1.2.3 — Imobilizado (NBC TG 27)

| Código | Conta | Observações |
|---|---|---|
| 1.2.3.01.01 | Terrenos | Não deprecia |
| 1.2.3.01.02 | Edificações | Vida útil 25-50 anos |
| 1.2.3.01.03 | (-) Depreciação Acumulada — Edificações | Conta redutora |
| 1.2.3.02.01 | Veículos | Vida útil 5-10 anos |
| 1.2.3.02.02 | (-) Depreciação Acumulada — Veículos | |
| 1.2.3.03.01 | Equipamentos Médico-Hospitalares | Vida útil 5-10 anos |
| 1.2.3.03.02 | (-) Depreciação Acumulada — Equip. Médicos | |
| 1.2.3.04.01 | Móveis e Utensílios | Vida útil 10 anos |
| 1.2.3.04.02 | (-) Depreciação Acumulada — Móveis | |
| 1.2.3.05.01 | Equipamentos de Informática | Vida útil 3-5 anos |
| 1.2.3.05.02 | (-) Depreciação Acumulada — Informática | |
| 1.2.3.06.01 | Instalações | Vida útil 10-20 anos |
| 1.2.3.06.02 | (-) Depreciação Acumulada — Instalações | |
| 1.2.3.07.01 | Benfeitorias em Imóveis de Terceiros | Depreciação pela vigência da cessão |
| 1.2.3.07.02 | (-) Amortização Acumulada — Benfeitorias | |
| 1.2.3.08.01 | Imobilizado em Andamento | Obras e instalações em construção |

> **Atenção**: bens **cedidos pelo poder público** para uso (cessão de uso, comodato) **não vão no imobilizado**. Divulgação obrigatória em notas explicativas.

#### 1.2.4 — Intangível (NBC TG 04)

| Código | Conta | Observações |
|---|---|---|
| 1.2.4.01.01 | Software — Licenças Adquiridas | Vida útil 5 anos |
| 1.2.4.01.02 | (-) Amortização Acumulada — Software | |
| 1.2.4.02.01 | Direitos de Uso e Licenças | Por prazo contratual |
| 1.2.4.02.02 | (-) Amortização Acumulada — Direitos de Uso | |
| 1.2.4.03.01 | Marcas e Patentes | |
| 1.2.4.03.02 | (-) Amortização Acumulada — Marcas | Quando vida útil definida |

> **Atenção**: SaaS (assinatura mensal) **não é intangível**, é despesa do período.

---

## 2 — PASSIVO

### 2.1 — Passivo Circulante

#### 2.1.1 — Fornecedores

| Código | Conta | Observações |
|---|---|---|
| 2.1.1.01.01 | Fornecedores Nacionais — Materiais | |
| 2.1.1.01.02 | Fornecedores Nacionais — Serviços | |
| 2.1.1.01.03 | Fornecedores Nacionais — Imobilizado | |
| 2.1.1.02.01 | Fornecedores PJ — Saúde Assistencial | Médicos PJ, clínicas terceirizadas |

#### 2.1.2 — Obrigações Trabalhistas

| Código | Conta | Observações |
|---|---|---|
| 2.1.2.01.01 | Salários a Pagar | |
| 2.1.2.01.02 | Pró-labore a Pagar | Dirigente remunerado, se aplicável |
| 2.1.2.02.01 | Provisão para Férias e 1/3 Constitucional | NBC TG 25 |
| 2.1.2.02.02 | Provisão para 13º Salário | |
| 2.1.2.03.01 | Provisão para FGTS sobre Férias | |
| 2.1.2.03.02 | Provisão para FGTS sobre 13º | |
| 2.1.2.04.01 | Provisão para INSS sobre Férias | **Zero se CEBAS**; 20% se sem CEBAS |
| 2.1.2.04.02 | Provisão para INSS sobre 13º | Idem |
| 2.1.2.04.03 | Provisão para SAT/RAT sobre Férias e 13º | Zero se CEBAS |
| 2.1.2.04.04 | Provisão para Terceiros (Sistema S) sobre Férias e 13º | Zero se CEBAS |
| 2.1.2.05.01 | Outras Obrigações Trabalhistas | Diaristas, freelancers (RPA), bonificações |

#### 2.1.3 — Obrigações Tributárias

| Código | Conta | Observações |
|---|---|---|
| 2.1.3.01.01 | INSS a Recolher — Empregado (descontado) | Sempre devido |
| 2.1.3.01.02 | INSS a Recolher — Patronal | Zero se CEBAS |
| 2.1.3.01.03 | SAT/RAT a Recolher | Zero se CEBAS |
| 2.1.3.01.04 | Terceiros (Sistema S) a Recolher | Zero se CEBAS |
| 2.1.3.02.01 | FGTS a Recolher | Sempre devido |
| 2.1.3.03.01 | IRRF a Recolher — Empregados | |
| 2.1.3.03.02 | IRRF a Recolher — Pessoa Física Autônoma | RPA |
| 2.1.3.03.03 | IRRF a Recolher — Pessoa Jurídica | Quando aplicável |
| 2.1.3.04.01 | PIS/COFINS Retidos a Recolher | |
| 2.1.3.04.02 | CSLL Retida a Recolher | |
| 2.1.3.04.03 | ISS Retido a Recolher | |
| 2.1.3.05.01 | INSS Retido de Cooperativas e Autônomos a Recolher | |

> **Imunidade tributária**: a OSC certificada CEBAS é **imune** de INSS patronal, SAT/RAT e Sistema S — provisão e recolhimento dessas contas devem ser zero. Conta permanece no plano para casos de eventual perda da certificação.

#### 2.1.4 — Obrigações Sociais

| Código | Conta | Observações |
|---|---|---|
| 2.1.4.01.01 | Pensões Alimentícias a Pagar | Descontadas em folha |
| 2.1.4.02.01 | Convênios Médicos a Pagar | |
| 2.1.4.03.01 | Sindicato a Recolher | Contribuição confederativa, mensalidades |
| 2.1.4.04.01 | Vale-Transporte a Repassar | Saldo não usado |

#### 2.1.5 — Provisões (NBC TG 25)

| Código | Conta | Observações |
|---|---|---|
| 2.1.5.01.01 | Provisão para Contingências Trabalhistas — CP | Ações com decisão prevista em até 12 meses |
| 2.1.5.02.01 | Provisão para Contingências Tributárias — CP | |
| 2.1.5.03.01 | Provisão para Contingências Cíveis — CP | |
| 2.1.5.04.01 | Outras Provisões — CP | |

#### 2.1.6 — Recursos de Parcerias a Executar

| Código | Conta | Observações |
|---|---|---|
| 2.1.6.01.01 | Recursos de Contrato de Gestão a Executar | Receita diferida — saldo não executado |
| 2.1.6.02.01 | Recursos de Termo de Fomento a Executar | |
| 2.1.6.03.01 | Recursos de Termo de Colaboração a Executar | |
| 2.1.6.04.01 | Recursos de Termo de Parceria a Executar | OSCIP |
| 2.1.6.05.01 | Recursos de Convênios a Executar | |
| 2.1.6.06.01 | Recursos de Doações Restritas a Executar | Doações com finalidade específica |

#### 2.1.7 — Outras Obrigações Circulantes

| Código | Conta | Observações |
|---|---|---|
| 2.1.7.01.01 | Empréstimos e Financiamentos — CP | Parcela do exercício seguinte |
| 2.1.7.02.01 | Adiantamentos de Clientes/Convênios | |
| 2.1.7.03.01 | Outras Contas a Pagar | |

### 2.2 — Passivo Não Circulante

| Código | Conta | Observações |
|---|---|---|
| 2.2.1.01.01 | Empréstimos e Financiamentos — LP | Parcelas após 12 meses |
| 2.2.2.01.01 | Provisão para Contingências Trabalhistas — LP | |
| 2.2.2.02.01 | Provisão para Contingências Tributárias — LP | |
| 2.2.2.03.01 | Provisão para Contingências Cíveis — LP | |
| 2.2.3.01.01 | Outras Obrigações de LP | |

---

## 3 — PATRIMÔNIO SOCIAL (PS)

> Nomenclatura conforme ITG 2002 (R1) item 9 — substitui "Patrimônio Líquido".

| Código | Conta | Observações |
|---|---|---|
| 3.1.1.01.01 | Patrimônio Social Inicial | Constituição da OSC |
| 3.1.1.02.01 | Patrimônio Social — Incorporações | Aumentos posteriores |
| 3.2.1.01.01 | Reserva de Reavaliação | Quando método de reavaliação adotado |
| 3.2.1.02.01 | Outras Reservas Estatutárias | Conforme estatuto |
| 3.3.1.01.01 | Recursos com Restrição Temporária — Contrato de Gestão | Por parceria |
| 3.3.1.02.01 | Recursos com Restrição Temporária — Termo de Fomento | |
| 3.3.1.03.01 | Recursos com Restrição Temporária — Doações Vinculadas | |
| 3.4.1.01.01 | Fundo Patrimonial — Restrição Permanente | Endowment, se houver |
| 3.5.1.01.01 | Superávits / Déficits Acumulados | Saldo de exercícios anteriores |
| 3.6.1.01.01 | Superávit / Déficit do Exercício | Conta de transição, zerada no encerramento |

---

## 4 — RECEITAS

### 4.1 — Receitas Operacionais Sem Restrição

| Código | Conta | Observações |
|---|---|---|
| 4.1.1.01.01 | Doações de Pessoas Físicas | Sem destinação específica |
| 4.1.1.02.01 | Doações de Pessoas Jurídicas — Privadas | |
| 4.1.1.03.01 | Receitas de Eventos | Quando livres de destinação |
| 4.1.1.04.01 | Receitas de Mensalidades de Associados | Quando aplicável |
| 4.1.1.05.01 | Outras Receitas Sem Restrição | |

### 4.2 — Receitas Operacionais Com Restrição Temporária

| Código | Conta | Observações |
|---|---|---|
| 4.2.1.01.01 | Doações Vinculadas — PJ | Doação com destinação específica |
| 4.2.1.02.01 | Doações Vinculadas — PF | |
| 4.2.1.03.01 | Patrocínios Restritos | |

### 4.3 — Receitas com Recursos de Parcerias Públicas (NBC TG 07 — reconhecidas conforme execução)

| Código | Conta | Observações |
|---|---|---|
| 4.3.1.01.01 | Receita de Contrato de Gestão | Reconhecida pela execução |
| 4.3.1.02.01 | Receita de Termo de Fomento | |
| 4.3.1.03.01 | Receita de Termo de Colaboração | |
| 4.3.1.04.01 | Receita de Termo de Parceria | OSCIP |
| 4.3.1.05.01 | Receita de Convênios SUS — Produção | Faturamento por procedimento |
| 4.3.1.06.01 | Receita de Emendas Parlamentares | Quando aplicável |

### 4.4 — Receitas Financeiras

| Código | Conta | Observações |
|---|---|---|
| 4.4.1.01.01 | Rendimentos de Aplicações Financeiras — Conta Geral | |
| 4.4.1.02.01 | Rendimentos de Aplicações — Vinculados a Parcerias | Geralmente devolvem ao recurso da parceria |
| 4.4.1.03.01 | Descontos Obtidos | |
| 4.4.1.04.01 | Variação Cambial Ativa | Raro |

### 4.5 — Outras Receitas

| Código | Conta | Observações |
|---|---|---|
| 4.5.1.01.01 | Recuperação de Despesas | |
| 4.5.1.02.01 | Reversão de Provisões | |
| 4.5.1.03.01 | Ganhos na Alienação de Imobilizado | |
| 4.5.1.04.01 | Trabalho Voluntário Recebido (item 19 ITG 2002) | Receita = Despesa correspondente |

---

## 5 — CUSTOS DOS SERVIÇOS BENEFICENTES

### 5.1 — Custo de Pessoal Assistencial

| Código | Conta | Observações |
|---|---|---|
| 5.1.1.01.01 | Salários — Médicos | |
| 5.1.1.02.01 | Salários — Enfermeiros | |
| 5.1.1.03.01 | Salários — Técnicos de Enfermagem | |
| 5.1.1.04.01 | Salários — Auxiliares de Enfermagem | |
| 5.1.1.05.01 | Salários — Demais Profissionais Assistenciais | Fisio, fono, psicólogos, etc. |
| 5.1.1.06.01 | Salários — Apoio Assistencial | Recepção, copa de unidades |
| 5.1.2.01.01 | RPA — Médicos | Pagamento autônomo |
| 5.1.2.02.01 | RPA — Demais Profissionais Assistenciais | |
| 5.1.3.01.01 | Honorários PJ — Saúde | Médicos PJ, clínicas terceirizadas |
| 5.1.4.01.01 | Encargos Sociais sobre Folha Assistencial | INSS, FGTS, SAT/RAT — atenção CEBAS |
| 5.1.4.02.01 | Provisão de Férias e 13º — Folha Assistencial | |
| 5.1.5.01.01 | Benefícios — Folha Assistencial | Vale-transporte, alimentação, plano de saúde |

### 5.2 — Custo de Materiais e Medicamentos

| Código | Conta | Observações |
|---|---|---|
| 5.2.1.01.01 | Medicamentos Consumidos | |
| 5.2.1.02.01 | Materiais Médico-Hospitalares Consumidos | |
| 5.2.1.03.01 | Materiais de Laboratório Consumidos | |
| 5.2.1.04.01 | OPME Consumidos | |
| 5.2.2.01.01 | Perdas em Estoques — Vencimento | |
| 5.2.2.02.01 | Perdas em Estoques — Outras | Avarias, extravios |

### 5.3 — Custo de Serviços Terceirizados Assistenciais

| Código | Conta | Observações |
|---|---|---|
| 5.3.1.01.01 | Limpeza Hospitalar Terceirizada | |
| 5.3.1.02.01 | Lavanderia Hospitalar | |
| 5.3.1.03.01 | Manutenção Predial Hospitalar | |
| 5.3.1.04.01 | Esterilização e CME | |
| 5.3.2.01.01 | Diagnóstico por Imagem Terceirizado | |
| 5.3.2.02.01 | Análises Clínicas Terceirizadas | |

### 5.4 — Depreciação e Amortização — Uso Assistencial

| Código | Conta | Observações |
|---|---|---|
| 5.4.1.01.01 | Depreciação — Imóveis Hospitalares | |
| 5.4.1.02.01 | Depreciação — Equipamentos Médicos | |
| 5.4.1.03.01 | Amortização — Software de Gestão Assistencial | |

### 5.5 — Outros Custos Diretos

| Código | Conta | Observações |
|---|---|---|
| 5.5.1.01.01 | Energia Elétrica — Unidades | |
| 5.5.1.02.01 | Água e Esgoto — Unidades | |
| 5.5.1.03.01 | Telecomunicações — Unidades | |
| 5.5.2.01.01 | Aluguel — Unidades | |
| 5.5.3.01.01 | Outros Custos Diretos | |

---

## 6 — DESPESAS OPERACIONAIS

### 6.1 — Despesas Administrativas

| Código | Conta | Observações |
|---|---|---|
| 6.1.1.01.01 | Materiais de Escritório | |
| 6.1.1.02.01 | Serviços de Limpeza Administrativa | |
| 6.1.1.03.01 | Serviços de Tecnologia | SaaS, hospedagem, manutenção |
| 6.1.1.04.01 | Aluguel — Sede Administrativa | |
| 6.1.1.05.01 | Energia, Água, Telecom — Sede | |
| 6.1.1.06.01 | Honorários Profissionais | Contábeis, jurídicos, auditoria |
| 6.1.1.07.01 | Despesas com BPO | Esta operação |
| 6.1.1.08.01 | Viagens e Deslocamentos | |
| 6.1.1.09.01 | Treinamentos e Capacitações | |
| 6.1.1.10.01 | Outras Despesas Administrativas | |

### 6.2 — Despesas com Pessoal Administrativo

| Código | Conta | Observações |
|---|---|---|
| 6.2.1.01.01 | Salários — Administrativo | |
| 6.2.1.02.01 | Pró-labore — Diretoria | Quando aplicável (Lei 13.151/2015 + LC 187/2021) |
| 6.2.1.03.01 | Encargos Sociais — Administrativo | Atenção CEBAS |
| 6.2.1.04.01 | Provisões de Férias e 13º — Administrativo | |
| 6.2.1.05.01 | Benefícios — Administrativo | |

### 6.3 — Despesas Tributárias

| Código | Conta | Observações |
|---|---|---|
| 6.3.1.01.01 | IPTU | Imune se art. 150 VI "c" CF |
| 6.3.1.02.01 | IPVA | Imune se art. 150 VI "c" CF |
| 6.3.1.03.01 | Taxas Diversas | |
| 6.3.1.04.01 | Multas Tributárias | |
| 6.3.1.05.01 | Multas Administrativas | |

### 6.4 — Despesas Financeiras

| Código | Conta | Observações |
|---|---|---|
| 6.4.1.01.01 | Juros sobre Empréstimos | |
| 6.4.1.02.01 | Tarifas Bancárias | |
| 6.4.1.03.01 | IOF | |
| 6.4.1.04.01 | Variação Cambial Passiva | |
| 6.4.1.05.01 | Descontos Concedidos | |

### 6.5 — Outras Despesas

| Código | Conta | Observações |
|---|---|---|
| 6.5.1.01.01 | Trabalho Voluntário (Despesa) | item 19 ITG 2002 — espelho da receita |
| 6.5.1.02.01 | Perdas com Imobilizado | Baixas, sucateamentos |
| 6.5.1.03.01 | Despesas com Eventos | |
| 6.5.1.04.01 | Despesas Não Operacionais | |

---

## Atributos paralelos por conta

Na cadastração da conta no ERP, atribuir:

| Atributo | Valores possíveis |
|---|---|
| Aceita apenas centro de custo? | Sim / Não |
| Aceita apenas projeto/parceria? | Sim / Não |
| Restrição padrão | Sem / Temporária / Permanente |
| Dedutibilidade fiscal | Sim / Não / N/A (OSC imune) |
| Rubrica eSocial correspondente | Código (ex.: 1300, 1310, 1500) |
| Indicador de gratuidade | Aplicável a CEBAS / Não |

## Cruzamento com outras peças da base

- [`02-contabilidade/plano-de-contas/modelo-conceitual.md`](modelo-conceitual.md) — base conceitual
- [`02-contabilidade/plano-de-contas/segregacao-recursos-restritos.md`](segregacao-recursos-restritos.md) — como segregar
- [`02-contabilidade/plano-de-contas/centros-de-custo-e-rateio.md`](centros-de-custo-e-rateio.md) — centros e rateio
- [`02-contabilidade/normas-cfc/itg-2002-r1.md`](../normas-cfc/itg-2002-r1.md) — base normativa

## Riscos e armadilhas comuns

- **Conta-único de "Bancos"** sem subconta por parceria — viola Lei 13.019/2014 art. 51
- **Receitas sem distinção de restrição** — impede demonstração da execução por parceria
- **Encargos provisionados sem considerar CEBAS** — superestima passivo
- **Custos misturados em "Despesas operacionais"** — impede comprovar gratuidade
- **Plano com 12+ dígitos** — sinaliza que dimensões estão embutidas no código (errado conceitualmente)
- **Falta de conta para "Trabalho Voluntário"** — descumpre item 19 da ITG 2002
