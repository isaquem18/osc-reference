/* Glossário operacional — extraído de GLOSSARIO.md
   Cada termo aparece sublinhado nas lições; a definição abre ao passar o mouse.
   Mantém-se a definição curta presente no .md fonte. */

const GLOSSARIO = {
  // Pessoas e contratação
  "celetista": "Empregado regido pela CLT — pessoa física com vínculo empregatício formal (CLT).",
  "autônomo": "Pessoa física que presta serviço sem subordinação habitual, segurada como contribuinte individual (Lei 8.212/91).",
  "RPA": "Recibo de Pagamento Autônomo — documento que formaliza pagamento a prestador pessoa física sem vínculo de emprego.",
  "PJ": "Prestador pessoa jurídica — empresa contratada para prestar serviço, regida por Código Civil e contrato.",
  "voluntário": "Pessoa física que presta serviço gratuito formalizado por termo de adesão (Lei 9.608/1998).",
  "RT": "Responsável Técnico — profissional habilitado responsável pela atividade técnica perante o conselho da categoria.",
  "lotação": "Termo do OSCpro para programa de saúde ou centro de custo de alocação do colaborador.",

  // Contratos e parcerias
  "OSC": "Organização da Sociedade Civil — pessoa jurídica do terceiro setor (associação, fundação, cooperativa social).",
  "contrato de gestão": "Instrumento da Lei 9.637/1998 entre Organização Social e ente público para gestão de unidade pública.",
  "termo de fomento": "Instrumento do MROSC (Lei 13.019/2014) onde a OSC propõe a parceria.",
  "termo de colaboração": "Instrumento do MROSC onde o poder público propõe a parceria.",
  "acordo de cooperação": "Instrumento do MROSC sem repasse de recursos.",
  "termo de parceria": "Instrumento da Lei 9.790/1999 (OSCIP) entre OSCIP e Poder Público.",
  "convênio SUS": "Instrumento de cooperação no SUS, com base na Lei 8.080/1990 e LC 141/2012.",
  "plano de trabalho": "Documento previsto no art. 42 da Lei 13.019/2014 que define metas, cronograma e rubricas da parceria.",
  "conta específica": "Conta bancária dedicada à parceria — exigência do art. 51 da Lei 13.019/2014.",

  // Folha de pagamento
  "competência": "Mês ao qual se refere a remuneração ou o registro contábil — princípio do regime de competência (NBC TG 26).",
  "valor bruto": "Remuneração antes de retenções (RIR/2018).",
  "valor líquido": "Quanto efetivamente o prestador recebe após retenções.",
  "cota patronal INSS": "Encargo de 20% sobre folha que cabe ao empregador (Lei 8.212/91 art. 22) — zero se a OSC tem CEBAS.",
  "INSS empregado": "Retenção do beneficiário (Lei 8.212/91 arts. 21/28).",
  "IRRF": "Imposto de renda retido na fonte (RIR/2018).",
  "ISS": "Imposto sobre serviços, de competência municipal (LC 116/2003).",
  "FGTS": "Fundo de Garantia por Tempo de Serviço — depósito de 8% sobre remuneração CLT (Lei 8.036/90).",
  "SAT/RAT": "Contribuição sobre a folha para custeio de acidentes do trabalho (1% a 3%, ajustada pelo FAP).",
  "FAP": "Fator Acidentário de Prevenção — modulador da alíquota de SAT/RAT.",
  "Sistema S": "Contribuições para terceiros (SESC, SENAC, INCRA, SEBRAE, FNDE, etc.) — cerca de 5,8% sobre folha.",
  "taxa de gestão": "Percentual retido pela OSC para custos administrativos da operação da parceria.",
  "holerite": "Demonstrativo de pagamento do empregado (CLT art. 464).",
  "FENABRAN": "Padrão CNAB 240/400 da FEBRABAN — arquivo bancário em lote para pagamento.",
  "portabilidade de salário": "Direito do trabalhador receber em conta de outro banco (Resolução CMN 4.527/2016).",

  // Obrigações acessórias
  "eSocial": "Plataforma única de eventos trabalhistas, previdenciários e fiscais (Decreto 8.373/2014).",
  "EFD-Reinf": "Escrituração fiscal de retenções (IN RFB 2.043/2021).",
  "DCTFWeb": "Confissão de débitos federais relativos a folha (IN RFB 2.005/2021).",
  "FGTS Digital": "Plataforma que substituiu a parte FGTS da GFIP (Lei 8.036/90 + portarias).",
  "ECD": "Escrituração Contábil Digital (IN RFB 2.003/2021).",
  "ECF": "Escrituração Fiscal — substitui a antiga DIPJ (IN RFB 2.004/2021).",
  "DIRBI": "Declaração de Incentivos, Renúncias, Benefícios e Imunidades (IN RFB 2.198/2024).",
  "GFIP": "Guia de FGTS — substituída pelo eSocial e FGTS Digital.",

  // Prestação de contas
  "prestação de contas": "Demonstração da execução da parceria (Lei 13.019/14 arts. 63-72).",
  "demonstrativo da execução": "Receita × despesa por rubrica conforme Lei 13.019/14 art. 63.",
  "conciliação bancária": "Cruzamento entre extrato bancário e razão contábil.",
  "ICP-Brasil": "Infraestrutura de Chaves Públicas Brasileira — base dos certificados digitais (MP 2.200-2/2001).",

  // Contabilidade
  "Patrimônio Social": "Substituto do 'Patrimônio Líquido' em entidade sem finalidade de lucros (ITG 2002 R1 item 9).",
  "superávit": "Resultado positivo da entidade — substitui 'lucro' (ITG 2002 R1 item 9).",
  "déficit": "Resultado negativo — substitui 'prejuízo' (ITG 2002 R1).",
  "subvenção": "Recurso público condicionado a execução, reconhecido como receita conforme execução (NBC TG 07).",
  "imunidade": "Não incidência tributária constitucional — só pode ser revogada por emenda à Constituição.",
  "isenção": "Benefício legal que reduz tributação — pode ser revogada por lei.",
  "recursos com restrição": "Recursos vinculados a finalidade específica — segregação obrigatória pela ITG 2002.",
  "trabalho voluntário": "Atividade não remunerada — deve ser mensurada e divulgada conforme item 19 da ITG 2002.",
  "provisão": "Passivo de prazo ou valor incerto — exige reconhecimento se for provável e estimável (NBC TG 25).",
  "passivo contingente": "Obrigação possível ou de valor não estimável — não vai ao balanço, divulga-se em notas.",
  "depreciação": "Alocação sistemática do valor de um ativo imobilizado ao longo da vida útil (NBC TG 27).",
  "amortização": "Equivalente da depreciação para ativo intangível (NBC TG 04).",

  // Compliance / governança
  "CEBAS": "Certificação de Entidades Beneficentes de Assistência Social — dá imunidade da contribuição patronal (LC 187/2021).",
  "MROSC": "Marco Regulatório das Organizações da Sociedade Civil (Lei 13.019/2014).",
  "Lei do Ato Médico": "Lei 12.842/2013 — define atos privativos do médico.",
  "LGPD": "Lei Geral de Proteção de Dados Pessoais (Lei 13.709/2018).",
  "PLD-FT": "Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo.",
  "COAF": "Conselho de Controle de Atividades Financeiras — vinculado ao Banco Central (Lei 13.974/2020).",
  "PEP": "Pessoa Politicamente Exposta — exige diligência reforçada em transações.",

  // SUS
  "SUS": "Sistema Único de Saúde — instituído pela Lei 8.080/1990.",
  "ASPS": "Ações e Serviços Públicos de Saúde — gastos elegíveis para o cumprimento dos percentuais mínimos (LC 141/2012).",
  "Conselho de Saúde": "Instância deliberativa permanente prevista na Lei 8.142/1990; composição paritária 50% usuários.",
  "SIOPS": "Sistema de Informações sobre Orçamentos Públicos em Saúde.",
  "CNES": "Cadastro Nacional de Estabelecimentos de Saúde — base oficial para comprovação de atendimento ao SUS.",
};
