/* MÓDULO 14 — Obrigações acessórias
   Fontes:
   - 02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md
   - 02-contabilidade/obrigacoes-acessorias/ecd-escrituracao-contabil-digital.md
   - 02-contabilidade/obrigacoes-acessorias/ecf-escrituracao-contabil-fiscal.md
   - 02-contabilidade/obrigacoes-acessorias/dirbi.md */

const MODULO_14 = {
  id: "m14",
  numero: 14,
  icone: "🧾",
  titulo: "Obrigações acessórias digitais",
  licoes: [
    {
      id: "m14-l01",
      titulo: "eSocial, EFD-Reinf, DCTFWeb e FGTS Digital — o quarteto da folha",
      umaLinha:
        "Quatro sistemas vinculados ao SPED concentram as obrigações da folha: eSocial (vínculos e folha), EFD-Reinf (retenções), DCTFWeb (confissão de débitos), FGTS Digital (recolhimento) — interdependentes e mensais.",
      porque:
        "São obrigatórios mesmo para OSC imune. Atrasar um bloqueia o próximo, em cadeia. Conhecer o quarteto evita autuações por descumprimento formal.",
      fonte: "02-contabilidade/obrigacoes-acessorias/esocial-efd-reinf-dctfweb.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A operação de folha no Brasil é instrumentalizada por <strong>quatro sistemas
            digitais</strong> ligados ao <strong>SPED</strong> (Sistema Público de Escrituração
            Digital): eSocial, EFD-Reinf, DCTFWeb e FGTS Digital. Esses sistemas substituíram
            declarações tradicionais (GFIP, RAIS, CAGED, DIRF, DCTF tradicional) e formam o
            <strong> núcleo das obrigações acessórias</strong> mensais.
          </p>

          <h2>1. eSocial — repositório central de eventos</h2>
          <Tbl
            head={["Aspecto", "Conteúdo"]}
            rows={[
              ["Marco legal", "Decreto nº 8.373/2014"],
              ["Função", "Repositório central de eventos: admissão, desligamento, alteração contratual, folha mensal, afastamento, etc."],
              ["Tipos de evento", "Periódicos (folha mensal, fechamento) e não-periódicos (admissão, desligamento)"],
              ["Quem entrega", "Toda OSC com empregado, dirigente remunerado ou prestador autônomo retido"],
              ["Periodicidade", "Eventos contínuos; fechamento mensal"],
            ]}
          />

          <h2>2. EFD-Reinf — retenções de tributos federais</h2>
          <Tbl
            head={["Aspecto", "Conteúdo"]}
            rows={[
              ["Marco legal", "IN RFB nº 2.043/2021"],
              ["Função", "Reportar retenções que NÃO decorrem da folha: PIS/COFINS/CSLL retidos, IRRF de PJ, contribuições previdenciárias de cooperativas"],
              ["Substituição", "Substituiu boa parte da DIRF (extinta a partir de 2024)"],
              ["Quem entrega", "Toda OSC que faz retenção, INCLUSIVE imune ou isenta (com ressalvas pontuais)"],
              ["Periodicidade", "Mensal"],
            ]}
          />

          <h2>3. DCTFWeb — confissão de débitos</h2>
          <Tbl
            head={["Aspecto", "Conteúdo"]}
            rows={[
              ["Marco legal", "IN RFB nº 2.005/2021; IN RFB nº 2.237/2024 (extinguiu a DCTF tradicional a partir de 01/01/2025)"],
              ["Função", "Confessar débitos federais (INSS patronal, IRRF, CSLL, PIS/COFINS retidos), consolidando informações do eSocial e da EFD-Reinf"],
              ["Geração da DARF", "A DCTFWeb gera a guia DARF para pagamento"],
              ["Quem entrega", "Toda OSC com fatos geradores tributários federais (inclusive imunes/isentas, quando há débito ou retenção)"],
              ["Periodicidade", "Mensal"],
            ]}
          />

          <h2>4. FGTS Digital — recolhimento mensal do FGTS</h2>
          <Tbl
            head={["Aspecto", "Conteúdo"]}
            rows={[
              ["Marco legal", "Lei nº 8.036/1990 + regulamentação específica"],
              ["Função", "Recolhimento mensal e movimentação do FGTS"],
              ["Substituição", "Substitui parcialmente a GFIP no que tange ao FGTS"],
              ["Quem entrega", "Todo empregador com vínculo CLT"],
              ["Periodicidade", "Mensal (depósito) e eventos (rescisão, etc.)"],
            ]}
          />

          <h2>Como os quatro se conectam</h2>
          <div className="diagram-wrap">
            <svg viewBox="0 0 700 320" xmlns="http://www.w3.org/2000/svg">
              <rect x="240" y="20" width="220" height="50" rx="8" fill="#d8eaf2" stroke="#1c6e8c" strokeWidth="2"/>
              <text x="350" y="50" fontSize="14" textAnchor="middle" fill="#0c3a4e" fontWeight="600">eSocial (vínculos + folha)</text>

              <rect x="60" y="120" width="220" height="50" rx="8" fill="#fff8d6" stroke="#f0c91d" strokeWidth="2"/>
              <text x="170" y="150" fontSize="13" textAnchor="middle" fill="#6f5b00" fontWeight="600">EFD-Reinf (retenções)</text>

              <rect x="420" y="120" width="220" height="50" rx="8" fill="#e2f3e0" stroke="#4d8b3f" strokeWidth="2"/>
              <text x="530" y="150" fontSize="13" textAnchor="middle" fill="#1d4d1a" fontWeight="600">FGTS Digital (depósitos)</text>

              <rect x="180" y="220" width="220" height="50" rx="8" fill="#fce4e4" stroke="#c44545" strokeWidth="2"/>
              <text x="290" y="250" fontSize="13" textAnchor="middle" fill="#7a1f1f" fontWeight="600">DCTFWeb (confissão)</text>

              <rect x="430" y="240" width="200" height="35" rx="6" fill="#1f2933" stroke="#1f2933" strokeWidth="1"/>
              <text x="530" y="262" fontSize="13" textAnchor="middle" fill="#fff" fontWeight="600">DARF (recolhimento)</text>

              <line x1="280" y1="70" x2="170" y2="120" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow3)"/>
              <line x1="420" y1="70" x2="530" y2="120" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow3)"/>
              <line x1="170" y1="170" x2="290" y2="220" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow3)"/>
              <line x1="380" y1="245" x2="430" y2="255" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow3)"/>

              <defs>
                <marker id="arrow3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#52606d"/>
                </marker>
              </defs>
            </svg>
          </div>

          <h2>Calendário típico</h2>
          <Tbl
            head={["Dia útil aproximado", "Tarefa"]}
            rows={[
              ["Até dia 7 do mês seguinte", "Recolhimento de FGTS via FGTS Digital"],
              ["Até dia 15 do mês seguinte", "Fechamento eSocial; envio EFD-Reinf; geração e confissão DCTFWeb; recolhimento DARF"],
              ["Até dia 20 do mês seguinte", "Fechamento eSocial dos eventos periódicos (S-1299)"],
            ]}
          />

          <h2>Especificidades para entidade imune ou isenta</h2>
          <Callout kind="warn" label="A obrigação acessória independe do regime">
            <ul>
              <li><strong>eSocial e EFD-Reinf</strong>: devem ser entregues mesmo por entidade imune ou isenta — a obrigação independe do regime tributário</li>
              <li><strong>DCTFWeb</strong>: entregue quando há fato gerador (retenções, débitos)</li>
              <li><strong>FGTS Digital</strong>: obrigatório para todo empregador com vínculo CLT, independentemente do regime</li>
              <li><strong>CEBAS</strong> afeta o cálculo da cota patronal, mas <strong>não</strong> afeta a obrigação de entrega — apenas o valor a recolher</li>
            </ul>
          </Callout>

          <Callout kind="danger" label="Riscos comuns">
            <ul>
              <li>Atraso de fechamento eSocial → bloqueia DCTFWeb e DARF</li>
              <li>Inconsistência entre eSocial, EFD-Reinf e folha contábil → impede confissão correta</li>
              <li>Subnotificação de retenções de PJ na EFD-Reinf → omissão fiscal</li>
              <li>Certificado digital expirado durante a janela de fechamento → paralisa a operação</li>
              <li>Não acompanhamento de IN RFB — sistemas mudam frequentemente</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "Quatro sistemas SPED da folha: eSocial (vínculos+folha), EFD-Reinf (retenções), DCTFWeb (confissão), FGTS Digital (recolhimento).",
        "DCTF tradicional foi extinta a partir de 01/01/2025 (IN RFB 2.237/2024).",
        "OSC imune entrega tudo igual — a obrigação acessória não depende do regime tributário.",
        "CEBAS afeta o valor a recolher, não a obrigação de declarar.",
        "Atrasar eSocial bloqueia DCTFWeb que bloqueia DARF — efeito dominó.",
        "Calendário: FGTS dia 7; eSocial+EFD-Reinf+DCTFWeb dia 15; eventos periódicos dia 20.",
      ],
      glossarioLicao: [
        ["SPED", "Sistema Público de Escrituração Digital — guarda-chuva dos sistemas digitais."],
        ["eSocial", "Plataforma única de eventos trabalhistas, previdenciários e fiscais."],
        ["EFD-Reinf", "Escrituração Fiscal Digital de Retenções."],
        ["DCTFWeb", "Declaração de Confissão de Débitos via Web."],
        ["FGTS Digital", "Plataforma que substituiu a parte FGTS da GFIP."],
      ],
    },

    {
      id: "m14-l02",
      titulo: "ECD — Escrituração Contábil Digital",
      umaLinha:
        "ECD é o livro contábil em formato digital transmitido ao SPED — Diário, Razão e demonstrações. Para OSC com receita relevante, é obrigatória; entrega anual até último dia útil de junho.",
      porque:
        "É a foto contábil oficial que a OSC entrega ao governo federal. Sem ela ou com ela errada, ECF e DIRBI ficam comprometidos — efeito em cadeia.",
      fonte: "02-contabilidade/obrigacoes-acessorias/ecd-escrituracao-contabil-digital.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <Term k="ECD">ECD — Escrituração Contábil Digital</Term> é o módulo do SPED que
            <strong> substitui o livro contábil em papel</strong> pela transmissão digital dos
            livros Diário, Razão, Balancetes Diários e Balanços, à Receita Federal.
          </p>
          <p>
            Disciplina vigente: <strong>IN RFB nº 2.003/2021</strong> e atualizações
            (IN 2.146/2023). Marco geral: Decreto-Lei nº 486/1969 (escrituração contábil
            obrigatória).
          </p>

          <h2>Quem está obrigado</h2>
          <Tbl
            head={["Categoria", "Obrigatoriedade"]}
            rows={[
              ["PJ tributada pelo lucro real", "✅ Sim"],
              ["PJ pelo lucro presumido (em algumas hipóteses)", "✅ Sim"],
              ["PJ imunes e isentas com receitas/subvenções acima do limite da IN", "✅ Sim — caso típico de OSC-saúde do nicho"],
              ["Sociedades em conta de participação, condomínios edilícios", "Em casos específicos"],
            ]}
          />

          <Callout kind="info" label="Para o ICP da consultoria">
            <p>
              OSCs gestoras de saúde do nicho (faturamento R$ 5 milhões a R$ 80 milhões) <strong>tipicamente
              atendem ao critério de obrigatoriedade</strong> pelo limite de receita/subvenção e
              pela prestação de contas exigida. A obrigatoriedade da ECD é praticamente certa.
            </p>
          </Callout>

          <h2>Conteúdo da ECD — blocos</h2>
          <Tbl
            head={["Bloco", "Conteúdo"]}
            rows={[
              ["0", "Abertura, identificação, referências"],
              ["I", "Lançamentos contábeis (Diário)"],
              ["J", "Demonstrações contábeis (Balanço, DRE, DMPL, DFC, NE)"],
              ["K", "Conglomerados econômicos (consolidações)"],
              ["9", "Encerramento"],
            ]}
          />

          <h2>Calendário</h2>
          <Tbl
            head={["Item", "Prazo"]}
            rows={[
              ["Período-base", "Ano-calendário (1/jan a 31/dez)"],
              ["Prazo de transmissão", "ÚLTIMO DIA ÚTIL DE JUNHO do ano subsequente — regra geral"],
              ["Eventos especiais (incorporação, fusão, cisão)", "Conforme IN — geralmente prazo específico"],
              ["Retransmissão", "Possível, com regramento próprio"],
            ]}
          />

          <h2>Assinatura digital</h2>
          <Callout kind="warn" label="Responsabilidade do contador">
            <p>
              A ECD deve ser assinada digitalmente por:
            </p>
            <ul>
              <li><strong>Contador</strong> registrado no CRC (e-CNPJ ou e-CPF A1/A3)</li>
              <li><strong>Representante legal</strong> da entidade</li>
            </ul>
            <p>
              A assinatura do contador implica <strong>responsabilidade técnica</strong> pela
              escrituração transmitida — base do regime de responsabilidade técnica contábil.
            </p>
          </Callout>

          <h2>Pontos de atenção em OSC-saúde</h2>
          <Tbl
            head={["Tema", "Detalhe"]}
            rows={[
              ["Plano de contas referencial", "Vinculação ao plano referencial da RFB precisa contemplar contas específicas de OSC (Patrimônio Social com restrição, custo dos serviços beneficentes, etc.)"],
              ["Subvenções (NBC TG 07)", "Reconhecimento conforme execução; receita diferida no passivo refletida no Diário/Razão"],
              ["Imunidades", "NÃO geram lançamento de receita (apenas divulgação em NE)"],
              ["Recursos com restrição", "Segregação no PS visível na ECD"],
              ["Encargos sob CEBAS", "Cota patronal de INSS, SAT/RAT e Sistema S zerados quando certificada"],
              ["Bens cedidos por terceiros", "NÃO vão ao Imobilizado (apenas em NE)"],
            ]}
          />

          <h2>Fluxo operacional típico (anual)</h2>
          <ol>
            <li>Fechamento mensal contábil (mensalmente ao longo do ano)</li>
            <li>Conciliação bancária e patrimonial (mensalmente)</li>
            <li>Levantamento de saldos para fechamento anual (em janeiro)</li>
            <li>Encerramento contábil — transferência de receitas e despesas ao PS (em janeiro)</li>
            <li>Geração de demonstrações e notas explicativas (até abril)</li>
            <li>Aprovação interna em assembleia ou conselho (até maio)</li>
            <li>Auditoria independente quando aplicável (até maio/junho)</li>
            <li>Geração da ECD pelo ERP (junho)</li>
            <li>Validação pelo PVA da Receita (junho)</li>
            <li>Assinatura digital (junho)</li>
            <li>Transmissão ao SPED (até último dia útil de junho)</li>
            <li>Recibo de transmissão arquivado</li>
          </ol>

          <Callout kind="danger" label="Riscos comuns">
            <ul>
              <li>Não se enquadrar como obrigado quando deveria — multa por não-entrega</li>
              <li>Plano de contas referencial mal vinculado — distorce a ECD</li>
              <li>Lançamentos do exercício com pendências — bloqueia transmissão</li>
              <li>Demonstrações inconsistentes com escrituração — Bloco I × J</li>
              <li>Imunidade lançada como receita — distorce ECD</li>
              <li>Bens cedidos como Imobilizado — distorce ativo</li>
              <li>Atraso na entrega — multa expressiva</li>
              <li>Assinatura digital expirada durante a janela</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "ECD = livro contábil digital ao SPED (Diário, Razão, demonstrações).",
        "Disciplina: IN RFB 2.003/2021. Obrigatória para OSC-saúde com receita relevante.",
        "Prazo: último dia útil de junho do ano subsequente.",
        "Assinada por contador (CRC) + representante legal — responsabilidade técnica.",
        "Cuidados em OSC: plano referencial, subvenções (NBC TG 07), imunidade não é receita, bens cedidos fora do Imobilizado.",
      ],
      glossarioLicao: [
        ["ECD", "Escrituração Contábil Digital — substitui livros físicos."],
        ["PVA", "Programa Validador e Assinador — software da RFB para validar e assinar a ECD/ECF antes da transmissão."],
        ["Plano referencial", "Plano de contas padronizado da RFB ao qual o plano da OSC é vinculado."],
      ],
    },

    {
      id: "m14-l03",
      titulo: "ECF — Escrituração Contábil Fiscal",
      umaLinha:
        "ECF substitui a antiga DIPJ; entrega anual até último dia útil de julho. Mesmo OSC imune/isenta entrega — Bloco U declara a condição de imunidade ou isenção.",
      porque:
        "É onde a OSC formalmente declara à RFB sua condição de imune ou isenta. Bloco U mal preenchido pode descaracterizar a condição — risco fiscal grave.",
      fonte: "02-contabilidade/obrigacoes-acessorias/ecf-escrituracao-contabil-fiscal.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>ECF — Escrituração Contábil Fiscal</strong> substitui a antiga DIPJ
            (Declaração de Imposto de Renda da Pessoa Jurídica). Recebe as informações fiscais
            necessárias para apuração de IRPJ e CSLL. Entrega <strong>anual</strong>.
          </p>
          <p>
            Para OSCs imunes ou isentas, a ECF é igualmente obrigatória — embora não haja
            tributação efetiva sobre o lucro, é o instrumento pelo qual a entidade <strong>declara
            à RFB sua condição</strong> e demonstra atendimento aos requisitos legais.
          </p>

          <h2>Quem está obrigado</h2>
          <Tbl
            head={["Categoria", "Obrigatoriedade"]}
            rows={[
              ["PJ em geral", "✅ Sim — exceto exceções pontuais"],
              ["PJ imunes (CF art. 150 VI 'c')", "✅ Sim — declaração de imunidade"],
              ["PJ isentas (Lei 9.532/1997)", "✅ Sim — declaração de isenção"],
              ["Microempresa do Simples Nacional", "❌ Em regra, não (Simples já cobre)"],
              ["PJ inativa", "Substituída pela Declaração de Inatividade"],
            ]}
          />

          <Callout kind="warn" label="Para a maioria das OSCs">
            <p>
              Para a maioria absoluta das OSCs gestoras de saúde, a ECF é <strong>obrigatória</strong>.
              A entidade declara que é imune (de impostos) e/ou isenta (de IRPJ/CSLL),
              demonstrando atendimento aos requisitos do CTN art. 14 e/ou Lei 9.532/1997 art. 15.
            </p>
          </Callout>

          <h2>Estrutura — blocos principais</h2>
          <Tbl
            head={["Bloco", "Conteúdo"]}
            rows={[
              ["0", "Abertura, identificação"],
              ["C", "Informações da escrituração (saldos da ECD são importados aqui)"],
              ["E", "Demonstração do lucro real / presumido / arbitrado"],
              ["J", "Plano de contas e mapeamento ao plano referencial"],
              ["K", "Conta corrente fiscal de prejuízo, base negativa"],
              ["L, M, N, P, Q", "Específicos por regime tributário"],
              ["U", "IMUNES E ISENTAS — informações específicas"],
              ["V, W, X, Y", "Pagamentos exterior, partes ligadas, comércio exterior, gerais"],
              ["9", "Encerramento"],
            ]}
          />

          <h2>O Bloco U — onde a OSC declara sua condição</h2>
          <Callout kind="info" label="Conteúdo do Bloco U">
            <ul>
              <li>Natureza da imunidade ou isenção</li>
              <li>Cumprimento dos requisitos</li>
              <li>Receitas e despesas no formato exigido pela RFB</li>
              <li>Eventuais receitas que excepcionem a imunidade/isenção</li>
            </ul>
            <p>
              A <strong>acuidade do Bloco U</strong> é crítica: erro pode levar à tributação
              efetiva ou à investigação por descumprimento dos requisitos.
            </p>
          </Callout>

          <h2>Calendário — relação ECD → ECF</h2>
          <Callout kind="ex" label="Sequência anual">
            <ul>
              <li><strong>Janeiro–maio</strong>: Fechamento anual e auditoria</li>
              <li><strong>Junho</strong>: Transmissão da ECD (último dia útil)</li>
              <li><strong>Julho</strong>: Geração e transmissão da ECF (último dia útil) — a ECF importa o plano e os saldos da ECD</li>
            </ul>
            <p>
              Inconsistências entre ECD e ECF bloqueiam a transmissão.
            </p>
          </Callout>

          <h2>Imunidade × Isenção na ECF — não confundir</h2>
          <Tbl
            head={["Conceito", "Exemplos", "Tratamento na ECF"]}
            rows={[
              ["Imunidade (constitucional)", "Impostos sobre patrimônio, renda, serviços (art. 150 VI 'c'); cota patronal CEBAS (art. 195 §7º)", "Declaração + atendimento de requisitos"],
              ["Isenção (legal)", "IRPJ/CSLL (Lei 9.532/1997); ISS isento por lei municipal", "Declaração + atendimento de requisitos"],
            ]}
          />
          <Callout kind="warn" label="Fundamento errado invalida a declaração">
            <p>
              Para preencher a ECF corretamente, a OSC precisa <strong>saber qual fundamento</strong>
              ampara cada não-incidência. Fundamento errado pode invalidar a declaração e
              gerar autuação.
            </p>
          </Callout>

          <h2>Riscos comuns</h2>
          <ul>
            <li>Não entregar entendendo que imune/isenta dispensa — <strong>ERRADO</strong></li>
            <li>Bloco U mal preenchido — pode descaracterizar a imunidade/isenção</li>
            <li>Confundir imunidade com isenção</li>
            <li>Plano de contas referencial mal vinculado — bloqueia transmissão</li>
            <li>ECD do período não transmitida — bloqueia ECF</li>
            <li>Receitas estranhas à finalidade não reportadas adequadamente</li>
            <li>Atraso na entrega — multa</li>
          </ul>
        </>
      ),
      recap: [
        "ECF = substituta da antiga DIPJ. Entrega anual até último dia útil de julho.",
        "Disciplina: IN RFB 2.004/2021.",
        "OSC imune/isenta também entrega — Bloco U declara a condição.",
        "Importa dados da ECD — inconsistências bloqueiam.",
        "Confundir imunidade com isenção (fundamento errado) invalida.",
        "Bloco U mal preenchido pode descaracterizar a condição.",
      ],
      glossarioLicao: [
        ["ECF", "Escrituração Contábil Fiscal — substitui a antiga DIPJ."],
        ["Bloco U", "Bloco específico da ECF para entidades imunes e isentas."],
        ["Lei 9.532/1997 art. 15", "Base legal da isenção de IRPJ/CSLL para entidades sem fins lucrativos."],
      ],
    },

    {
      id: "m14-l04",
      titulo: "DIRBI — declarar todos os benefícios fiscais usufruídos",
      umaLinha:
        "DIRBI é declaração mensal (criada em 2024) onde a OSC informa todos os benefícios fiscais federais usufruídos — imunidades, isenções — com valor mensurado. Não é confissão de débito: é transparência fiscal.",
      porque:
        "Para uma OSC com CEBAS, o benefício mensal pode ser de R$ 100 mil+. Não declarar é multa pesada — e o regramento é recente (2024), em assimilação.",
      fonte: "02-contabilidade/obrigacoes-acessorias/dirbi.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>DIRBI — Declaração de Incentivos, Renúncias, Benefícios e Imunidades de
            Natureza Tributária</strong> foi criada em <strong>2024</strong> (IN RFB nº 2.198,
            de 18/06/2024) para que pessoas jurídicas informem à Receita Federal os benefícios
            tributários federais usufruídos.
          </p>
          <p>
            A medida integra o esforço do governo federal de <strong>transparência fiscal</strong>
            sobre o volume de benefícios concedidos.
          </p>

          <Callout kind="warn" label="Norma recente">
            <p>
              A DIRBI é <strong>norma recente</strong> (2024) — sujeita a evolução. Acompanhar
              publicações da RFB para confirmar versão vigente.
            </p>
          </Callout>

          <h2>Quem está obrigado</h2>
          <Tbl
            head={["Categoria", "Obrigatoriedade"]}
            rows={[
              ["PJ que usufruam benefícios fiscais federais", "✅ Sim"],
              ["PJ imunes (constitucionais)", "✅ Sim quando enquadradas no rol"],
              ["PJ isentas", "✅ Sim quando enquadradas no rol"],
              ["PJ sem benefícios", "❌ Não"],
            ]}
          />

          <h2>Conteúdo da DIRBI</h2>
          <Tbl
            head={["Item", "Conteúdo"]}
            rows={[
              ["Identificação do benefício", "Código (conforme tabela da IN) e descrição"],
              ["Base normativa", "Lei, decreto, ato concessório que ampara"],
              ["Período", "Mês de competência"],
              ["Valor do benefício", "Tributo que SERIA devido se não houvesse o benefício"],
              ["Memória de cálculo", "Como o valor foi apurado"],
            ]}
          />

          <h2>Periodicidade</h2>
          <Tbl
            head={["Item", "Prazo"]}
            rows={[
              ["Periodicidade", "Mensal"],
              ["Prazo de transmissão", "Até o 20º dia do segundo mês subsequente ao mês de competência (regra geral)"],
            ]}
          />
          <Callout kind="ex" label="Exemplo de calendário">
            <p>
              DIRBI de janeiro/2026 → entregar até 20/03/2026.
            </p>
          </Callout>

          <h2>Benefícios potencialmente declaráveis (OSC-saúde)</h2>
          <Tbl
            head={["Benefício", "Fundamento", "Mensuração"]}
            rows={[
              ["Imunidade da cota patronal de INSS", "CF art. 195 §7º + LC 187/2021", "20% sobre folha bruta"],
              ["Imunidade do SAT/RAT", "Idem", "1-3% sobre folha (com FAP)"],
              ["Imunidade de Sistema S", "Idem", "~5,8% sobre folha"],
              ["Isenção de IRPJ", "Lei 9.532/1997 art. 15", "Conforme apuração"],
              ["Isenção de CSLL", "Idem", "Conforme apuração"],
              ["Imunidade de impostos federais", "CF art. 150 VI 'c'", "Conforme apuração caso a caso"],
            ]}
          />

          <h2>Memória de cálculo — exemplo CEBAS</h2>
          <Callout kind="ex" label="DIRBI mensal — Imunidade de cota patronal INSS">
            <p>Mês de competência: <strong>Janeiro/2026</strong></p>
            <p>Benefício: Imunidade da cota patronal de INSS (CF art. 195 §7º + LC 187/2021)</p>
            <Tbl
              head={["Item", "Valor"]}
              rows={[
                ["Folha bruta de janeiro/2026", "R$ 500.000,00"],
                ["Alíquota cota patronal INSS", "20%"],
                ["Tributo que seria devido (base imune)", "R$ 100.000,00"],
                ["VALOR DECLARADO COMO BENEFÍCIO USUFRUÍDO", "R$ 100.000,00"],
              ]}
            />
            <p>Procedimento análogo para SAT/RAT, Sistema S, IRPJ, CSLL.</p>
          </Callout>

          <h2>Pontos de atenção</h2>

          <h3>1. DIRBI não é confissão de débito</h3>
          <Callout kind="info" label="Transparência, não cobrança">
            <p>
              A DIRBI <strong>não confessa débito</strong> — declara benefício usufruído. O
              tributo correspondente <strong>não é devido</strong> (a entidade é imune ou
              isenta). É instrumento de transparência fiscal.
            </p>
          </Callout>

          <h3>2. Memória de cálculo arquivada</h3>
          <p>
            Cada valor declarado precisa de memória de cálculo arquivada. Em fiscalização,
            será solicitada.
          </p>

          <h3>3. Calendário operacional</h3>
          <p>
            A periodicidade <strong>mensal</strong> acrescenta uma rotina operacional. Calendário
            interno deve ter folga até o dia 20 do segundo mês subsequente.
          </p>

          <h3>4. Multas por descumprimento</h3>
          <Callout kind="warn" label="Materiais para OSC com benefício alto">
            <p>
              Para OSCs com benefícios materiais (CEBAS de R$ 30 milhões/ano de folha imune =
              R$ 9,6 milhões/ano de benefício declarável), eventuais multas podem ser materiais.
            </p>
          </Callout>

          <h3>5. Consistência com ECF e demais obrigações</h3>
          <p>
            Os valores da DIRBI devem ser consistentes com o que se reporta na ECF (Bloco U)
            e nas notas explicativas das demonstrações contábeis. Inconsistência gera
            questionamento.
          </p>

          <h2>Riscos comuns</h2>
          <ul>
            <li>Não entregar entendendo que imune/isenta dispensa — <strong>ERRADO</strong></li>
            <li>Memória de cálculo ausente ou imprecisa</li>
            <li>Inconsistência entre DIRBI, ECF e Notas Explicativas — autuação</li>
            <li>Atraso na entrega mensal — multa</li>
            <li>Tratar DIRBI como confissão de débito — confusão conceitual</li>
            <li>Não declarar benefício que conste do rol — risco fiscal</li>
          </ul>
        </>
      ),
      recap: [
        "DIRBI = declaração mensal (criada em 2024) dos benefícios fiscais federais usufruídos.",
        "Disciplina: IN RFB 2.198/2024.",
        "Mensal — entrega até dia 20 do 2º mês subsequente.",
        "OSC com CEBAS declara: imunidade INSS, SAT/RAT, Sistema S; isenção IRPJ/CSLL; imunidade do art. 150 VI 'c'.",
        "Não é confissão de débito — é transparência fiscal.",
        "Memória de cálculo deve ser arquivada para cada valor declarado.",
        "Inconsistência com ECF e NE = autuação.",
      ],
      glossarioLicao: [
        ["DIRBI", "Declaração mensal de Incentivos, Renúncias, Benefícios e Imunidades."],
        ["Memória de cálculo", "Documento que mostra como o valor declarado foi apurado."],
        ["Benefício fiscal", "Imunidade, isenção, redução, anistia ou outro mecanismo que reduz a carga tributária."],
      ],
    },
  ],
};
