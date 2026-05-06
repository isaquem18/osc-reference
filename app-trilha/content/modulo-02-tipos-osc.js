/* MÓDULO 2 — Tipos jurídicos de OSC
   Fontes:
   - 01-legislacao/direito-civil/cc-arts-53-69-associacoes-fundacoes.md
   - 01-legislacao/osc-marco-regulatorio/lei-9637-1998-os.md
   - 01-legislacao/osc-marco-regulatorio/lei-9790-1999-oscip.md */

const MODULO_02 = {
  id: "m02",
  numero: 2,
  icone: "🏛️",
  titulo: "Tipos jurídicos de OSC",
  licoes: [
    {
      id: "m02-l01",
      titulo: "Associação e Fundação — as duas formas básicas",
      umaLinha:
        "Associação é união de pessoas para fins não econômicos; Fundação é patrimônio destinado a uma finalidade — diferenças importam para governança e fiscalização.",
      porque:
        "Toda OSC é constituída sob uma dessas formas (ou variações). A escolha define quem manda, quem fiscaliza e como o estatuto pode ser alterado.",
      fonte: "01-legislacao/direito-civil/cc-arts-53-69-associacoes-fundacoes.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            O Código Civil brasileiro (Lei 10.406/2002, arts. 53 a 69) trata das duas formas
            jurídicas mais comuns no terceiro setor: <strong>associação</strong> (arts. 53 a 61)
            e <strong>fundação</strong> (arts. 62 a 69).
          </p>

          <h2>Associação — união de pessoas</h2>
          <p>
            O art. 53 define: <em>"Constituem-se as associações pela união de pessoas que se
            organizem para fins não econômicos."</em> Em linguagem simples: um grupo de pessoas
            se junta para fazer alguma coisa que não é ganhar dinheiro para si.
          </p>
          <p>
            Pode ter receitas (pode receber doações, contraprestações, repasses), mas o que ela
            <strong> não pode</strong> é dividir o resultado entre os associados. A constituição
            é por <strong>estatuto</strong> registrado em Cartório de Pessoas Jurídicas.
          </p>

          <h3>O que o estatuto precisa dizer (art. 54)</h3>
          <ul>
            <li>Denominação, fins, sede, duração</li>
            <li>Requisitos de admissão, demissão e exclusão de associados</li>
            <li>Direitos e deveres dos associados</li>
            <li>Fontes de recursos</li>
            <li>Funcionamento dos órgãos deliberativos</li>
            <li>Condições de alteração estatutária e dissolução</li>
            <li>Forma de gestão e aprovação de contas</li>
          </ul>

          <h2>Fundação — patrimônio destinado a uma finalidade</h2>
          <p>
            A fundação é uma criação diferente: alguém (o "instituidor") destaca um patrimônio
            do seu próprio acervo e o destina a uma finalidade. Esse patrimônio "ganha vida
            jurídica própria" e passa a ser administrado por um conselho.
          </p>
          <p>
            O art. 62 exige que a fundação seja constituída <strong>por escritura pública ou
            testamento</strong>. O instituidor designa o patrimônio livre, especifica a
            finalidade e a forma de administrar.
          </p>

          <h3>Finalidades possíveis (art. 62, parágrafo único)</h3>
          <p>
            A Lei 13.151/2015 ampliou bastante essa lista. Hoje, fundação pode ser de:
          </p>
          <ul>
            <li>Assistência social</li>
            <li>Cultura, defesa e conservação do patrimônio histórico/artístico</li>
            <li>Educação</li>
            <li><strong>Saúde</strong></li>
            <li>Segurança alimentar e nutricional</li>
            <li>Meio ambiente e desenvolvimento sustentável</li>
            <li>Pesquisa científica e tecnológica</li>
            <li>Ética, cidadania, democracia e direitos humanos</li>
            <li>Atividades religiosas</li>
          </ul>

          <h2>O ponto crítico: o Ministério Público vela pela fundação</h2>
          <Callout kind="warn" label="Velamento">
            <p>
              O art. 66 diz: <em>"Velará pelas fundações o Ministério Público do Estado onde
              situadas."</em> Isso significa que o MP <strong>fiscaliza permanentemente</strong>
              as fundações. Para alterar o estatuto, é preciso aprovação do MP — e ele tem
              prazo de <strong>45 dias</strong> para se manifestar (Lei 13.151/2015).
            </p>
          </Callout>

          <p>
            Associações <strong>não</strong> têm essa fiscalização do MP por padrão. Por isso,
            mesmo na saúde, associações são mais comuns: a constituição é mais simples e a
            administração tem menos camadas formais de controle externo.
          </p>

          <h2>Comparação direta</h2>
          <Tbl
            head={["Aspecto", "Associação", "Fundação"]}
            rows={[
              ["Constituição", "Estatuto + assembleia + registro", "Escritura pública ou testamento + patrimônio + finalidade"],
              ["Patrimônio inicial", "Não exigido", "Patrimônio inicial vinculado à finalidade"],
              ["Órgão soberano", "Assembleia Geral", "Curador / Conselho Curador"],
              ["Velamento do MP", "❌ Não", "✅ Sim (art. 66)"],
              ["Alterar estatuto", "Decisão da Assembleia", "Assembleia + 2/3 + MP + manter finalidade"],
              ["Extinção", "Conforme estatuto", "MP pode provocar se houver desvio de finalidade"],
            ]}
          />

          <h2>Remuneração de dirigentes — pode?</h2>
          <p>
            A Lei 13.151/2015 também resolveu uma dúvida histórica: <strong>dirigentes podem
            ser remunerados</strong> nas associações assistenciais e fundações sem fins
            lucrativos, desde que:
          </p>
          <ul>
            <li>Atuem efetivamente na gestão executiva (não só ocupem cargo honorífico)</li>
            <li>O valor seja compatível com o praticado pelo mercado</li>
            <li>Haja registro em ata, com comunicação ao MP no caso das fundações</li>
          </ul>

          <Callout kind="info" label="Regramento adicional do CEBAS">
            <p>
              Se a OSC tiver <Term k="CEBAS">CEBAS</Term>, há um regramento específico sobre
              remuneração de dirigentes no art. 5º da LC 187/2021. Isso será detalhado no Módulo 5.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Associação = união de pessoas para fim não econômico (estatuto + cartório).",
        "Fundação = patrimônio destinado a uma finalidade (escritura ou testamento).",
        "Fundação tem velamento do Ministério Público; associação não.",
        "Para alterar estatuto de fundação: 2/3 + MP em até 45 dias (Lei 13.151/2015).",
        "Remuneração de dirigentes é permitida, com requisitos (Lei 13.151/2015 e LC 187/2021).",
      ],
      glossarioLicao: [
        ["Estatuto", "Documento que estabelece denominação, finalidade, governança e funcionamento da OSC."],
        ["Velamento", "Fiscalização permanente do MP sobre fundações."],
        ["Instituidor", "Quem cria a fundação destacando patrimônio do seu próprio acervo."],
        ["Conselho Curador", "Órgão soberano de uma fundação (equivalente à Assembleia da associação)."],
      ],
    },

    {
      id: "m02-l02",
      titulo: "Organização Social (OS) — o modelo do contrato de gestão",
      umaLinha:
        "OS é uma qualificação que o governo dá a entidade privada sem fins lucrativos para celebrar 'contrato de gestão' e operar serviço público — modelo dominante para hospitais e UPAs.",
      porque:
        "Boa parte das OSCs que gerenciam unidades de saúde municipais são qualificadas como OS — entender o modelo é entender por que o contrato é de 'gestão', com metas e indicadores.",
      fonte: "01-legislacao/osc-marco-regulatorio/lei-9637-1998-os.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A Lei 9.637/1998 criou um instrumento específico: a <strong>qualificação como
            Organização Social (OS)</strong>. Esta qualificação é concedida pelo Poder Executivo
            (federal, estadual ou municipal) a uma entidade privada sem fins lucrativos cujas
            atividades sejam de:
          </p>
          <ul>
            <li>Ensino</li>
            <li>Pesquisa científica</li>
            <li>Desenvolvimento tecnológico</li>
            <li>Proteção e preservação do meio ambiente</li>
            <li>Cultura</li>
            <li><strong>Saúde</strong></li>
          </ul>

          <h2>O que muda quando a entidade vira OS</h2>
          <p>
            Uma vez qualificada, a OS pode celebrar <strong>contrato de gestão</strong> com o
            ente público. Esse instrumento é diferente de uma simples parceria: ele <strong>fixa
            metas de desempenho</strong> (de produção e de qualidade) e libera repasse
            de recursos para a execução do que foi pactuado.
          </p>

          <Callout kind="info" label="Por que isso importa em saúde">
            <p>
              É exatamente o modelo que estados e municípios usam para que OSCs operem hospitais,
              UPAs, AME (Ambulatórios Médicos de Especialidades), redes de UBS. O contrato de
              gestão lista metas como número de atendimentos, internações, indicadores
              assistenciais — e o repasse mensal é vinculado a essas metas.
            </p>
          </Callout>

          <h2>O que o contrato de gestão tem que conter (art. 7º)</h2>
          <ul>
            <li>Objetivos e metas pactuadas</li>
            <li>Prazos de execução</li>
            <li>Critérios objetivos de avaliação de desempenho (indicadores)</li>
            <li>Cláusulas sobre transparência e prestação de contas</li>
          </ul>

          <h2>Governança obrigatória (arts. 4º e 5º)</h2>
          <p>
            A OS precisa ter <strong>Conselho de Administração</strong> com composição definida
            por lei. O estatuto deve prever participação no Conselho de membros do Poder Público
            e da comunidade. Não é uma governança simples — é um arranjo formal que combina
            atores públicos e da sociedade civil.
          </p>

          <h2>O grande debate: ADI 1923 do STF</h2>
          <Callout kind="warn" label="Decisão do STF — abril/2015">
            <p>
              A constitucionalidade da Lei 9.637/1998 foi questionada na <strong>ADI 1923</strong>.
              Em <strong>16/04/2015</strong>, o STF (Tribunal Pleno, voto condutor do Min. Luiz Fux)
              decidiu pela <strong>parcial procedência</strong>:
            </p>
            <ul>
              <li>A Lei 9.637/1998 é <strong>constitucional</strong>, com interpretação conforme</li>
              <li>A dispensa de licitação para contrato de gestão é admissível, <strong>desde que
              observados critérios objetivos e impessoais</strong> — exige procedimento público,
              motivado e transparente</li>
              <li>O <strong>Ministério Público e os Tribunais de Contas mantêm plenas competências</strong>
              de fiscalização sobre os recursos públicos repassados</li>
            </ul>
          </Callout>

          <h2>Cessão de servidores — uma especificidade</h2>
          <p>
            O art. 13 prevê algo que o MROSC não tem: <strong>servidores públicos podem ser
            cedidos</strong> à OS para trabalhar nas unidades operadas por ela. Essa peculiaridade
            é importante na operação — pode haver pessoal próprio da OSC e pessoal cedido
            convivendo na mesma unidade.
          </p>

          <h2>Em uma frase</h2>
          <p>
            <strong>OS é o título</strong> que a entidade ganha do governo;
            <strong> contrato de gestão é o instrumento</strong> que ela assina depois para
            efetivamente operar uma unidade pública. As duas coisas andam juntas.
          </p>
        </>
      ),
      recap: [
        "OS é uma qualificação concedida pelo Poder Executivo (Lei 9.637/1998).",
        "Áreas: ensino, pesquisa, tecnologia, meio ambiente, cultura, saúde.",
        "Instrumento próprio = contrato de gestão (com metas e indicadores).",
        "ADI 1923 (STF, 16/04/2015): modelo constitucional, com interpretação conforme — dispensa de licitação exige critérios objetivos.",
        "Governança específica: Conselho de Administração com Poder Público e comunidade.",
        "Servidores públicos podem ser cedidos à OS (art. 13).",
      ],
      glossarioLicao: [
        ["Qualificação como OS", "Título que o ente público concede à entidade privada sem fins lucrativos."],
        ["Contrato de gestão", "Instrumento jurídico que liga OS e ente público com metas e repasse."],
        ["ADI", "Ação Direta de Inconstitucionalidade — instrumento para questionar lei no STF."],
        ["Cessão de servidor", "Empregado público colocado à disposição da OS sem perder o vínculo com o ente."],
      ],
    },

    {
      id: "m02-l03",
      titulo: "OSCIP — a alternativa que perdeu protagonismo",
      umaLinha:
        "OSCIP é outra qualificação federal, com 'Termo de Parceria' como instrumento — pouco usada hoje em saúde por causa do MROSC e da OS.",
      porque:
        "É uma figura que aparece em entidades antigas e em alguns municípios. Saber o que é evita confundir com OS ou com associação comum.",
      fonte: "01-legislacao/osc-marco-regulatorio/lei-9790-1999-oscip.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            <strong>OSCIP</strong> = Organização da Sociedade Civil de Interesse Público. A
            sigla parece confusa porque o nome contém "OSC", mas <strong>não é sinônimo</strong>:
            é uma qualificação federal específica, criada pela Lei 9.790/1999.
          </p>
          <p>
            Quando uma entidade obtém o título de OSCIP, ela pode celebrar com o Poder Público
            um <strong>Termo de Parceria</strong> — um instrumento focado em <strong>gestão
            por resultados</strong>, com indicadores de desempenho.
          </p>

          <h2>Áreas em que pode atuar (art. 3º — 12 finalidades)</h2>
          <p>
            A lista é ampla, incluindo assistência social, cultura, educação, meio ambiente,
            voluntariado, ética, paz, direitos humanos. Em saúde, a OSCIP pode atuar — mas com
            uma restrição importante: a finalidade deve ser <strong>promoção gratuita da saúde</strong>.
          </p>

          <h2>Quem NÃO pode ser OSCIP (art. 2º)</h2>
          <ul>
            <li>Sociedades comerciais</li>
            <li>Sindicatos, associações de classe</li>
            <li>Instituições religiosas</li>
            <li>Organizações Sociais (OS) — as duas qualificações são incompatíveis</li>
            <li>Organizações partidárias</li>
            <li>Entidades de benefício mútuo (planos de saúde, mutualidades)</li>
            <li>Hospitais privados não gratuitos, escolas privadas não gratuitas</li>
          </ul>

          <h2>Por que perdeu espaço</h2>
          <p>
            A partir da entrada em vigor do MROSC (Lei 13.019/2014) — a partir de <strong>2016</strong>
            para a União, estados e DF, e <strong>2017</strong> para municípios — a maior parte das
            parcerias passou a usar os instrumentos do MROSC: termo de fomento e termo de
            colaboração. O Termo de Parceria perdeu protagonismo.
          </p>

          <Callout kind="info" label="Quando ainda aparece">
            <ul>
              <li>OSCs que já tinham o título de OSCIP de longa data e mantêm a operação</li>
              <li>Municípios com prática estabelecida de Termo de Parceria</li>
              <li>Casos em que a finalidade é de promoção gratuita pura (sem caráter de gestão de unidade)</li>
            </ul>
          </Callout>

          <h2>Comparação rápida</h2>
          <Tbl
            head={["Aspecto", "OSCIP (Lei 9.790/1999)", "OS (Lei 9.637/1998)", "MROSC (Lei 13.019/2014)"]}
            rows={[
              ["Instrumento", "Termo de Parceria", "Contrato de Gestão", "Termo de fomento, colaboração ou acordo de cooperação"],
              ["Áreas em saúde", "Promoção gratuita", "Operação de unidades", "Qualquer parceria de finalidade pública"],
              ["Qualificação prévia", "Federal", "Por ente federativo", "Habilitação por parceria"],
              ["Procedimento", "Concurso de projetos (não obrigatório)", "Dispensa de licitação com critérios (ADI 1923)", "Chamamento público é a regra"],
              ["Cessão de servidores", "❌ Não", "✅ Sim", "❌ Não"],
              ["Status no nicho saúde", "Pouco usada", "Predominante para gestão de unidades", "Predominante para projetos/programas"],
            ]}
          />
        </>
      ),
      recap: [
        "OSCIP = Organização da Sociedade Civil de Interesse Público (Lei 9.790/1999).",
        "Instrumento próprio = Termo de Parceria, focado em gestão por resultados.",
        "Em saúde, exige promoção gratuita (não cobre hospital privado lucrativo).",
        "É incompatível com OS — não acumula.",
        "Perdeu espaço após o MROSC entrar em vigor (2016/2017).",
      ],
      glossarioLicao: [
        ["OSCIP", "Organização da Sociedade Civil de Interesse Público — qualificação federal."],
        ["Termo de Parceria", "Instrumento próprio da OSCIP com o Poder Público."],
        ["Gratuidade", "Atendimento sem cobrar do beneficiário — requisito para OSCIP em saúde."],
      ],
    },

    {
      id: "m02-l04",
      titulo: "Mapa decisório — qual forma usar?",
      umaLinha:
        "Forma jurídica e qualificação são duas decisões diferentes; cada combinação tem um instrumento e um regime de fiscalização próprios.",
      porque:
        "É o que mais confunde quem está começando: associação, fundação, OS, OSCIP — não estão no mesmo nível. Mapeá-las é o que destrava o resto da trilha.",
      fonte:
        "01-legislacao/direito-civil/cc-arts-53-69-associacoes-fundacoes.md · 01-legislacao/osc-marco-regulatorio/lei-9637-1998-os.md · lei-9790-1999-oscip.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            Quando se diz "essa OSC é uma associação" ou "essa OSC é uma OS", são <strong>duas
            informações diferentes</strong>. A primeira fala da <strong>forma jurídica</strong>
            (como ela foi constituída); a segunda fala da <strong>qualificação</strong>
            (rótulos que o Poder Público concede em cima dessa forma jurídica).
          </p>

          <h2>Camada 1 — forma jurídica (Código Civil)</h2>
          <Tbl
            head={["Forma", "Como nasce"]}
            rows={[
              ["Associação", "Estatuto + assembleia + registro em cartório"],
              ["Fundação", "Escritura pública ou testamento + patrimônio + finalidade"],
            ]}
          />

          <h2>Camada 2 — qualificação (leis específicas)</h2>
          <Tbl
            head={["Qualificação", "Quem concede", "Instrumento de parceria"]}
            rows={[
              ["OS — Organização Social (Lei 9.637/1998)", "Poder Executivo (federal, estadual ou municipal)", "Contrato de Gestão"],
              ["OSCIP — Org. Sociedade Civil de Interesse Público (Lei 9.790/1999)", "Ministério da Justiça (federal)", "Termo de Parceria"],
              ["Habilitada para MROSC (Lei 13.019/2014)", "Habilitação por parceria, não título global", "Termo de Fomento, Colaboração ou Acordo de Cooperação"],
              ["CEBAS (LC 187/2021)", "Ministério da área (Saúde, Educação ou Desenvolvimento Social)", "(Não é instrumento de parceria — concede imunidade tributária)"],
            ]}
          />

          <h2>Combinações possíveis</h2>
          <p>
            Uma mesma associação ou fundação pode acumular várias qualificações ao longo do tempo
            — exceto OS e OSCIP que <strong>não convivem</strong>. Exemplos típicos do nicho saúde:
          </p>
          <Callout kind="ex" label="Exemplo 1">
            <p>
              "Associação Hospitalar Beneficente São Lucas" — forma jurídica: <em>associação</em>;
              qualificações: <em>OS</em> (para operar o hospital municipal) + <em>CEBAS</em>
              (para imunidade da contribuição patronal). Instrumento operacional: contrato de gestão
              com a Secretaria de Saúde.
            </p>
          </Callout>
          <Callout kind="ex" label="Exemplo 2">
            <p>
              "Fundação Saúde da Família" — forma jurídica: <em>fundação</em>; qualificações:
              <em> habilitada para MROSC</em> + <em>CEBAS</em>. Instrumento: termo de fomento para
              um programa de Saúde da Família. Sob velamento do MP estadual.
            </p>
          </Callout>

          <h2>Como decidir (visão simplificada)</h2>
          <Tbl
            head={["Se a OSC vai...", "Caminho mais comum"]}
            rows={[
              ["Operar uma unidade de saúde inteira (hospital, UPA, rede de UBS)", "OS + Contrato de Gestão"],
              ["Executar um programa específico (Saúde da Família, ações comunitárias)", "Habilitação MROSC + Termo de Fomento ou Colaboração"],
              ["Promover saúde gratuita sem assumir gestão de unidade", "OSCIP + Termo de Parceria (raro hoje)"],
              ["Reduzir carga sobre folha (após qualquer escolha acima)", "Buscar CEBAS"],
            ]}
          />

          <Callout kind="warn" label="Decisão jurídica, não contábil">
            <p>
              Esta decisão é jurídica e estratégica — envolve direito, política, capacidade
              operacional. A <strong>consultoria contábil/RH</strong> opera sobre a forma escolhida,
              mas <strong>não decide</strong> qual escolher. Quem decide é a diretoria da OSC,
              com assessoramento jurídico próprio.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Forma jurídica (Código Civil) e qualificação (leis específicas) são camadas diferentes.",
        "Forma jurídica: associação ou fundação.",
        "Qualificações comuns em saúde: OS, OSCIP, habilitação MROSC, CEBAS.",
        "OS e OSCIP são incompatíveis; as outras combinações são possíveis.",
        "OS + Contrato de Gestão = modelo dominante para gerir unidade inteira.",
        "MROSC + Termo de Fomento = modelo dominante para programas específicos.",
      ],
      glossarioLicao: [
        ["Forma jurídica", "Como a entidade foi constituída (associação, fundação) — vem do Código Civil."],
        ["Qualificação", "Título adicional concedido por lei específica (OS, OSCIP, CEBAS)."],
        ["Habilitação", "Conferida em uma parceria específica (caso do MROSC), não como título permanente."],
      ],
    },
  ],
};
