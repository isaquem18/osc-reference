/* MÓDULO 7 — Profissões reguladas em saúde
   Fontes:
   - 01-legislacao/trabalhista/lei-12842-2013-ato-medico.md
   - 01-legislacao/trabalhista/lei-7498-1986-enfermagem.md */

const MODULO_07 = {
  id: "m07",
  numero: 7,
  icone: "🩺",
  titulo: "Profissões reguladas em saúde",
  licoes: [
    {
      id: "m07-l01",
      titulo: "Lei do Ato Médico — quem pode fazer o quê",
      umaLinha:
        "A Lei 12.842/2013 define as atividades privativas do médico e quais são compartilhadas com outras profissões da saúde — diversos incisos do art. 4º foram vetados na sanção.",
      porque:
        "OSC gestora de saúde precisa observar quem pode exercer cada atividade — afeta dimensionamento de cargos, escalas e contratação. Erro vira risco regulatório e ético.",
      fonte: "01-legislacao/trabalhista/lei-12842-2013-ato-medico.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei nº 12.842/2013</strong>, conhecida como <Term k="Lei do Ato Médico">Lei
            do Ato Médico</Term>, regulamenta o exercício da Medicina no Brasil. Foi resultado de
            longa tramitação legislativa, com forte debate envolvendo o CFM e os conselhos das
            demais profissões da saúde.
          </p>

          <Callout kind="info" label="Os vetos importam">
            <p>
              Na sanção presidencial, <strong>diversos incisos do art. 4º foram vetados</strong>.
              Isso reduziu significativamente o escopo de atos privativos originalmente previstos
              no projeto e preservou competências de outras profissões (enfermagem, fisioterapia,
              psicologia, etc.).
            </p>
          </Callout>

          <h2>Atividades privativas do médico (art. 4º após vetos)</h2>
          <p>
            Permaneceram, entre outras (consultar texto oficial para a lista completa):
          </p>
          <ul>
            <li><strong>Diagnóstico nosológico</strong> (definir a doença)</li>
            <li><strong>Indicação e execução de procedimentos invasivos</strong> (com exceções regulamentadas para outras profissões)</li>
            <li><strong>Direção e chefia de serviço médico</strong></li>
            <li><strong>Perícia médica e auditoria médica</strong></li>
            <li><strong>Coordenação da equipe médica</strong></li>
          </ul>

          <h2>Atividades concorrentes (art. 5º)</h2>
          <p>
            A lei reconhece que algumas atividades podem ser exercidas por médicos
            <strong> e</strong> outros profissionais da saúde, conforme a legislação específica
            de cada categoria:
          </p>
          <ul>
            <li>Determinação do prognóstico</li>
            <li>Indicação de tratamento (em sua área de competência)</li>
            <li>Atendimento ambulatorial e hospitalar</li>
            <li>Atividades de pesquisa, ensino e gestão</li>
          </ul>

          <h2>O que muda na operação da OSC</h2>
          <Tbl
            head={["Tema", "Implicação"]}
            rows={[
              ["Direção técnica de unidade médica", "Privativa do médico — relevante para dimensionamento de cargos"],
              ["Coordenação de equipe médica", "Privativa do médico"],
              ["Escalas multiprofissionais", "Cada profissional atua em seu escopo legal próprio"],
              ["Pareceres médicos", "Privativos do médico"],
              ["Procedimentos invasivos", "Em geral, privativos do médico (com exceções regulamentadas)"],
              ["Prescrição", "Compartilhada com outras profissões em sua área (enfermagem na atenção básica conforme regramento próprio, dentistas em odontologia, etc.)"],
            ]}
          />

          <Callout kind="warn" label="Atribuição errada vira risco">
            <p>
              Atribuir <strong>atividade privativa do médico a outro profissional</strong> é
              risco regulatório, ético e judicial. O CFM (Conselho Federal de Medicina) atua
              ativamente em fiscalizar essas atribuições. O contrário também é problema:
              <strong> excluir atividades concorrentes</strong> que outras profissões legalmente
              exercem é risco trabalhista e fiscalização dos respectivos conselhos.
            </p>
          </Callout>

          <h2>Atenção a referências cruzadas erradas</h2>
          <Callout kind="info" label="Pista para evitar erro comum">
            <p>
              A <strong>ADI 4387 do STF NÃO trata da Lei do Ato Médico</strong>. Refere-se a uma
              lei estadual de São Paulo sobre profissão de despachante. Há fontes secundárias que
              fazem essa referência cruzada errada — verificar antes de citar como precedente.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Lei 12.842/2013 regulamenta o exercício da Medicina; vários incisos do art. 4º foram vetados.",
        "Privativo do médico: diagnóstico nosológico, procedimentos invasivos, direção médica, perícia, coordenação.",
        "Atividades concorrentes (compartilhadas) com outras profissões: prognóstico, atendimento, pesquisa.",
        "Direção técnica de serviço médico é privativa — não pode ser exercida por outro profissional.",
        "ADI 4387 NÃO trata desta lei (cuidado com referências cruzadas erradas).",
      ],
      glossarioLicao: [
        ["Diagnóstico nosológico", "Identificação científica da doença."],
        ["Procedimento invasivo", "Intervenção que adentra corpo ou cavidade corporal."],
        ["Chefia de serviço médico", "Direção técnica de unidade com profissionais médicos."],
        ["Atividade concorrente", "Atividade que pode ser exercida por mais de uma profissão regulada."],
      ],
    },

    {
      id: "m07-l02",
      titulo: "Lei do Exercício da Enfermagem — categorias e atividades privativas",
      umaLinha:
        "A Lei 7.498/1986 define quatro categorias (Enfermeiro, Técnico, Auxiliar, Parteira) e atribuições por categoria — direção do serviço de enfermagem é privativa do Enfermeiro.",
      porque:
        "Enfermagem é a profissão mais numerosa em OSC de saúde. Lei define quem pode fazer o quê, define dimensionamento de equipe e fiscalização (COFEN/COREN). Profissional sem inscrição não pode atuar.",
      fonte: "01-legislacao/trabalhista/lei-7498-1986-enfermagem.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei nº 7.498/1986</strong> regulamenta o exercício da Enfermagem no Brasil.
            Está acompanhada do Decreto nº 94.406/1987 que a regulamenta. É a base normativa
            do exercício da Enfermagem em todos os níveis: atenção básica, especializada, hospitais,
            programas comunitários e domiciliares.
          </p>

          <h2>As quatro categorias</h2>
          <Tbl
            head={["Categoria", "Formação", "Atribuições principais"]}
            rows={[
              ["Enfermeiro", "Curso superior de Enfermagem", "Atividades privativas (cuidados a pacientes graves, planejamento e direção de serviços, consulta de enfermagem, prescrição de cuidados); coordenação de equipe"],
              ["Técnico de Enfermagem", "Curso técnico de Enfermagem", "Auxiliar o enfermeiro; assistir o paciente em condições intermediárias; cumprir prescrições"],
              ["Auxiliar de Enfermagem", "Curso de auxiliar", "Atividades elementares; assistência sob supervisão"],
              ["Parteira", "Curso de obstetrícia/parteira", "Assistência ao parto normal sem distocia"],
            ]}
          />

          <h2>Atividades privativas do Enfermeiro (art. 11)</h2>
          <ul>
            <li><strong>Direção do serviço de Enfermagem</strong> em instituições de saúde, públicas ou privadas</li>
            <li><strong>Chefia de unidade de Enfermagem</strong></li>
            <li>Consulta de Enfermagem</li>
            <li>Prescrição da assistência de Enfermagem</li>
            <li>Cuidados diretos a pacientes graves com risco de vida</li>
            <li>Cuidados de Enfermagem de maior complexidade técnica</li>
            <li>Participação no planejamento, programação e avaliação da assistência</li>
          </ul>

          <Callout kind="info" label="Direção é privativa">
            <p>
              A <strong>direção do serviço de Enfermagem</strong> é <strong>privativa do Enfermeiro</strong>
              — cargo obrigatório em qualquer unidade de saúde com equipe de Enfermagem.
              Técnico e Auxiliar não podem ocupar esse posto.
            </p>
          </Callout>

          <h2>Conselhos profissionais</h2>
          <Tbl
            head={["Órgão", "Função"]}
            rows={[
              ["COFEN — Conselho Federal de Enfermagem", "Normatização nacional, regulamentação do exercício, recursos"],
              ["COREN — Conselhos Regionais", "Registro profissional, fiscalização, primeira instância de processo ético"],
            ]}
          />

          <Callout kind="danger" label="Inscrição ativa é condição para exercer">
            <p>
              Profissional <strong>sem inscrição ativa no COREN</strong> do estado de exercício
              <strong> não pode atuar legalmente</strong>. É relevante para a operação BPO:
              regularidade no COREN deve ser <strong>verificada antes de cada pagamento</strong>
              (RPA, folha CLT, PJ).
            </p>
          </Callout>

          <h2>Lei 14.434/2022 — piso salarial nacional da Enfermagem</h2>
          <p>
            A Lei 14.434/2022 instituiu <strong>piso salarial nacional</strong> para Enfermeiros,
            Técnicos, Auxiliares e Parteiras. Foi questionada no STF (ADI 7.222 e correlatas),
            com decisões que <strong>condicionaram a aplicação</strong> à indicação de fontes de
            recursos — especialmente para entes públicos e entidades sem fins lucrativos com
            recurso público.
          </p>

          <Callout kind="warn" label="Aplicação concreta é caso a caso">
            <p>
              Acompanhar a jurisprudência atualizada do STF para entender a vigência efetiva no
              caso concreto da OSC. Não dá para afirmar de forma genérica que o piso é
              imediatamente aplicável a toda OSC. <Sym kind="risco" />
            </p>
          </Callout>

          <h2>Aplicação na operação</h2>
          <Tbl
            head={["Tema", "Aplicação"]}
            rows={[
              ["Direção técnica de Enfermagem", "Cargo obrigatório, exercido por Enfermeiro com inscrição ativa no COREN local"],
              ["Dimensionamento da equipe", "Resoluções COFEN definem proporção mínima de enfermeiros e técnicos por leito/turno"],
              ["Validação de regularidade", "Cada profissional precisa estar com inscrição ativa antes do pagamento"],
              ["Escala de Enfermagem", "Coordenada pelo Enfermeiro responsável; integrada à folha mensal"],
              ["Educação permanente", "Recomendada/obrigatória conforme normatização do COFEN"],
            ]}
          />
        </>
      ),
      recap: [
        "Lei 7.498/1986 + Decreto 94.406/1987 regulamentam o exercício da Enfermagem.",
        "Quatro categorias: Enfermeiro, Técnico, Auxiliar, Parteira.",
        "Privativa do Enfermeiro: direção do serviço, consulta, prescrição de cuidados, pacientes graves.",
        "COFEN normatiza nacionalmente; COREN fiscaliza por estado.",
        "Profissional sem inscrição ativa no COREN não pode trabalhar.",
        "Lei 14.434/2022 (piso) tem aplicação condicionada por decisões do STF — caso a caso.",
      ],
      glossarioLicao: [
        ["COFEN", "Conselho Federal de Enfermagem — normatização nacional."],
        ["COREN", "Conselho Regional de Enfermagem — registro e fiscalização por estado."],
        ["Consulta de enfermagem", "Atendimento sistematizado do enfermeiro ao paciente — atividade privativa."],
        ["Inscrição ativa", "Registro vigente que autoriza o exercício profissional."],
      ],
    },
  ],
};
