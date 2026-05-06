---
titulo: "Glossário operacional — terminologia da base × terminologia do OSCpro"
tipo: glossario
publico: "Todos — onboarding, BPO, cliente, auditoria"
ultima_revisao: "2026-05-06"
tags: [glossario, terminologia, traceability]
---

# Glossário operacional

Esta peça consolida em **uma página** os termos que circulam na consultoria, na legislação e no software OSCpro — com tradução cruzada e referência à norma/módulo onde cada termo aparece.

## Pessoas e contratação

| Termo na consultoria / norma | Termo no OSCpro | Norma | Significado |
|---|---|---|---|
| Empregado celetista | "CLT" | CLT (DL 5.452/1943) | Pessoa física com vínculo empregatício |
| Autônomo, prestador de serviço PF | "Prestador de serviços" | Lei 8.212/91 (segurado contribuinte individual) | PF que presta serviço sem subordinação habitual |
| Pessoa jurídica prestadora | "Prestador PJ" / "Autônomo" (no menu) | Código Civil + STF Tema 725 | PJ contratada para prestar serviço |
| Voluntário | (sem módulo) | Lei 9.608/1998 | PF que presta serviço gratuito formalizado por termo |
| Dirigente / membro de diretoria | "Usuário com perfil Configurador / Gestor OSC" | CC arts. 53-69 + CEBAS art. 5º | Membro estatutário da OSC |
| Responsável Técnico (RT) | (campo não dedicado, registrar em Documentos) | Resoluções CFM/COFEN | Profissional habilitado responsável pela atividade técnica |
| Médico | (cadastro com `org_classe_*`) | Lei 12.842/2013 | Profissional inscrito no CRM |
| Enfermeiro | (idem) | Lei 7.498/1986 | Profissional inscrito no COREN |
| Programa de saúde / centro de custo | "Lotação" / "Programa" | Plano de trabalho MROSC | Unidade operacional de alocação |
| Função / cargo | "Função" / "Missão" | (cadastral + eSocial CBO) | Atividade executada pelo prestador |

## Contratos e parcerias

| Termo na consultoria / norma | Termo no OSCpro | Norma | Significado |
|---|---|---|---|
| OSC (Organização da Sociedade Civil) | "OSC" (`id_osc`) | Lei 13.019/2014 | Pessoa jurídica do terceiro setor |
| Município contratante / instituição | "Instituição" (`id_instituicao`) | (cadastral) | Município ou ente público parceiro |
| Setor da Secretaria | "Setor" (`id_setor`) | (cadastral) | Departamento dentro da instituição (ex.: Saúde, Educação) |
| Contrato de gestão | "Contrato" — quando relativo a OS | Lei 9.637/1998 | Instrumento de gestão de unidade pública |
| Termo de fomento / colaboração / acordo | "Contrato" — quando MROSC | Lei 13.019/2014 | Instrumentos de parceria |
| Termo de parceria | "Contrato" — quando OSCIP | Lei 9.790/1999 | Instrumento OSCIP |
| Convênio SUS | "Contrato" — quando convênio | Lei 8.080/1990 + LC 141/2012 | Instrumento de cooperação no SUS |
| Plano de trabalho | (sem campo dedicado — anexo) | Lei 13.019/14 art. 42 | Documento que define metas, cronograma, rubricas |
| Conta bancária específica | "Conta Específica" (subconta de Bancos no plano) | Lei 13.019/14 art. 51 | Conta dedicada à parceria |

## Folha de pagamento

| Termo na consultoria / norma | Termo no OSCpro | Norma | Significado |
|---|---|---|---|
| Mês de competência | `mes_folha` | Regime de competência (NBC TG 26) | Mês a que se refere a remuneração |
| Valor bruto | `valor_bruto` | RIR/2018 | Remuneração antes de retenções |
| Valor base de cálculo | `valor_base` | (operacional) | Base ajustada para cálculo de tributos |
| Valor líquido | `valor_liquido` | (operacional) | Quanto efetivamente o prestador recebe |
| Cota patronal INSS 20% | (calculado via `tipo_inss`) | Lei 8.212/91 art. 22 | Encargo da OSC sobre folha (zero se CEBAS) |
| INSS empregado/segurado | `valor_inss` | Lei 8.212/91 arts. 21/28 | Retenção do beneficiário |
| IRRF | `valor_irpf` | RIR/2018 | Imposto de renda retido |
| ISS | `valor_iss` | LC 116/2003 | Imposto sobre serviços (quando aplicável) |
| FGTS | (calculado via `aliquota_fgts`, folha CLT) | Lei 8.036/90 | Fundo de Garantia |
| SAT/RAT + FAP | (calculado via `aliquota_fpas`) | Lei 8.212/91 + Decreto 6.957/09 | Risco do trabalho |
| Sistema S | (incluído em `aliquota_fpas`) | Lei 7.787/89 + leis | Contribuições para terceiros (SESC, SENAC, INCRA, FNDE etc.) |
| Taxa de gestão / taxa administrativa | `porcentagem_gerencial` / `valor_gestao` | Cláusula contratual | Percentual retido pela OSC para custos administrativos |
| Adicionais (insalubridade, periculosidade, noturno) | Gratificação tipo X | CLT 192/193/73 | Pagamentos adicionais ao salário |
| Descontos legais | Gratificação tipo desconto | CLT 462 | Faltas, VT, plano, pensão |
| RPA (Recibo de Pagamento Autônomo) | "RPA" (gerado em PDF) | Prática consolidada | Documento do pagamento autônomo |
| Holerite / contracheque | (gerado pela folha CLT) | CLT art. 464 | Demonstrativo do empregado |
| Comprovante de pagamento | `arquivo_comprovante` | (controle interno) | Extrato bancário ou recibo do pagamento |
| FPAS | `tipo_inss` (numérico) | Anexo Decreto 3.048/99 | Código que identifica regime previdenciário |
| Remessa bancária | "FENABRAN" | FEBRABAN — Padrão CNAB 240/400 | Arquivo em lote para pagamento |
| Portabilidade de salário | flag `tipo: boolean` na remessa | Resolução CMN 4.527/2016 | Direito do trabalhador a receber em conta de outro banco |

## Obrigações acessórias

| Termo na norma | Termo no OSCpro | Norma | O que é |
|---|---|---|---|
| eSocial | "E-Social" / `endpoints.esocial` | Decreto 8.373/2014 | Plataforma de eventos trabalhistas/previdenciários |
| EFD-Reinf | (sem módulo dedicado) | IN RFB 2.043/2021 | Escrituração fiscal de retenções |
| DCTFWeb | (sem módulo dedicado) | IN RFB 2.005/2021 | Confissão de débitos federais |
| FGTS Digital | (sem módulo dedicado) | Lei 8.036/90 + portarias | Substituiu GFIP (parte FGTS) |
| ECD | (sem módulo dedicado) | IN RFB 2.003/2021 | Escrituração contábil digital |
| ECF | (sem módulo dedicado) | IN RFB 2.004/2021 | Escrituração fiscal (substitui DIPJ) |
| DIRBI | (sem módulo dedicado) | IN RFB 2.198/2024 | Declaração de benefícios fiscais |
| GFIP | (sem módulo — em extinção) | Lei 8.036/90 | Guia de FGTS (substituída) |

## Prestação de contas

| Termo na consultoria / norma | Termo no OSCpro | Norma | Significado |
|---|---|---|---|
| Prestação de contas | "Prestação de contas" | Lei 13.019/14 arts. 63-72 | Demonstração da execução da parceria |
| Demonstrativo da execução | (composição interna no módulo) | Lei 13.019/14 art. 63 | Receita × despesa por rubrica |
| Conciliação bancária | (manual) | (controle interno) | Cruzamento extrato × razão |
| Plataforma de transparência | `endpoint /publico/` | Lei 13.019/14 art. 65 | Acesso público à prestação |
| Pendência (operacional) | "Pendência" — kanban aberta/em_resolucao/resolvida | (operacional) | Item para resolver no documento |
| Assinatura digital | "Assinar" com PIN + certificado | MP 2.200-2/2001 + Lei 14.063/2020 | Vinculação jurídica do signatário |
| Certificado A1 ICP-Brasil | (upload via certificateUpload) | MP 2.200-2/2001 | Certificado em arquivo `.pfx` |
| PIN pessoal | `pin` cadastrado por usuário | (boas práticas) | Senha curta para confirmar assinatura |
| Segmentação por área | `createSegment` (x_inicio, y_inicio, etc.) | (proprietário) | Atribuição de área do PDF a signatário específico |
| Solicitação de ajuste | `sendRequestAdjustment` | (operacional) | Rejeitar com pedido de correção |
| Reabertura | `reopenAccountability` / `reopenPayroll` | (controle interno) | Voltar à edição com permissão |

## Contabilidade

| Termo na norma | Termo no OSCpro | Norma | Significado |
|---|---|---|---|
| Patrimônio Social | (campo no plano de contas) | ITG 2002 (R1) item 9 | Substitui "Patrimônio Líquido" em OSC |
| Superávit / Déficit | (resultado do exercício) | ITG 2002 (R1) item 9 | Substitui "Lucro/Prejuízo" |
| Recursos com restrição temporária | (subconta no PS) | ITG 2002 | Recursos vinculados que liberam após execução |
| Receita diferida no passivo | "Recursos a Executar" (passivo) | NBC TG 07 | Recursos recebidos não executados |
| Custo dos serviços beneficentes | (grupo 5 do plano) | ITG 2002 (R1) | Custos diretos dos serviços de saúde gratuitos |
| Imunidade tributária | (não é receita — divulgação em NE) | CF art. 150 + LC 187/2021 | Não incidência constitucional/legal |
| Subvenção governamental | "Receita de parceria" | NBC TG 07 (R2) | Recurso público condicionado a execução |
| Trabalho voluntário | (sem módulo, lançamento manual) | Lei 9.608/98 + ITG 2002 item 19 | Mensurar e divulgar valor justo |
| Provisões trabalhistas | (passivo + despesa) | NBC TG 25 | Férias, 13º, encargos sobre eles |

## Compliance e governança

| Termo na norma | Termo no OSCpro | Norma | Significado |
|---|---|---|---|
| CEBAS | (refletido em `tipo_inss` / `incide_inss`) | LC 187/2021 | Certificação que dá imunidade da seguridade social |
| Imunidade do art. 195 §7º | (tributos zerados na folha) | CF + LC 187/2021 | Imunidade da cota patronal de INSS, SAT/RAT, Sistema S |
| Imunidade do art. 150 VI "c" | (sem campo — política) | CF + CTN art. 14 | Imunidade de impostos sobre patrimônio/renda/serviços |
| MROSC | (Lei aplicada nas parcerias) | Lei 13.019/2014 | Marco Regulatório das OSCs |
| Lei do Ato Médico | (informação para cadastro) | Lei 12.842/2013 | Atos privativos do médico |
| Lei da Enfermagem | (idem) | Lei 7.498/1986 | Exercício profissional |
| LGPD | (HTTPS + autenticação + JWT + dados protegidos) | Lei 13.709/2018 | Proteção de dados pessoais |
| PLD-FT | (sem módulo dedicado) | Lei 9.613/1998 + Resolução CFC 1.721/2024 | Prevenção lavagem de dinheiro |
| Anticorrupção | (Roles + segregação de funções) | Lei 12.846/2013 | Responsabilidade objetiva da PJ |
| ICP-Brasil | (certificado A1) | MP 2.200-2/2001 | Infraestrutura de chaves públicas brasileira |

## Estrutura do OSCpro (4 áreas)

| Área (`stageKey`) | Sidebar | Quando aparece |
|---|---|---|
| `privateConfig` | Cidades, Contratos, Usuários, Permissões, Faturas, Ocupações, eSocial, Remessa | Modo administrativo da OSC |
| `privateContracts` | Relatórios, Prestação de contas, Programas, Contratação, Folha, Modelos de contratos | Após "entrar" em um contrato (`selectedContractID`) |
| `privateGlobal` | Configurações pessoais, conta, segurança, PIN | Sempre acessível (configurações do usuário) |
| `privatePendencies` | Solicitações pendentes (assinaturas) | Quando há documentos para o usuário assinar |

## Observação terminológica final

> Onde a base de conhecimento `mamede` usa termos formais da legislação (ex.: "centro de custo", "patrimônio social", "subvenção"), o OSCpro usa termos operacionais (`lotacao`, "Patrimônio Social" mantido, "recursos a executar"). Essa diferença é normal — base de conhecimento é prescritiva (norma); software é operacional (rótulos amigáveis e/ou herdados de boilerplate).
>
> Em treinamento e documentação **para o cliente**, padronize o termo do OSCpro (assim o usuário acha o lugar). Em **documentação técnica de auditoria**, use o termo da norma (assim o auditor reconhece).

## Cruzamentos

- Cada termo tem cruzamento com a peça correspondente da base. Use o INDICE.md para navegar.
