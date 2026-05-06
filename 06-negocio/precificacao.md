---
titulo: "Precificação"
tipo: estrategia
status: rascunho
ultima_revisao: "2026-05-01"
---

# Precificação

A precificação reflete a tese da operação: **valor percebido por uma OSC gestora de saúde de pequeno e médio porte é dominado por redução de risco e custo de não-conformidade, não pelo custo de processar um contracheque**. Em consequência, o preço é ancorado em **proporção do contrato com o município** (ordem de grandeza), com componentes que refletem volume e complexidade real, e não em hora trabalhada nem em headcount puro.

---

## 1. Filosofia de preço

| Princípio | Tradução prática |
|---|---|
| **Ancoragem em valor** | O preço orienta-se pela ordem de grandeza do contrato OSC↔município que a operação protege, não pelo custo do processamento isolado. |
| **Componentes que escalam com a entrega** | Mensalidade base + colaborador ativo + contrato gerido — três componentes que crescem na mesma direção da complexidade real, sem cobrar hora avulsa. |
| **Previsibilidade para o cliente** | Sem cobrança variável escondida; reajuste contratual anual indexado a índice público. |
| **Margem dimensionada para sustentar a camada tecnológica** | A precificação precisa cobrir, além da operação, a evolução da plataforma proprietária e da camada de IA — diferencial defensável depende de margem suficiente para reinvestir. |
| **Calibração com pilotos antes de tabela final** | Faixas iniciais são indicativas; a tabela definitiva é fixada após dois ou três ciclos completos com os primeiros clientes. |

> Referência cruzada: a proposta de valor (seção 6) e os serviços (seções 1.6 e 2.4) já fixam a lógica de cobrança. Este documento detalha como compor as faixas, negociar e reajustar.

---

## 2. Linha 1 — BPO Folha & Compliance Contábil-Fiscal

Modelo: **mensalidade base + valor por colaborador ativo no mês + valor por contrato/parceria gerido**.

### 2.1 Componentes

| Componente | O que cobre | Lógica de cálculo |
|---|---|---|
| **Mensalidade base** | Custo fixo de manter o cliente ativo: contador responsável técnico, plataforma, suporte, governança | Patamar mínimo, independente de volume — ancora a margem do menor cliente possível |
| **Por colaborador ativo** | Volume real de processamento da folha no mês | Conta-se quem tem evento (admissão, ativo no mês, desligamento, férias, 13º) — não cabeças cadastradas inativas |
| **Por contrato/parceria gerido** | Complexidade adicional de rateio, demonstrativo separado e prestação de contas individualizada por parceria | Cada contrato de gestão, termo de fomento, termo de colaboração ou termo de parceria conta como uma unidade |

### 2.2 Faixas indicativas para calibração com pilotos

Como **referência de calibração inicial**, considerando o ICP definido (200 a 2.000 colaboradores ativos, 1 a 5 contratos públicos):

| Componente | Faixa indicativa para os pilotos | Observação |
|---|---|---|
| Mensalidade base | R$ 4.000 a R$ 8.000 / mês | Calibrada para que o menor cliente do ICP ainda gere margem |
| Por colaborador ativo | R$ 25 a R$ 60 / colaborador / mês | Faixa mais alta quando há mistura significativa de RPA + CLT + PJ |
| Por contrato gerido | R$ 800 a R$ 2.500 / contrato / mês | Faixa mais alta quando há rateio multi-unidade dentro do contrato |

> **Importante**: estas faixas são **referência interna** para construção das primeiras propostas, não tabela publicada. Devem ser revisadas após o terceiro ciclo de fechamento de cada um dos dois primeiros pilotos.

### 2.3 Teste de sanidade — proporção do contrato

A regra de bolso da proposta de valor (seção 6) é que o BPO mensal **tende a representar menos de 0,5% do valor do contrato da OSC com o município**. Toda proposta deve ser conferida contra esse limite antes do envio.

| Cenário ilustrativo | Verificação |
|---|---|
| OSC com 1 contrato de R$ 12 milhões/ano (R$ 1 milhão/mês), 400 colaboradores | Limite teto sugerido ≈ R$ 5.000/mês (0,5%). Composição base + colaborador + contrato deve caber dentro desse limite ou ter justificativa explícita de complexidade fora da curva. |
| OSC com 3 contratos somando R$ 60 milhões/ano (R$ 5 milhões/mês), 1.500 colaboradores | Limite teto sugerido ≈ R$ 25.000/mês (0,5%). Margem bem acima do piso de viabilidade da operação — espaço para política de SLA reforçado. |

Quando a composição estourar o teto de 0,5%, há três opções, em ordem de preferência:
1. Verificar se há complexidade real que justifica margem adicional documentada (ex.: CEBAS em adequação, contrato com cláusula de repasse extraordinário)
2. Ajustar o componente que distorce (geralmente "por contrato" em OSC com muitos contratos pequenos)
3. Sinalizar que o cliente está fora do encaixe econômico do ICP

### 2.4 Reajuste anual

- **Índice padrão**: IPCA acumulado de 12 meses
- **Janela**: aniversário do contrato
- **Cláusula de revisão extraordinária**: aplicável quando alteração regulatória relevante (CEBAS, eSocial, EFD-Reinf, FGTS Digital, MROSC) impuser mudança operacional significativa, mediante demonstração de impacto

### 2.5 O que **não** entra nesta linha

Em coerência com a seção 1.4 dos serviços, fora do escopo da L1 e, portanto, fora do preço:

- Pareceres jurídicos
- Defesa em ação trabalhista (individual ou coletiva)
- Defesa em fiscalização do MPT
- Auditoria contábil independente
- Contabilidade geral da OSC além da folha (balanço, DRE, DMPL, DOAR)
- Captação de recursos

Demandas dessa natureza são endereçadas via rede de parceiros, **sem cobrança da operação por essa intermediação**.

---

## 3. Linha 2 — Implementação / Onboarding

Modelo: **valor fixo definido no início do ciclo, pago em gateways de aceite**.

### 3.1 Lógica de dimensionamento

O preço da implementação é função de três variáveis observáveis no diagnóstico inicial:

| Variável | Faixa de impacto |
|---|---|
| Número de colaboradores ativos a migrar | Linear até 1.000; degraus a partir daí |
| Número de contratos vigentes | Cada contrato adicional acrescenta carga de configuração de rateio e fluxo de prestação de contas |
| Qualidade dos cadastros de origem | Cadastros já estruturados em sistema com dados completos reduzem o custo; cadastros em planilha com lacunas elevam |

### 3.2 Faixa indicativa para calibração com pilotos

| Porte do cliente | Faixa indicativa | Duração típica |
|---|---|---|
| Pequeno: 200–500 colaboradores, 1–2 contratos | R$ 25.000 a R$ 50.000 | 60 a 90 dias |
| Médio: 500–1.000 colaboradores, 2–3 contratos | R$ 45.000 a R$ 90.000 | 90 a 120 dias |
| Médio-grande: 1.000–2.000 colaboradores, 3–5 contratos | R$ 80.000 a R$ 160.000 | 120 dias |

### 3.3 Pagamento por gateways de aceite

| Gateway | % do valor | Critério de aceite |
|---|---|---|
| Diagnóstico concluído | 20% | Relatório de diagnóstico aceito formalmente |
| Plataforma configurada | 30% | Configuração validada e cadastros migrados |
| Operação em paralelo concluída | 30% | 1 a 2 ciclos completos reconciliados |
| Entrega final | 20% | Termo de aceite assinado, documentação entregue |

A divisão em gateways protege ambos os lados: a operação recebe à medida que entrega valor; o cliente compromete pagamento apenas mediante aceite verificável.

### 3.4 Tratamento de escopo adicional

Itens não previstos no diagnóstico inicial (ex.: contrato adicional aparecido durante a implementação, mudança de regime de contratação, integração com sistema de escala não inventariado) são tratados em **aditivo de escopo** com valor proporcional, antes de prosseguir.

---

## 4. Política de descontos e negociação

A oferta opera em mercado de baixa concorrência especializada — desconto não é o eixo de venda. Ainda assim, há cenários em que faz sentido reduzir preço.

| Cenário | Desconto sugerido | Condição |
|---|---|---|
| **Cliente piloto (primeiros 2)** | Até 30% sobre L1 nos primeiros 12 meses | Compromisso formal de servir como case anonimizado e disponibilidade para depoimento técnico |
| **Pacote anual antecipado (L1)** | 5% a 8% | Pagamento dos 12 meses no início do ciclo |
| **Cliente referido por parceiro** | 5% no primeiro ano | Acompanhamento da fonte de indicação para futuro programa de parcerias |
| **Múltiplas OSCs do mesmo grupo gestor** | Até 15% no segundo cliente em diante | Mesmo grupo controlador / sobreposição operacional reduz custo marginal |
| **Implementação (L2)** | Não há desconto padrão | A implementação cobre custo real de migração; reduzir aqui erode margem sem retorno comercial |

### 4.1 Mínimo de viabilidade

Nenhuma proposta deve ser fechada abaixo do **piso de viabilidade**, definido como o valor que cobre o custo direto da operação atribuível ao cliente (contador responsável técnico alocado, processamento, plataforma) acrescido de margem mínima para sustentar reserva técnica. Esse piso é calibrado mensalmente com a contabilidade gerencial da operação.

### 4.2 Negociação por componente

Em negociação aberta, o componente preferencialmente flexibilizado é a **mensalidade base** (sob a forma de "primeiros 6 meses com base reduzida"), e não os componentes variáveis (colaborador, contrato), porque estes refletem custo real de processamento e descontá-los compromete margem de forma estrutural.

---

## 5. Faturamento e condições

| Item | Condição padrão |
|---|---|
| Periodicidade do faturamento (L1) | Mensal, antecipado, com vencimento até o 5º dia útil |
| Periodicidade do faturamento (L2) | Por gateway, 5 dias após aceite formal |
| Forma de pagamento aceita | Boleto bancário, transferência ou Pix |
| Atraso | Juros de 1% ao mês + multa de 2% após 5 dias úteis, conforme contrato |
| Suspensão de serviço | Após 30 dias de inadimplência, com aviso formal de 10 dias úteis |
| Reajuste | Anual, no aniversário do contrato, IPCA acumulado |
| Vigência mínima | 12 meses, com renovação tácita por igual período |
| Aviso prévio para rescisão | 90 dias, em respeito à janela de transição da folha |

---

## 6. Critérios de revisão de preço

A precificação não é fixa. Os gatilhos de revisão geral são:

| Gatilho | Ação |
|---|---|
| Encerramento do 3º mês de operação dos dois primeiros pilotos | Revisão da tabela indicativa com base em margens reais observadas |
| Mudança regulatória que altere materialmente o esforço operacional | Avaliação de cláusula de revisão extraordinária nos contratos vigentes |
| Lançamento de capacidade significativa da plataforma (ex.: copiloto cliente em produção) | Reavaliação do componente "mensalidade base" para refletir agregação de valor |
| Variação cambial relevante de insumos críticos (cloud, IA) | Avaliação de repasse parcial ou compensação interna |
| Crescimento da base instalada acima de 10 clientes | Revisão completa: introdução de tiers (base, plus, enterprise) ou simplificação |

---

## 7. Riscos de precificação e mitigações

| Risco | Mitigação |
|---|---|
| Subprecificar nos pilotos para ganhar referência | Piso de viabilidade explícito; desconto para piloto limitado a 30% e a 12 meses, sem renovação automática do desconto |
| Cliente exigir cobrança "por hora" ou "por contracheque processado" | Manter ancoragem em valor — recusar modelos que comoditizam a entrega; explicitar a tese ao decisor primário |
| Erosão de margem por escopo creep (cliente pedindo "só mais isso") | Reforçar seção 1.4 dos serviços (o que não está incluso); aditivo de escopo com valor para itens fora |
| Cliente comparar com "BPO genérico de folha" e exigir paridade de preço | Reforçar diferenciais defensáveis (proposta de valor, seção 5) — a oferta resolve dor distinta, não é commodity |
| Faixas indicativas internas vazarem como tabela pública | Faixas circulam apenas em documento interno; propostas saem com valor consolidado por cliente, não decomposto em faixa |

---

## 8. Tabela de referência consolidada

> Versão para uso interno de calibração. Não publicar.

| Item | Faixa indicativa | Condição |
|---|---|---|
| L1 — Mensalidade base | R$ 4.000 a R$ 8.000 | Por cliente |
| L1 — Por colaborador ativo | R$ 25 a R$ 60 | Por colaborador / mês |
| L1 — Por contrato gerido | R$ 800 a R$ 2.500 | Por contrato / mês |
| L1 — Teto de proporção do contrato | 0,5% do valor do contrato OSC↔município | Verificação obrigatória |
| L2 — Pequeno (200–500 / 1–2 contratos) | R$ 25.000 a R$ 50.000 | Valor fixo, em gateways |
| L2 — Médio (500–1.000 / 2–3 contratos) | R$ 45.000 a R$ 90.000 | Valor fixo, em gateways |
| L2 — Médio-grande (1.000–2.000 / 3–5 contratos) | R$ 80.000 a R$ 160.000 | Valor fixo, em gateways |
| Reajuste anual | IPCA acumulado 12 meses | Aniversário contratual |
| Desconto piloto | Até 30%, 12 meses | Compromisso de case anonimizado |
| Desconto pacote anual antecipado | 5% a 8% | Pagamento dos 12 meses no início |
| Desconto múltiplas OSCs do grupo | Até 15% a partir do 2º cliente | Mesmo controlador |
| Vigência mínima L1 | 12 meses | Renovação tácita |
| Aviso prévio rescisão | 90 dias | Proteção da janela de folha |

---

> **Status do documento**: rascunho v1. Tabela definitiva e política de descontos serão fixadas após **3 ciclos completos** de operação com os dois primeiros pilotos. Até lá, toda proposta sai sob aprovação direta do contador responsável técnico, com verificação contra o teto de proporção do contrato e contra o piso de viabilidade.
