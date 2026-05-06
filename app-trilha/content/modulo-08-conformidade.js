/* MÓDULO 8 — Conformidade: LGPD e PLD-FT
   Fontes:
   - 01-legislacao/protecao-dados/lei-13709-2018-lgpd.md
   - 01-legislacao/compliance-coaf/lei-9613-1998-coaf.md */

const MODULO_08 = {
  id: "m08",
  numero: 8,
  icone: "🛡️",
  titulo: "Conformidade — LGPD e PLD-FT",
  licoes: [
    {
      id: "m08-l01",
      titulo: "LGPD aplicada à OSC de saúde — onde os dados sensíveis estão",
      umaLinha:
        "A LGPD trata dados pessoais e dados sensíveis (incluindo saúde) — em OSC, isso é massivo: prontuários, exames, dados de profissionais, dados administrativos.",
      porque:
        "Saúde tudo o que toca o paciente é dado sensível, com regime de tratamento mais rígido. Operação BPO de folha também processa dados sensíveis (filiação sindical, biometria, atestados).",
      fonte: "01-legislacao/protecao-dados/lei-13709-2018-lgpd.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <Term k="LGPD">LGPD — Lei nº 13.709/2018</Term> regula o tratamento de
            <strong> dados pessoais</strong> no Brasil. Foi sancionada em 14/08/2018 e entrou em
            vigor em <strong>18/09/2020</strong> (com sanções administrativas a partir de 01/08/2021,
            por força da Lei 14.010/2020).
          </p>

          <h2>Conceitos centrais (art. 5º)</h2>
          <Tbl
            head={["Termo", "Definição"]}
            rows={[
              ["Dado pessoal", "Informação relacionada a pessoa natural identificada ou identificável"],
              ["Dado pessoal sensível", "Origem racial/étnica, convicção religiosa, opinião política, filiação sindical, dado de saúde ou vida sexual, dado genético ou biométrico"],
              ["Tratamento", "Qualquer operação realizada com dados pessoais (coletar, acessar, transmitir, armazenar, eliminar, etc.)"],
              ["Titular", "Pessoa natural a quem se referem os dados"],
              ["Controlador", "Quem decide sobre o tratamento"],
              ["Operador", "Quem realiza o tratamento em nome do controlador"],
              ["Encarregado (DPO)", "Pessoa indicada como canal entre o controlador, titulares e ANPD"],
            ]}
          />

          <h2>Por que OSC-saúde tem regime mais rígido</h2>
          <Callout kind="warn" label="Dado de saúde = dado sensível">
            <p>
              Tudo que envolve <strong>prontuário, exame, condição clínica</strong> é
              <strong> dado sensível</strong> — o regime de tratamento é mais rigoroso (art. 11),
              com bases legais mais restritas e sanções mais altas.
            </p>
          </Callout>

          <h2>Bases legais para tratamento</h2>
          <p>
            A LGPD exige que <strong>todo tratamento</strong> tenha uma "base legal" — um
            fundamento jurídico para tratar aquele dado. Em OSC-saúde, as bases mais usadas:
          </p>
          <Tbl
            head={["Tratamento típico", "Base legal típica"]}
            rows={[
              ["Atendimento a paciente (prontuário, exames)", "Tutela da saúde (art. 11, VII para sensíveis; art. 7º, VIII para pessoais)"],
              ["Folha de pagamento de empregado", "Execução de contrato (art. 7º, V) + cumprimento de obrigação legal (art. 7º, II) para reportes oficiais"],
              ["Reportes ao SUS (CNES, SIA, SIH)", "Cumprimento de obrigação legal/regulatória"],
              ["Comunicação de marketing institucional", "Consentimento (mais raro em saúde-OSC)"],
            ]}
          />

          <h2>Onde a operação BPO de folha entra</h2>
          <p>
            A operação BPO processa dados pessoais e sensíveis:
          </p>
          <ul>
            <li><strong>Pessoais</strong>: nome, CPF, dados bancários, salário, dependentes</li>
            <li><strong>Sensíveis</strong>: filiação sindical (eventualmente), saúde (atestados, comorbidades em folha), biometria (controle de ponto)</li>
          </ul>

          <Callout kind="info" label="O BPO é operador">
            <p>
              A operação BPO atua como <strong>operador</strong> (em nome da OSC, que é
              controladora). Isso impõe um <strong>contrato de tratamento de dados</strong>
              obrigatório, com cláusulas específicas (art. 39 da LGPD).
            </p>
          </Callout>

          <h2>ANPD — quem fiscaliza</h2>
          <p>
            A <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong> é a entidade
            responsável por regulamentar, fiscalizar e aplicar sanções. Inicialmente foi criada
            como autarquia federal pela Lei 13.853/2019. Em 2025, a <strong>MP 1.317/2025</strong>
            transformou a ANPD em <strong>autarquia de natureza especial</strong>, vinculada
            ao Ministério da Justiça e Segurança Pública, com autonomia funcional, técnica,
            decisória, administrativa e financeira.
          </p>

          <h2>Sanções (art. 52)</h2>
          <ul>
            <li>Advertência</li>
            <li>Multa simples (até 2% do faturamento, limitada a R$ 50 milhões por infração)</li>
            <li>Multa diária</li>
            <li>Publicização da infração</li>
            <li>Bloqueio, eliminação, suspensão de tratamento</li>
            <li>Proibição parcial ou total de tratamento</li>
          </ul>

          <h2>Obrigações operacionais resumidas</h2>
          <Tbl
            head={["Obrigação", "Aplicação na OSC"]}
            rows={[
              ["Inventário de dados (mapeamento)", "Identificar todos os fluxos de dados na operação"],
              ["Base legal definida para cada tratamento", "Tutela da saúde + execução de contrato cobrem boa parte; outros usos exigem fundamentação"],
              ["Encarregado (DPO) indicado e publicado", "Obrigatório, com canal de contato"],
              ["RIPD (Relatório de Impacto)", "Recomendado para tratamentos de alto risco"],
              ["Política de privacidade", "Pública e clara"],
              ["Contratos com operadores (folha, hospedagem)", "Cláusulas LGPD obrigatórias"],
              ["Segurança técnica e administrativa", "Controle de acesso, criptografia, logs"],
              ["Notificação de incidente", "À ANPD e ao titular, em casos relevantes"],
              ["Direitos do titular", "Acesso, correção, portabilidade, eliminação — atender em prazo"],
            ]}
          />

          <h2>Transferência internacional (Resolução ANPD 19/2024)</h2>
          <Callout kind="warn" label="Prazo a observar">
            <p>
              A Resolução ANPD nº 19/2024, publicada em 23/08/2024, aprovou o Regulamento sobre
              Transferência Internacional de Dados e o conteúdo das cláusulas contratuais padrão.
              <strong> Prazo: até 22/08/2025</strong> para incorporação das cláusulas-padrão pelos
              agentes que realizam transferência por meio contratual.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "LGPD (Lei 13.709/2018) regula tratamento de dados pessoais e sensíveis.",
        "Em saúde-OSC, tudo do paciente é dado sensível (regime art. 11).",
        "Base legal típica: 'tutela da saúde' para pacientes; 'execução de contrato' para folha.",
        "ANPD é autarquia de natureza especial vinculada ao MJ (MP 1.317/2025).",
        "Sanções vão até R$ 50 milhões por infração; obrigatório DPO designado.",
        "BPO de folha é operador — contrato de tratamento de dados é obrigatório.",
        "Resolução 19/2024: cláusulas-padrão de transferência internacional até 22/08/2025.",
      ],
      glossarioLicao: [
        ["ANPD", "Autoridade Nacional de Proteção de Dados — autarquia de natureza especial."],
        ["DPO / Encarregado", "Pessoa indicada pelo controlador como canal entre titulares, controlador e ANPD."],
        ["Dado sensível", "Categoria especial: saúde, origem racial, religião, sindicato, biometria, etc."],
        ["RIPD", "Relatório de Impacto à Proteção de Dados — análise para tratamentos de alto risco."],
        ["Tutela da saúde", "Base legal específica para tratamento de dados sensíveis em procedimento de saúde."],
      ],
    },

    {
      id: "m08-l02",
      titulo: "PLD-FT — prevenção à lavagem de dinheiro",
      umaLinha:
        "A Lei 9.613/1998 cria o COAF e impõe deveres a 'pessoas obrigadas'. OSCs não estão na lista direta, mas seu contador, auditor e advogado podem ser obrigados a comunicar — e há cenários de risco indireto.",
      porque:
        "Doações de origem desconhecida, pagamentos a PEPs e parcerias internacionais geram exposição. Mesmo sem obrigação direta, é prudente ter política PLD-FT.",
      fonte: "01-legislacao/compliance-coaf/lei-9613-1998-coaf.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei nº 9.613/1998</strong> dispõe sobre os crimes de
            <strong> lavagem ou ocultação de bens, direitos e valores</strong>; sobre a prevenção
            da utilização do sistema financeiro para esses ilícitos; e cria o
            <strong> COAF — Conselho de Controle de Atividades Financeiras</strong> — órgão
            central da política nacional de <Term k="PLD-FT">PLD-FT</Term>.
          </p>

          <h2>O crime de lavagem (art. 1º)</h2>
          <p>
            "Ocultar ou dissimular a natureza, origem, localização, disposição, movimentação ou
            propriedade de bens, direitos ou valores provenientes, direta ou indiretamente, de
            infração penal" — pena de reclusão de 3 a 10 anos, e multa.
          </p>
          <Callout kind="info" label="Mudança importante (2012)">
            <p>
              A <strong>Lei 12.683/2012</strong> reformou amplamente: <strong>qualquer infração
              penal</strong> pode ser crime antecedente da lavagem (não há mais rol taxativo).
              Antes, só algumas infrações (tráfico, corrupção, etc.) qualificavam.
            </p>
          </Callout>

          <h2>O COAF — quem é e quem manda</h2>
          <Tbl
            head={["Aspecto", "Detalhe"]}
            rows={[
              ["Vinculação atual", "Banco Central do Brasil (Lei 13.974/2020)"],
              ["Composição", "Presidente + servidores indicados por órgãos federais"],
              ["Competência", "Receber, examinar e identificar ocorrências suspeitas; disciplinar e sancionar; coordenar a política PLD-FT"],
            ]}
          />

          <h2>Pessoas obrigadas (art. 9º)</h2>
          <p>
            A lei lista (de forma exemplificativa) quem precisa manter cadastros, registrar
            operações e comunicar suspeitas:
          </p>
          <ul>
            <li>Instituições financeiras</li>
            <li>Bolsas, seguradoras, capitalização, previdência privada</li>
            <li>Administradoras de cartões e arrendamento mercantil</li>
            <li>Imobiliárias e corretores</li>
            <li>Comerciantes de joias, metais preciosos, antiguidades, obras de arte</li>
            <li>Bingos, jogos</li>
            <li>Concessionárias de automóveis</li>
            <li>Empresas de transporte/custódia de valores</li>
            <li>Empresas de fomento mercantil/factoring</li>
            <li>Representantes de PJ estrangeira</li>
            <li><strong>Outros, conforme regulamentação</strong></li>
          </ul>

          <Callout kind="info" label="OSC não consta diretamente">
            <p>
              <strong>Organizações sem fins lucrativos não estão na lista geral</strong> do art. 9º.
              Mas há obrigação <strong>indireta</strong>:
            </p>
          </Callout>

          <h2>Como a obrigação chega na OSC — pelo profissional</h2>
          <Tbl
            head={["Cenário", "Implicação"]}
            rows={[
              ["Contadores que prestam serviço à OSC", "Obrigados conforme Resolução CFC nº 1.721/2024 — comunicação de operações suspeitas"],
              ["Auditores independentes", "Obrigados via Resolução CFC e regulamentações próprias"],
              ["Advogados em determinadas operações", "Obrigações conforme regulamentação OAB (com debate sobre alcance frente ao sigilo)"],
              ["Pagamentos internacionais ou parcerias com entidades estrangeiras", "Risco de ativar comunicações por meio de instituições financeiras envolvidas"],
              ["Operações de alto valor sem origem identificada", "Atenção redobrada"],
              ["PEPs (Pessoas Politicamente Expostas) entre dirigentes ou beneficiários", "Diligência reforçada"],
              ["Doações de origem desconhecida ou em valores incompatíveis", "Avaliação de risco obrigatória"],
            ]}
          />

          <h2>Compliance recomendado para OSC (mesmo sem obrigação direta)</h2>
          <Callout kind="success" label="Boas práticas a adotar">
            <ul>
              <li>Política de PLD-FT formalizada</li>
              <li>Identificação e diligência de doadores, financiadores, prestadores</li>
              <li>Avaliação de risco de operações atípicas</li>
              <li>Treinamento periódico da equipe</li>
              <li>Canal interno de denúncia</li>
              <li>Cooperação com profissionais habilitados (contador, auditor, advogado) para comunicação adequada</li>
            </ul>
          </Callout>

          <h2>Quando uma operação deve disparar análise de risco</h2>
          <Callout kind="ex" label="Exemplos concretos">
            <ul>
              <li>Doação em dinheiro vivo de R$ 100 mil sem identificação clara do doador</li>
              <li>Presidente da OSC que é ex-prefeito (PEP) recebendo remuneração — exige documentação de legalidade</li>
              <li>Contrato com instituição estrangeira para colaboração em pesquisa — validação de origem dos fundos</li>
              <li>Série de pagamentos a fornecedor PF sem reporte fiscal adequado</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "Lei 9.613/1998 tipifica lavagem e cria o COAF (vinculado ao BC desde 2020).",
        "Lei 12.683/2012: qualquer infração penal pode ser antecedente.",
        "OSCs não estão na lista direta do art. 9º, mas a obrigação chega pelo contador/auditor/advogado.",
        "Atenção a doações sem origem, PEPs, operações internacionais, valores incompatíveis.",
        "Recomenda-se política PLD-FT mesmo sem obrigação direta.",
      ],
      glossarioLicao: [
        ["COAF", "Conselho de Controle de Atividades Financeiras — vinculado ao Banco Central."],
        ["PLD-FT", "Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo."],
        ["PEP", "Pessoa Politicamente Exposta — exige diligência reforçada em transações."],
        ["DDR", "Due Diligence Reforçada — investigação aprofundada de operações de risco."],
        ["Crime antecedente", "Infração penal cuja receita é alvo da lavagem."],
      ],
    },
  ],
};
