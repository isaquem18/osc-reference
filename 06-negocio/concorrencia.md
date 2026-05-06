---
titulo: "Concorrência"
tipo: estrategia
status: rascunho
ultima_revisao: "2026-05-01"
---

# Concorrência

O mercado em que a oferta atua — operação de folha + compliance contábil-fiscal para OSCs gestoras de saúde do SUS — **não tem incumbente especializado consolidado**. O cliente típico hoje resolve a dor combinando três a quatro fornecedores genéricos com operação interna parcial. O mapa abaixo trabalha por **categoria de concorrente**, não por nome de empresa: o objetivo é diagnosticar o terreno competitivo e posicionar a oferta com clareza, evitando comparações com empresas específicas que possam variar regionalmente ou mudar de modelo.

> **Critério de inclusão**: trabalhamos por categorias estruturais. Nomes específicos de empresas só entram na base quando houver disputa comprovada em proposta real (vide seção 7 — monitoramento). Antes disso, qualquer nome citado seria conjectura — fora do que o `CLAUDE.md` permite.

---

## 1. Mapa competitivo — visão geral

```
                     Especialização ↑
                            │
   Consultoria              │       [VAZIO — espaço da oferta]
   contábil/jurídica        │       Operação BPO + tech + IA
   3º setor                 │       especializada em OSC-saúde
   (sem operação tech)      │
                            │
   ─────────────────────────┼─────────────────────────  Tecnologia →
                            │
                            │
   Contador local           │       BPO de folha
   tradicional              │       genérico
   (planilha + ERP)         │       (sem foco em OSC/saúde)
                            │
                     Generalismo ↓
```

A oferta ocupa o quadrante superior-direito — alta especialização (OSC gestora de saúde) **e** alta carga tecnológica (plataforma proprietária + camada de IA + responsabilidade técnica contábil única). Esse quadrante hoje está vazio no mercado brasileiro.

---

## 2. Concorrentes diretos (por categoria)

### 2.1 BPO de folha generalista

| Aspecto | Diagnóstico |
|---|---|
| **Modelo** | Empresas de outsourcing de folha que atendem indústria, comércio, serviços e — eventualmente — terceiro setor. Operam com tecnologia própria ou licenciada. |
| **Onde sobrepõem** | Ambos processam folha mensal, geram obrigações acessórias e prestam suporte. |
| **Onde não chegam** | (a) Não conhecem a lógica de **rateio por contrato/parceria** com formato MROSC; (b) não modelam o **demonstrativo de prestação de contas** exigido por TCE/TCM; (c) não tratam adequadamente RPA recorrente médica em ambiente de risco trabalhista; (d) não consideram **CEBAS** como variável de cálculo da cota patronal; (e) não têm camada de observabilidade para o ambiente de fiscalização do SUS. |
| **Onde podemos perder para eles** | Cliente que prioriza **preço puro de processamento** e ainda não foi materialmente penalizado em fiscalização — percebe a folha como commodity. |
| **Onde ganhamos** | Cliente que já passou por glosa, ressalva de TCE ou ação do MP — entende que a operação não é commodity e valoriza defensibilidade. |

### 2.2 Escritório contábil generalista (ou local) com OSC na carteira

| Aspecto | Diagnóstico |
|---|---|
| **Modelo** | Contabilidade local que atende mistura de pequenos negócios e algumas OSCs. Operação predominantemente manual + ERP genérico + planilha. Responsável técnico contábil já assina pela OSC. |
| **Onde sobrepõem** | Ambos cobrem responsabilidade técnica contábil registrada no CFC. |
| **Onde não chegam** | (a) Não têm **plataforma de operação** própria — entrega depende de pessoa-chave; (b) escala limitada para 200+ colaboradores; (c) tratamento de **eSocial, EFD-Reinf, DCTFWeb, FGTS Digital** frequentemente reativo; (d) ausência de demonstrativo formatado para prestação de contas; (e) sem camada de IA. |
| **Onde podemos perder para eles** | Por **relacionamento** — o contador atual da OSC é amigo da diretoria há 15 anos. Resistência política significativa. |
| **Onde ganhamos** | **Não competimos pela substituição do contador da OSC inteira** — a oferta posiciona-se como **reforço operacional** especializado em folha + compliance da operação de saúde, deixando intacta a contabilidade geral do contador atual. Esse posicionamento neutraliza a resistência política do influenciador (vide público-alvo, seção 4.2). |

### 2.3 Consultoria especializada em terceiro setor (sem operação)

| Aspecto | Diagnóstico |
|---|---|
| **Modelo** | Boutiques jurídicas, contábeis ou multidisciplinares que entregam **consultoria pontual** sobre MROSC, CEBAS, governança, prestação de contas, defesa em fiscalização. Não operam folha mensal. |
| **Onde sobrepõem** | Conhecimento de marcos regulatórios do 3º setor (MROSC, CEBAS, ITG 2002, NBC TG 07, voluntariado). |
| **Onde não chegam** | (a) Não fazem **operação mensal recorrente** — modelo de hora/projeto; (b) não têm plataforma; (c) não absorvem o trabalho operacional do DP/RH da OSC; (d) atuam como **assessoria pontual**, não como linha de defesa contínua. |
| **Onde podemos perder para eles** | Cliente que já tem operação de folha funcionando e busca **só consultoria** para um problema específico (ex.: adequação ao CEBAS, defesa em ressalva pontual). |
| **Onde ganhamos** | Cliente que busca **alguém que assuma a operação inteira**, não só dê parecer. A oferta entrega execução; eles entregam recomendação. |

### 2.4 Software de folha verticalizado para 3º setor (raro)

| Aspecto | Diagnóstico |
|---|---|
| **Modelo** | Eventual SaaS de folha com módulo "OSC" ou "fundação". Cliente compra licença e opera por conta própria (ou contrata implementador independente). |
| **Onde sobrepõem** | Endereçam parte da camada tecnológica que a oferta também cobre. |
| **Onde não chegam** | (a) Vendem **software**, não **operação** — a OSC ainda precisa internalizar pessoal capacitado; (b) sem responsabilidade técnica contábil acoplada; (c) sem camada de IA com curadoria de legislação; (d) sem rede de parceiros jurídicos. |
| **Onde podemos perder para eles** | OSCs grandes com DP/RH consolidado, que querem ferramenta — não BPO. **Já fora do ICP** (vide proposta de valor, seção 2.3). |
| **Onde ganhamos** | Dentro do ICP, quase ninguém quer só software — quer que alguém **execute**. |

---

## 3. Concorrentes indiretos

São fornecedores que tomam parte do orçamento ou da atenção da diretoria sem disputarem o mesmo escopo, mas que precisam ser conhecidos para posicionamento.

| Categoria | Como interage com a oferta |
|---|---|
| **Auditoria contábil independente** | Auditor anual é chamado a verificar a operação. Quanto mais consistente o demonstrativo mensal entregue pela operação, mais leve a auditoria — convertível em **referenciador**. |
| **Advocacia trabalhista para 3º setor** | Cobre o que está **fora do escopo** da operação (defesa em ação, MPT, negociação coletiva). Parceria simbiótica — vide proposta de valor, seção 4.4. |
| **Consultoria de captação de recursos** | Disputa orçamento da OSC, não escopo. Convive bem se for posicionada corretamente. |
| **Cooperativa de profissionais de saúde** | Estrutura alternativa para contratação de médicos. Pode reduzir parcialmente o volume de RPA processado, mas não elimina a folha CLT nem as obrigações acessórias. |
| **Consultor independente de gestão hospitalar** | Disputa atenção da diretoria, não escopo. Pode virar canal de indicação. |

---

## 4. Substitutos

São formas pelas quais o cliente "resolve sozinho" e que precisam ser dimensionadas para entender por que ele contrataria a operação.

| Substituto | Custo aparente | Custo real escondido |
|---|---|---|
| **DP/RH 100% interno + ERP genérico + planilha** | Salários da equipe + licença ERP | Risco de glosa, retrabalho mensal, fragilidade na saída de pessoa-chave, ausência de rastreabilidade granular, exposição em fiscalização |
| **Contador local + planilha** | Honorário contábil + horas internas | Sem plataforma, sem demonstrativo formatado, sem camada de observabilidade, dependência de pessoa-chave |
| **SaaS de folha contratado direto + operação interna** | Mensalidade SaaS + equipe interna | Custo de implementação não trivial, treinamento contínuo, sem responsabilidade técnica contábil acoplada |
| **Freelancer / contador autônomo dedicado parcial** | Hora/mensalidade do profissional | Sem garantia de continuidade, sem plataforma, sem rede de suporte, risco operacional em férias/afastamento |
| **"Vamos resolver depois quando der problema"** | Zero | Custo só aparece em glosa, ressalva de TCE ou ação trabalhista — onde já é tarde para corrigir |

A oferta compete diretamente com a primeira e a segunda linha em mais de 80% dos casos do ICP. O cliente típico tem **DP/RH interno enxuto operando com ERP genérico + planilha + contador local** — combinação que cobre o suficiente para passar o mês, mas insuficiente para sustentar fiscalização rigorosa.

---

## 5. Por que ganhamos / por que perdemos

### 5.1 Cenários em que tendemos a ganhar

| Sinal no cliente | Por que ganhamos |
|---|---|
| **Já sofreu glosa, ressalva de TCE ou ação do MP** | Internalizou que a folha não é commodity; valoriza defensibilidade |
| **Está renovando contrato de gestão e o município pede demonstrativo mais granular** | A camada de demonstrativo já existe na oferta |
| **Tem mais de 1 contrato e sente dor no rateio** | Rateio por contrato/parceria é diferencial central |
| **Diretoria mudou recentemente** | Ciclo natural de renegociação de fornecedores; menos resistência política |
| **Está em adequação ao CEBAS** | Janela de regularização cria abertura para revisão da operação |
| **Equipe interna pediu ajuda formalmente** | Influenciador interno favorável neutraliza resistência política |

### 5.2 Cenários em que tendemos a perder

| Sinal no cliente | Por que perdemos |
|---|---|
| **Contador atual é vínculo pessoal antigo da diretoria** | Resistência política sobrepõe-se ao argumento técnico |
| **Diretoria nunca passou por fiscalização rigorosa** | Não interiorizou o risco; vê a oferta como custo evitável |
| **OSC grande com DP/RH consolidado e tech própria** | Já fora do ICP — não persistir |
| **Cliente em crise financeira aguda** | Decisão é desligar fornecedores, não trocar |
| **Decisão concentrada em conselho colegiado avesso a mudança** | Ciclo de decisão longo demais; pipeline não sustenta |

### 5.3 Eixos de competição e nosso posicionamento

| Eixo | Onde competimos | Onde não competimos |
|---|---|---|
| Preço puro | Não — temos piso de viabilidade | Não somos commodity de folha |
| Especialização no nicho | **Sim — eixo principal** | Recusamos ICP fora de OSC-saúde |
| Plataforma tecnológica | **Sim — diferencial defensável** | Não vendemos software standalone (nesta fase) |
| Responsabilidade técnica contábil | **Sim — barreira regulatória** | Tech-only sem CRC não compete |
| Rede de relacionamento regional | Lentamente, conforme primeiros casos | Não temos vantagem de incumbência |
| Velocidade de implantação | **Sim — 60 a 120 dias** | Cliente que precisa rodar em 30 dias provavelmente está em crise — não-ICP |

---

## 6. Posicionamento competitivo (mensagem-chave)

A mensagem competitiva por categoria, para uso em proposta e em conversa comercial:

| Quando o cliente compara com... | Mensagem |
|---|---|
| BPO genérico | *"Folha de OSC-saúde não é igual a folha de comércio. Rateio por parceria, RPA médica, CEBAS e demonstrativo de TCE são variáveis que BPO genérico não modela — e cada uma é fonte de glosa."* |
| Contador local | *"Não substituímos o contador da OSC. Operamos a folha e o compliance da operação de saúde sob responsabilidade técnica contábil registrada no CFC, em paralelo à contabilidade geral que já existe."* |
| Consultoria sem operação | *"Parecer não opera folha. Entregamos execução mensal — fechamento, eSocial, DCTFWeb, FGTS Digital, demonstrativo — não recomendação."* |
| Software-only | *"Software não responde diligência de TCE. A operação combina plataforma + contador responsável + camada de inteligência sobre legislação curada."* |
| "Fazemos tudo internamente" | *"A operação interna tem custo escondido em risco. Geramos rastreabilidade granular auditável e absorvemos os picos do calendário acessório, sem deslocar o time atual."* |

---

## 7. Monitoramento contínuo

| Atividade | Cadência | Saída |
|---|---|---|
| Registro de concorrente nominalmente identificado em proposta | Sempre que aparecer | Linha em planilha interna: nome, escopo da proposta concorrente, faixa de preço se conhecida, motivo da decisão |
| Revisão do mapa categorial | Trimestral | Atualização deste documento |
| Acompanhamento de movimentos de mercado relevantes (consolidação, lançamento de software 3º setor, entrada de player nacional no nicho) | Contínuo, ad-hoc | Nota em arquivo separado, com fonte |
| Análise de propostas perdidas | Sempre que perder | Apuração de causa-raiz: preço, escopo, relacionamento, posicionamento |

> **Importante**: a base de conhecimento (`CLAUDE.md`) proíbe inventar conteúdo. Não povoar este arquivo com nomes de empresas concorrentes que não foram **observadas em proposta real** ou em fonte oficial verificável.

---

## 8. Tabela-resumo (consolidação)

| Tipo | Categoria | Nível de ameaça | Estratégia |
|---|---|---|---|
| **Direto** | BPO de folha generalista | Médio | Diferenciar por especialização e camada de defensibilidade |
| **Direto** | Contador local com OSC na carteira | Médio-alto (relacional) | Posicionar como reforço, não substituição |
| **Direto** | Consultoria 3º setor sem operação | Baixo | Diferenciar por execução vs. recomendação |
| **Direto** | SaaS de folha vertical | Baixo (no ICP) | Diferenciar por operação completa, não software |
| **Indireto** | Auditoria contábil independente | Convertível em referenciador | Cultivar parceria |
| **Indireto** | Advocacia trabalhista 3º setor | Parceria simbiótica | Rede de parceiros |
| **Indireto** | Captação de recursos | Sem disputa de escopo | Coexistência |
| **Substituto** | Operação interna + ERP + planilha | **Alto — adversário real em 80% dos casos** | Ataque ao custo escondido em risco |
| **Substituto** | "Resolver depois" | Médio | Ataque com cases de glosa e ressalva |

---

> **Status do documento**: rascunho v1. Categorias estabelecidas; nominalização de concorrentes pendente de observação em propostas reais. Atualização programada após primeiros 5 ciclos comerciais com leads qualificados.
