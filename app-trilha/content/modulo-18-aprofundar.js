/* MÓDULO 18 — Para se aprofundar
   Fontes:
   - 04-bibliografia/livros.md
   - 04-bibliografia/artigos-academicos.md
   - 04-bibliografia/cursos-certificacoes.md
   - 05-fontes-oficiais/governo-federal.md
   - 05-fontes-oficiais/conselhos-profissionais.md
   - 05-fontes-oficiais/institutos-pesquisa.md */

const MODULO_18 = {
  id: "m18",
  numero: 18,
  icone: "📚",
  titulo: "Para se aprofundar",
  licoes: [
    {
      id: "m18-l01",
      titulo: "Bibliografia — livros que valem a pena",
      umaLinha:
        "Olak & Nascimento é a referência clássica de contabilidade do 3º setor. Eduardo Szazi é referência jurídica. CFC e CRCs publicam manuais institucionais de qualidade.",
      porque:
        "Esta trilha cobriu o essencial. Mas para virar especialista, é preciso ler os clássicos. Esta lição lista o que está verificado em fontes oficiais.",
      fonte: "04-bibliografia/livros.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Esta lição traz a bibliografia <strong>verificada em fontes oficiais</strong>
            (catálogos editoriais, sites de CFC/CRCs, repositórios institucionais). Não inventa
            edições nem títulos.
          </p>

          <h2>A. Contabilidade e finanças do terceiro setor</h2>
          <Tbl
            head={["Título", "Autor(es)", "Editora / Origem"]}
            rows={[
              ["Contabilidade para Entidades Sem Fins Lucrativos (Terceiro Setor)", "Paulo Arnaldo Olak; Diogo Toledo do Nascimento", "Atlas — referência clássica adotada em graduação"],
              ["Contabilidade do Terceiro Setor (e-book)", "Carolina Venturini Marcelino; Larissa Degenhart", "Grupo A / SAGAH"],
              ["Contabilidade Aplicada ao Terceiro Setor (apostila/e-book)", "—", "CRC-SP — material institucional"],
              ["Terceiro Setor — Guia para o Profissional da Contabilidade", "—", "CRC-RS"],
              ["Contabilidade das Entidades do Terceiro Setor", "—", "CRC-PR"],
              ["Contabilidade do Terceiro Setor para as Entidades", "Sindicato dos Contabilistas / CRC-TO", "CRC-TO"],
              ["Manual de procedimentos para o terceiro setor", "—", "CFC, 2015+ (publicação institucional)"],
              ["Fundamentos do Terceiro Setor", "—", "Universidade do Contestado (e-book didático)"],
            ]}
          />

          <h2>B. Marco regulatório (MROSC, OS, OSCIP)</h2>
          <Tbl
            head={["Título", "Origem"]}
            rows={[
              ["Marco Regulatório das Organizações da Sociedade Civil — Lei 13.019/2014", "GIFE — 2020"],
              ["Entenda o MROSC", "Secretaria-Geral da Presidência (manual oficial)"],
              ["Manual MROSC — Gestão de parcerias", "Distrito Federal — 2022"],
              ["MROSC — Marco Regulatório das OSCs (curso/manual)", "ENAP — 2019"],
              ["Manual MROSC — NAJ/AGE", "Núcleo de Assessoramento Jurídico / AGE-MG"],
              ["Entenda o MROSC", "Ministério Público do Estado do Ceará — 2022"],
            ]}
          />

          <h2>C. Direito do terceiro setor</h2>
          <Tbl
            head={["Título", "Autor", "Editora"]}
            rows={[
              ["Terceiro Setor: Regulação no Brasil", "Eduardo Szazi", "Peirópolis (várias edições)"],
              ["Terceiro Setor — Temas Polêmicos, Vol. 1", "Eduardo Szazi (org.)", "Peirópolis"],
              ["Terceiro Setor — Temas Polêmicos, Vol. 2", "Eduardo Szazi (org.)", "Peirópolis"],
              ["Manual de ONGs — Guia Prático", "Marcos Kisil; Mário Aquino Alves; Marília Barbosa; Maria Cristina G. de Oliveira", "FGV Editora, 2001"],
              ["Manual do Terceiro Setor", "—", "ABONG"],
              ["Manual do Terceiro Setor — TCE-SP 2022", "—", "TCE-SP"],
            ]}
          />

          <h2>D. Cartilhas e manuais oficiais (auxiliares)</h2>
          <Tbl
            head={["Título", "Órgão emissor"]}
            rows={[
              ["Guia Prático de Prestação de Contas das Entidades do Terceiro Setor", "MP do Pará"],
              ["Cartilha de Prestação de Contas das Entidades do Terceiro Setor", "MP de Sergipe"],
              ["Manual Básico de Procedimentos de Prestação de Contas", "Prefeitura de Praia Grande/SP"],
              ["Manual de Orientações ao Convenente para Prestação de Contas", "TCU"],
              ["Passos para a Certificação CEBAS Assistência Social", "Ministério do Desenvolvimento e Assistência Social"],
            ]}
          />

          <h2>E. CEBAS, imunidade e filantropia em saúde</h2>
          <Tbl
            head={["Título / Tipo", "Autor / Origem"]}
            rows={[
              ["A Contrapartida do Setor Filantrópico (pesquisa)", "FONIF"],
              ["Relatórios e Pesquisas FONIF", "FONIF"],
              ["CEBAS Saúde: imunidade tributária exige excelência contábil (artigo)", "Portal Contábeis"],
              ["Efeitos da nova Lei do CEBAS (artigo)", "Stucchi (ConJur)"],
              ["Certificação CEBAS regulamentada (artigo técnico)", "Mattos Filho Advogados"],
            ]}
          />

          <h2>F. Referências internacionais (citadas na literatura brasileira)</h2>
          <Tbl
            head={["Autor", "Trabalho", "Pertinência"]}
            rows={[
              ["Lester M. Salamon", "Trabalhos do Johns Hopkins Center for Civil Society Studies — base do Handbook on Non-Profit Institutions in the System of National Accounts (UN, 2003)", "Referência metodológica clássica"],
              ["Peter F. Drucker", "Managing the Non-Profit Organization (HarperCollins, 1990)", "Clássico de gestão aplicada a OSCs"],
              ["Mike Hudson", "Managing Without Profit (Penguin / Directory of Social Change)", "Referência britânica de gestão de OSCs"],
            ]}
          />

          <Callout kind="warn" label="Atenção a edições">
            <p>
              Edições mais recentes podem ter atualizações (CEBAS-LC 187/2021, Decreto 11.948/2024
              MROSC, NBC RES 29/2024 ITG 2002). <strong>Verificar a edição</strong> do livro
              contra essas normas. Edições anteriores a 2022-2024 podem estar desatualizadas em
              pontos centrais.
            </p>
          </Callout>

          <h2>O que ainda falta na biblioteca</h2>
          <ul>
            <li>Bibliografia técnica de gestão hospitalar pública (Coleção Progestores CONASS)</li>
            <li>Direito previdenciário aplicado (Marcus Orione, Wladimir Novaes Martinez)</li>
            <li>Direito tributário do 3º setor (Hugo de Brito Machado, Roque Carrazza, Aliomar Baleeiro)</li>
            <li>Direito do trabalho aplicado a saúde (Maurício Godinho Delgado)</li>
            <li>Governança em fundações (IDIS — Guia de Boas Práticas)</li>
          </ul>
        </>
      ),
      recap: [
        "Olak & Nascimento (Atlas) é a referência clássica brasileira de contabilidade do 3º setor.",
        "Eduardo Szazi (Peirópolis) é referência jurídica do 3º setor.",
        "CFC, CRC-RS, CRC-PR, CRC-SP, CRC-TO publicam manuais institucionais de qualidade.",
        "TCE-SP tem Manual do Terceiro Setor 2022 muito utilizado.",
        "Para CEBAS: FONIF + artigos técnicos de Mattos Filho, Stucchi (ConJur).",
        "Internacionais clássicos: Salamon, Drucker, Hudson.",
        "Verificar edição contra atualizações 2022-2024 (CEBAS, MROSC, ITG 2002).",
      ],
      glossarioLicao: [
        ["FONIF", "Fórum Nacional das Instituições Filantrópicas — referência de pesquisa em CEBAS."],
        ["GIFE", "Grupo de Institutos, Fundações e Empresas — entidade de referência no investimento social."],
        ["ABONG", "Associação Brasileira de Organizações Não Governamentais."],
      ],
    },

    {
      id: "m18-l02",
      titulo: "Artigos, periódicos e bases de pesquisa",
      umaLinha:
        "SciELO, SPELL, BDTD e Catálogo CAPES dão acesso a pesquisa acadêmica brasileira. Periódicos-chave: RCF (USP), RAP (FGV), Revista Contemporânea de Contabilidade (UFSC).",
      porque:
        "Para questões específicas (ex.: jurisprudência sobre pejotização médica, evolução da ITG 2002), a literatura acadêmica brasileira é vasta e gratuita. Saber buscar bem economiza tempo.",
      fonte: "04-bibliografia/artigos-academicos.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <h2>Bases de pesquisa acadêmica brasileiras</h2>
          <Tbl
            head={["Base", "Conteúdo"]}
            rows={[
              ["SciELO Brasil", "Periódicos científicos brasileiros peer-reviewed em todas as áreas; gratuita e em acesso aberto"],
              ["SPELL", "Periódicos brasileiros de Administração, Contabilidade, Turismo — agrega o que SciELO não cobre nessas áreas"],
              ["BDTD (Biblioteca Digital de Teses e Dissertações)", "Teses e dissertações de programas de pós-graduação stricto sensu, desde 1987"],
              ["Catálogo de Teses e Dissertações da CAPES", "Sistema oficial de busca da Coordenação"],
              ["Portal de Periódicos CAPES", "Acesso institucional a milhares de periódicos nacionais e internacionais"],
              ["Repositório do Conhecimento do IPEA", "Pesquisas sobre economia, políticas públicas, terceiro setor — Notas Técnicas relevantes ao MROSC"],
              ["Dados Abertos CAPES", "Dados estatísticos abertos, incluindo catálogo de teses"],
            ]}
          />

          <h2>Periódicos de Contabilidade</h2>
          <Tbl
            head={["Periódico", "IES / Editora", "Foco"]}
            rows={[
              ["Revista Contabilidade & Finanças (RCF)", "FEA-USP", "Contabilidade, controladoria, atuária, finanças (Qualis A2/A1)"],
              ["Revista Contemporânea de Contabilidade (RCC)", "UFSC", "Contabilidade financeira, gerencial, controladoria, terceiro setor"],
              ["Revista Contabilidade, Gestão e Governança (CGG)", "UnB / UFPB / UFRN", "Contabilidade, governança, terceiro setor"],
              ["Revista de Educação e Pesquisa em Contabilidade (REPeC)", "ABRACICON / CFC", "Educação contábil + pesquisa"],
              ["Revista Contabilidade Vista & Revista", "UFMG", "Tradicional contabilidade"],
            ]}
          />

          <h2>Periódicos de Administração Pública e Terceiro Setor</h2>
          <Tbl
            head={["Periódico", "IES / Editora", "Foco"]}
            rows={[
              ["Revista de Administração Pública (RAP)", "EBAPE-FGV", "Administração pública, governança, terceiro setor (Qualis A1)"],
              ["Administração Pública e Gestão Social (APGS)", "UFV", "Adm. pública e gestão social, com foco em parcerias e 3º setor"],
              ["Revista de Administração Contemporânea (RAC)", "ANPAD", "Pesquisa em administração ampla"],
              ["Revista de Administração de Empresas (RAE)", "EAESP-FGV", "Pesquisa em administração e estratégia"],
              ["Revista do Serviço Público (RSP)", "ENAP", "Adm. pública, gestão estatal, terceiro setor"],
            ]}
          />

          <h2>Periódicos jurídicos relevantes</h2>
          <ul>
            <li><strong>Revista Tributária e de Finanças Públicas</strong> (RT/Thomson Reuters) — Direito tributário aplicável (CEBAS, imunidade)</li>
            <li><strong>Revista de Direito Administrativo</strong> (FGV) — MROSC, contratos administrativos</li>
            <li><strong>Revista CEJ</strong> (Conselho da Justiça Federal)</li>
            <li><strong>Revista IBET</strong> (Instituto Brasileiro de Estudos Tributários)</li>
            <li><strong>Migalhas</strong> e <strong>ConJur</strong> — análises atualizadas (não Qualis, mas amplamente referenciadas)</li>
          </ul>

          <h2>Termos de busca recomendados</h2>
          <Tbl
            head={["Linha de pesquisa", "Termos de busca"]}
            rows={[
              ["Conformidade ITG 2002", "'ITG 2002' + 'terceiro setor' + 'conformidade'"],
              ["Governança em OSCs", "'governança' + 'terceiro setor' + ('transparência' OR 'accountability')"],
              ["Captação de recursos", "'captação' + 'terceiro setor' + 'evidenciação'"],
              ["Imunidade tributária", "'imunidade' + ('art. 150' OR 'CEBAS') + 'OSC'"],
              ["MROSC e parcerias", "'MROSC' + 'Lei 13.019' + ('parceria' OR 'termo de fomento')"],
              ["Voluntariado contabilizado", "'voluntariado' + 'ITG 2002' + 'valor justo'"],
              ["OS na saúde", "'Organização Social' + 'saúde' + ('contrato de gestão' OR 'ADI 1923')"],
            ]}
          />
        </>
      ),
      recap: [
        "Bases gratuitas: SciELO, SPELL, BDTD, Catálogo CAPES, Repositório IPEA.",
        "Periódicos contábeis-chave: RCF (USP), Contemporânea de Contabilidade (UFSC), CGG.",
        "Periódicos de adm. pública e 3º setor: RAP (FGV), APGS (UFV), RSP (ENAP).",
        "Jurídico: Revista Tributária, RDA, Migalhas, ConJur.",
        "Termos de busca específicos por linha de pesquisa.",
      ],
      glossarioLicao: [
        ["SciELO", "Scientific Electronic Library Online — biblioteca de periódicos brasileiros."],
        ["SPELL", "Scientific Periodicals Electronic Library — foco em Administração e Contabilidade."],
        ["BDTD", "Biblioteca Digital Brasileira de Teses e Dissertações."],
        ["Qualis", "Sistema CAPES de classificação da qualidade de periódicos."],
      ],
    },

    {
      id: "m18-l03",
      titulo: "Cursos e certificações",
      umaLinha:
        "CFC oferece programa permanente de Educação Profissional Continuada (EPC). CRCs estaduais oferecem cursos com certificado válido. Há cursos privados especializados em 3º setor (GESC, UniEducar, COAD, CEFIS).",
      porque:
        "EPC é obrigatória para auditores e responsáveis técnicos. Para quem trabalha com OSC-saúde, vale priorizar cursos do CFC/CRCs e do conteúdo do Escola Aberta do 3º Setor.",
      fonte: "04-bibliografia/cursos-certificacoes.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <h2>Cursos institucionais — CFC</h2>
          <Tbl
            head={["Curso/Programa", "Modalidade"]}
            rows={[
              ["Catálogo de cursos do CFC — programa permanente de Educação Profissional Continuada (EPC)", "Online (várias temáticas, incluindo 3º setor)"],
              ["Programa de Educação Profissional Continuada (EPC) — pontuação obrigatória para auditores e RTs", "Reconhecimento oficial (regulado por NBC PG 12)"],
            ]}
          />

          <h2>Cursos institucionais — CRCs</h2>
          <Tbl
            head={["CRC", "Curso destacado"]}
            rows={[
              ["CRC-MG", "Contabilidade no Terceiro Setor (EaD)"],
              ["CRC-SP", "Apostila/cursos sobre Contabilidade Aplicada ao Terceiro Setor (material institucional)"],
              ["CRC-SC", "Material e palestras (Prof. Nei José de Macêdo Lemos)"],
              ["CRC-RS", "Livro/curso 'Terceiro Setor: Guia para o Profissional da Contabilidade'"],
              ["CRC-PR", "Livro 'Contabilidade das Entidades do Terceiro Setor' + cursos correlatos"],
              ["CRC-TO", "Apostila 'Contabilidade do 3º Setor'"],
            ]}
          />
          <Callout kind="info" label="EPC válida">
            <p>
              CRCs estaduais oferecem cursos com certificado <strong>válido para EPC</strong>
              (educação continuada) — checar pontuação e calendário no site do CRC do estado da OSC.
            </p>
          </Callout>

          <h2>Cursos privados especializados em 3º setor</h2>
          <Tbl
            head={["Provedor", "Curso"]}
            rows={[
              ["Instituto GESC", "Contabilidade no Terceiro Setor (para contadores e gestores de OSCs)"],
              ["UniEducar", "Contabilidade e Tributação no Terceiro Setor (EaD certificado)"],
              ["COAD Educação", "Contabilidade para o Terceiro Setor (EaD)"],
              ["Escola Aberta do 3º Setor (parceria SEBRADES)", "Contabilidade do Terceiro Setor; Governança e Contabilidade; Noções Básicas da Lei 13.019/14 — MROSC; outros"],
              ["CEFIS", "Contabilidade das Entidades do Terceiro Setor"],
              ["Estude Sem Fronteiras", "Contabilidade no Terceiro Setor — 180 horas (online)"],
            ]}
          />

          <h2>Captação de recursos — formação</h2>
          <Tbl
            head={["Provedor", "Conteúdo"]}
            rows={[
              ["ABCR — Associação Brasileira de Captadores de Recursos", "Programa de cursos contínuos: Introdução à Profissão; cursos com Audisa, Unigranrio, Ricardo Falcão; Captamos"],
              ["Festival ABCR", "Evento anual de capacitação intensiva"],
              ["Captamos (plataforma ABCR)", "Cursos sobre captação"],
            ]}
          />

          <h2>Escolas de governo e administração pública</h2>
          <Tbl
            head={["Provedor", "Conteúdo"]}
            rows={[
              ["ENAP — Escola Nacional de Administração Pública", "MROSC — Marco Regulatório das OSCs (manual/curso, 2019)"],
              ["ENAP — Escola Virtual de Governo", "Cursos abertos sobre parcerias, prestação de contas, controle interno"],
            ]}
          />
        </>
      ),
      recap: [
        "CFC tem programa permanente de Educação Profissional Continuada (EPC).",
        "CRCs estaduais oferecem cursos com certificado válido para EPC.",
        "Cursos privados: GESC, UniEducar, COAD, Escola Aberta do 3º Setor, CEFIS.",
        "Captação de recursos: ABCR e Captamos.",
        "Adm. pública: ENAP e Escola Virtual de Governo.",
      ],
      glossarioLicao: [
        ["EPC", "Educação Profissional Continuada — pontuação obrigatória para auditores e RTs."],
        ["NBC PG 12", "Norma do CFC sobre EPC."],
        ["ABCR", "Associação Brasileira de Captadores de Recursos."],
        ["ENAP", "Escola Nacional de Administração Pública."],
      ],
    },

    {
      id: "m18-l04",
      titulo: "Fontes oficiais — onde verificar",
      umaLinha:
        "Planalto (legislação), Receita Federal (tributário e SPED), Ministério da Saúde (CEBAS, SUS), STF/STJ/TST (jurisprudência), Tribunais de Contas, ANPD (LGPD), COAF (PLD-FT). Tudo em .gov.br.",
      porque:
        "Em consultoria, a regra é citar fonte oficial. Saber onde está cada coisa economiza tempo e dá segurança técnica. URLs .gov.br são a referência — desconfiar de cópias não-oficiais.",
      fonte: "05-fontes-oficiais/governo-federal.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <h2>Legislação e atos normativos</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["Planalto — Portal da Legislação", "Texto integral atualizado de leis e decretos federais"],
              ["Diário Oficial da União (DOU) / Imprensa Nacional", "Publicação oficial; busca por edição e por matéria"],
              ["Câmara dos Deputados — projetos de lei", "Tramitação e textos"],
              ["Senado Federal — projetos de lei", "Tramitação e textos"],
              ["STF — Pesquisa de jurisprudência", "Acórdãos, súmulas vinculantes, ADIs (ex.: ADI 1923, ADI 7.222)"],
              ["STJ — Pesquisa de jurisprudência", "Acórdãos"],
              ["TST — Súmulas e OJs", "Para Direito do Trabalho aplicado"],
            ]}
          />

          <h2>MROSC e parcerias</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["Secretaria-Geral da PR — Diálogos com a Sociedade Civil", "Página oficial sobre MROSC, parcerias, capacitação"],
              ["Mapa das OSCs (IPEA)", "Base pública de OSCs ativas — consulta por município, área, qualificação"],
              ["TransfereGov (antigo SICONV)", "Portal federal de convênios, contratos de repasse e termos de parceria"],
              ["Portal da Transparência (CGU)", "Dados sobre repasses federais e parcerias"],
            ]}
          />

          <h2>Tributário e Previdenciário</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["Receita Federal do Brasil (RFB)", "Normas, instruções, simuladores"],
              ["e-CAC", "Atendimento Virtual da RFB (declarações, consultas, regularidade)"],
              ["SPED — Sistema Público de Escrituração Digital", "Página central com ECD, ECF, EFD-Reinf, eSocial"],
              ["eSocial — Portal Empresa", "Plataforma e leiautes oficiais"],
              ["EFD-Reinf", "Manual + leiautes"],
              ["DCTFWeb", "Manual + acesso"],
              ["DIRBI", "Manual + IN RFB 2.198/2024"],
              ["PGFN — Procuradoria-Geral da Fazenda Nacional", "Pareceres sobre imunidades de OSC"],
              ["CARF — Conselho Administrativo de Recursos Fiscais", "Decisões sobre tributos federais"],
            ]}
          />

          <h2>Trabalho e Previdência</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["Ministério do Trabalho e Emprego (MTE)", "Normas trabalhistas, NRs, cadastros (CTPS, RAIS, CAGED)"],
              ["CTPS Digital", "Atual — eSocial integrado"],
              ["Caixa Econômica Federal — FGTS Digital", "Página oficial do FGTS Digital"],
              ["INSS — Previdência Social", "Tabela RGPS, salário-mínimo previdenciário, alíquotas"],
              ["MPT — Ministério Público do Trabalho", "Atuação em pejotização, voluntariado, terceirização"],
            ]}
          />

          <h2>Saúde Pública (SUS)</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["Ministério da Saúde", "Página principal"],
              ["DATASUS", "Dados, sistemas (CNES, SIA, SIH, SIM)"],
              ["CNES — Cadastro Nacional de Estabelecimentos de Saúde", "Consulta pública"],
              ["DenaSUS — Dep. Nacional de Auditoria do SUS", "Página oficial; manuais e relatórios"],
              ["CEBAS-Saúde (Ministério da Saúde)", "Portaria, formulários, requerimento"],
              ["Conselho Nacional de Saúde (CNS)", "Site oficial; resoluções (Resolução CNS 453/2012)"],
              ["Biblioteca Virtual em Saúde — Saúde Pública", "Documentos técnicos"],
            ]}
          />

          <h2>CEBAS por área</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["MDS — Min. do Desenvolvimento e Assistência Social", "CEBAS-Assistência Social"],
              ["CEBAS — MDS (Cartilhas)", "Passos para certificação"],
              ["CNAS — Conselho Nacional de Assistência Social", "Resoluções (tipologia, normas)"],
              ["MEC — Min. da Educação", "CEBAS-Educação"],
              ["e-CEBAS Educação", "Sistema de requerimento"],
              ["Dados Abertos — CEBAS", "Lista de entidades certificadas"],
            ]}
          />

          <h2>Anti-corrupção e PLD-FT</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["CGU — Controladoria-Geral da União", "Política anti-corrupção, integridade"],
              ["COAF — Conselho de Controle de Atividades Financeiras (vinculado ao Banco Central)", "Comunicações de operações suspeitas"],
              ["Banco Central do Brasil (BCB)", "Resoluções CMN, sistemas de pagamento, FENABRAN"],
            ]}
          />

          <h2>Controle externo (Tribunais de Contas)</h2>
          <Tbl
            head={["Tribunal", "Competência"]}
            rows={[
              ["TCU — Tribunal de Contas da União", "Recursos federais, prestação de contas, acórdãos sobre OSCs"],
              ["TCEs (Estaduais) e TCMs (Municipais)", "Recursos estaduais e municipais"],
              ["TCE-SP (referência por volume e doutrina aplicada ao 3º setor)", "Manuais e cartilhas relevantes"],
            ]}
          />

          <h2>Proteção de Dados e Cibersegurança</h2>
          <Tbl
            head={["Fonte", "Conteúdo"]}
            rows={[
              ["ANPD — Autoridade Nacional de Proteção de Dados", "Resoluções, guias, fiscalização LGPD"],
              ["Resolução ANPD 19/2024", "Transferência internacional — cláusulas-padrão"],
              ["GSI/PR — Gabinete de Segurança Institucional", "Normas de segurança da informação no setor público"],
              ["ITI — Instituto Nacional de Tecnologia da Informação", "ICP-Brasil, certificação digital"],
            ]}
          />

          <h2>Cuidados de uso</h2>
          <Callout kind="warn" label="Boas práticas">
            <ol>
              <li><strong>.gov.br é a referência</strong> — desconfiar de cópias não-oficiais com URL diferente</li>
              <li><strong>Verificar data de publicação</strong> em normas e manuais — algumas páginas mantêm versões antigas</li>
              <li><strong>Acompanhar atualizações</strong> — ANPD, RFB e Ministério da Saúde publicam atos com frequência mensal</li>
              <li><strong>Citar URL oficial</strong> em pareceres e prestações de contas — fortalece o argumento</li>
            </ol>
          </Callout>
        </>
      ),
      recap: [
        "Legislação federal: Planalto + DOU + Câmara/Senado + STF/STJ/TST.",
        "Tributário: RFB, e-CAC, SPED, PGFN, CARF.",
        "Trabalho: MTE, CTPS Digital, FGTS Digital, INSS, MPT.",
        "SUS: Min. da Saúde, DATASUS, CNES, DenaSUS, CNS.",
        "CEBAS: por eixo (Saúde MS; Educação MEC e-CEBAS; Assistência Social MDS).",
        "Controle externo: TCU + TCEs + TCMs (TCE-SP é referência).",
        "Sempre verificar .gov.br — desconfiar de cópias.",
      ],
      glossarioLicao: [
        ["e-CAC", "Atendimento Virtual da Receita Federal."],
        ["DATASUS", "Departamento de Informática do SUS — guarda os sistemas (CNES, SIA, SIH)."],
        ["CARF", "Conselho Administrativo de Recursos Fiscais — última instância administrativa de tributos federais."],
        ["TCM", "Tribunal de Contas dos Municípios (em alguns estados, separado do TCE)."],
      ],
    },

    {
      id: "m18-l05",
      titulo: "Encerramento — o que esta trilha cobriu",
      umaLinha:
        "Em 18 módulos e dezenas de lições, do conceito básico de OSC à prestação de contas avançada — toda a base para entender consultoria contábil/RH em OSC-saúde municipal.",
      porque:
        "Concluir bem é tão importante quanto começar. Vale revisitar o mapa do que foi aprendido — para fixar e identificar o que ainda merece aprofundamento.",
      fonte: "Estrutura da trilha · INDICE.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Você chegou ao fim da trilha. Vale a pena olhar para trás e ver o caminho percorrido.
          </p>

          <h2>O que foi coberto</h2>

          <h3>Bloco 1 — O terreno (Módulos 1 a 8)</h3>
          <ul>
            <li><strong>M1 Fundamentos</strong> — o que é OSC, como o dinheiro chega na OSC de saúde</li>
            <li><strong>M2 Tipos jurídicos</strong> — Associação, Fundação, OS, OSCIP</li>
            <li><strong>M3 MROSC</strong> — termo de fomento, colaboração, plano de trabalho, conta específica</li>
            <li><strong>M4 SUS</strong> — Lei Orgânica, Conselhos, financiamento (LC 141)</li>
            <li><strong>M5 Imunidade e CEBAS</strong> — imunidade × isenção, LC 187/2021, Decreto 11.791/2023</li>
            <li><strong>M6 Pessoas</strong> — RPA, PJ, CLT, voluntariado</li>
            <li><strong>M7 Profissões reguladas</strong> — Lei do Ato Médico, Lei da Enfermagem</li>
            <li><strong>M8 Conformidade</strong> — LGPD, PLD-FT</li>
          </ul>

          <h3>Bloco 2 — A contabilidade (Módulos 9 a 12)</h3>
          <ul>
            <li><strong>M9 Contabilidade</strong> — ITG 2002, NBC TG 07</li>
            <li><strong>M10 NBCs</strong> — TG 26, TG 1000, TG 25, TG 27, TG 04, TG 16</li>
            <li><strong>M11 Plano de contas</strong> — modelo conceitual, segregação por restrição, centros de custo, integração folha-contábil</li>
            <li><strong>M12 Demonstrações</strong> — BP, DRE, DMPL, DFC, Notas Explicativas</li>
          </ul>

          <h3>Bloco 3 — A operação (Módulos 13 a 18)</h3>
          <ul>
            <li><strong>M13 Folha</strong> — configuração, RPA, CLT, calendário mensal</li>
            <li><strong>M14 Acessórias</strong> — eSocial, EFD-Reinf, DCTFWeb, FGTS Digital, ECD, ECF, DIRBI</li>
            <li><strong>M15 Prestação de contas</strong> — MROSC, contrato de gestão, CEBAS, Conselho de Saúde</li>
            <li><strong>M16 Governança</strong> — papéis, assinatura digital, contratos com prestadores</li>
            <li><strong>M17 Negócio</strong> — proposta de valor, ICP, serviços, preço, concorrência</li>
            <li><strong>M18 Aprofundar</strong> — bibliografia, artigos, cursos, fontes oficiais</li>
          </ul>

          <h2>O que cada bloco te dá</h2>
          <Tbl
            head={["Bloco", "O que você consegue fazer agora"]}
            rows={[
              ["1 — Terreno", "Ler um contrato de gestão e identificar fundamentos. Saber a diferença entre imunidade e isenção. Conhecer riscos de pejotização, voluntariado mal feito e dados sensíveis."],
              ["2 — Contabilidade", "Ler uma DRE de OSC sem se assustar. Saber por que recursos a executar ficam no passivo. Entender por que bens cedidos não vão ao Imobilizado."],
              ["3 — Operação", "Saber o calendário de fechamento mensal. Conhecer os documentos de uma prestação de contas MROSC. Distinguir as instâncias (gestor, Conselho, TCE)."],
            ]}
          />

          <h2>Limitações honestas desta trilha</h2>
          <Callout kind="warn" label="O que ela NÃO faz">
            <ul>
              <li>Não substitui parecer técnico em caso concreto — sempre consultar contador/advogado habilitado para situação real</li>
              <li>Não cobre tudo: gestão hospitalar, captação de recursos, cooperativismo, modelos contratuais municipais específicos ficaram fora</li>
              <li>Pode estar desatualizada em pontos específicos — sempre verificar a data da peça-fonte (frontmatter)</li>
              <li>Reflete a realidade de OSC-saúde municipal — outras áreas (educação, assistência, cultura) têm regimes próprios</li>
            </ul>
          </Callout>

          <h2>Como continuar aprendendo</h2>
          <Callout kind="success" label="Recomendações práticas">
            <ol>
              <li><strong>Ler um livro clássico</strong> (Olak & Nascimento, ou Eduardo Szazi)</li>
              <li><strong>Acompanhar uma fonte oficial</strong> mensalmente (RFB, Ministério da Saúde, CFC)</li>
              <li><strong>Fazer um curso CRC</strong> com pontuação para EPC se você tiver inscrição CRC</li>
              <li><strong>Ler acórdãos</strong> do TCU/TCE/TST sobre temas relevantes — jurisprudência ensina muito</li>
              <li><strong>Acompanhar pesquisa acadêmica</strong> via SciELO/SPELL/BDTD para temas específicos</li>
              <li><strong>Acompanhar a base de conhecimento mamede</strong> — esta trilha foi construída sobre ela</li>
            </ol>
          </Callout>

          <h2>Se você é leigo absoluto que chegou até aqui</h2>
          <p>
            Parabéns. Você agora <strong>entende a estrutura</strong> de um trabalho que envolve
            direito, contabilidade, RH e governança ao mesmo tempo. Sabe os nomes das peças, sabe
            como elas se conectam e sabe onde buscar quando precisar de mais profundidade.
          </p>
          <p>
            A partir daqui, qualquer documento técnico do setor (uma cartilha do TCE, uma
            instrução normativa da RFB, um parecer sobre CEBAS) deve fazer sentido — mesmo que
            ainda exija leitura cuidadosa.
          </p>
          <p>
            E se você é profissional do setor: bem-vindo. Esta trilha é o ponto de partida
            para uma vida inteira de aprendizado contínuo no terceiro setor.
          </p>
        </>
      ),
      recap: [
        "18 módulos cobriram do básico (o que é OSC) ao avançado (prestação de contas).",
        "Três blocos: o terreno, a contabilidade, a operação.",
        "Limitações: não substitui parecer técnico; não cobre tudo; pode desatualizar.",
        "Para continuar: livros clássicos + fontes oficiais mensalmente + cursos CRC + jurisprudência + pesquisa acadêmica.",
        "Estrutura aprendida permite ler qualquer documento técnico do setor com mais segurança.",
      ],
      glossarioLicao: [
        ["EPC", "Educação Profissional Continuada — para auditores e RTs contábeis."],
        ["Frontmatter", "Bloco YAML no início de cada arquivo .md com metadados (data, status, autor)."],
        ["Base de conhecimento mamede", "Repositório Markdown de referência que sustenta esta trilha."],
      ],
    },
  ],
};
