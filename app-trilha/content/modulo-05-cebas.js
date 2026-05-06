/* MÓDULO 5 — Imunidade e CEBAS
   Fontes:
   - 01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md
   - 01-legislacao/tributario/lc-187-2021-cebas.md
   - 01-legislacao/tributario/decreto-11791-2023-regulamentacao-cebas.md
   - 01-legislacao/tributario/lei-14973-2024-reoneracao-folha.md */

const MODULO_05 = {
  id: "m05",
  numero: 5,
  icone: "⚖️",
  titulo: "Imunidade tributária e CEBAS",
  licoes: [
    {
      id: "m05-l01",
      titulo: "Imunidade × Isenção — não confunda",
      umaLinha:
        "Imunidade vem da Constituição (só muda com emenda); isenção vem de lei (pode mudar com outra lei). A diferença muda o nível de proteção da OSC.",
      porque:
        "É a confusão mais comum no terceiro setor. Saber distinguir evita erros graves em planejamento tributário e em pareceres.",
      fonte: "01-legislacao/tributario/imunidade-art-150-cf-art-14-ctn.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            "A OSC é imune", "a OSC é isenta", "a OSC é desonerada" — esses três termos aparecem
            o tempo todo, mas significam coisas diferentes. Confundir gera erros graves.
          </p>

          <h2>Imunidade — proteção constitucional</h2>
          <p>
            <Term k="imunidade">Imunidade</Term> é uma <strong>vedação constitucional</strong>:
            o legislador comum (Congresso ou Câmara/Assembleia) <strong>não pode</strong> instituir
            tributo sobre aquela situação. Para revogar, só com emenda à Constituição.
          </p>

          <h2>Isenção — benefício legal</h2>
          <p>
            <Term k="isenção">Isenção</Term> é um <strong>benefício concedido por lei</strong>.
            A lei diz que aquele tributo <strong>existe</strong>, mas você está dispensado de pagar
            por preencher certos requisitos. Outra lei pode revogar a isenção.
          </p>

          <h2>Comparação direta</h2>
          <Tbl
            head={["Aspecto", "Imunidade", "Isenção"]}
            rows={[
              ["Fonte", "Constituição", "Lei (ordinária ou complementar)"],
              ["Como revogar", "Apenas por emenda à Constituição", "Por lei subsequente"],
              ["Reconhecimento", "Declaratório (a entidade já é imune)", "Constitutivo (depende de ato normativo)"],
              ["Exemplo", "CF art. 150, VI, 'c' (impostos); art. 195, §7º (CEBAS)", "Lei 9.532/1997 (IRPJ e CSLL)"],
            ]}
          />

          <h2>A imunidade do art. 150, VI, "c" da CF</h2>
          <Callout kind="info" label="Texto constitucional">
            <p>
              "É vedado à União, aos Estados, ao Distrito Federal e aos Municípios instituir
              impostos sobre patrimônio, renda ou serviços (...) das <strong>instituições de
              educação e de assistência social, sem fins lucrativos</strong>, atendidos os
              requisitos da lei."
            </p>
          </Callout>

          <h2>Os três requisitos do CTN art. 14</h2>
          <p>
            A "lei" mencionada na Constituição é o <strong>Código Tributário Nacional, art. 14</strong>:
          </p>
          <ol>
            <li><strong>Não distribuir</strong> qualquer parcela de patrimônio ou rendas</li>
            <li><strong>Aplicar integralmente, no País</strong>, os recursos na manutenção dos objetivos institucionais</li>
            <li><strong>Manter escrituração regular</strong> em livros revestidos de formalidades</li>
          </ol>
          <Callout kind="warn" label="Suspensão da imunidade">
            <p>
              Descumprir qualquer um dos três requisitos <strong>suspende</strong> a imunidade
              (CTN art. 14, §1º). É por isso que a contabilidade conforme ITG 2002 não é "burocracia":
              é o que sustenta a imunidade.
            </p>
          </Callout>

          <h2>Quais tributos a imunidade do art. 150 alcança</h2>
          <Tbl
            head={["Tributo", "Imune?", "Observação"]}
            rows={[
              ["IPTU", "✅ Sim", "Inclusive sobre imóvel alugado, se aluguéis voltam à finalidade (Súmula Vinculante 52)"],
              ["IPVA", "✅ Sim", "Sobre veículos vinculados às atividades-fim"],
              ["ITBI", "✅ Sim", "Na aquisição para finalidades essenciais"],
              ["IR", "✅ Sim", "Imposto sobre renda"],
              ["ICMS", "✅ Sim", "Em operações vinculadas à atividade-fim"],
              ["ISS", "✅ Sim", "Em serviços vinculados à atividade-fim"],
              ["IOF", "✅ Sim", "Em operações vinculadas"],
              ["PIS / COFINS", "❌ Não pela alínea 'c'", "São contribuições, não impostos"],
              ["Cota patronal de INSS", "❌ Não pela alínea 'c'", "Imune pelo art. 195, §7º via CEBAS"],
              ["CSLL", "❌ Não pela alínea 'c'", "É contribuição; isenção via Lei 9.532/1997"],
            ]}
          />

          <Callout kind="warn" label="A grande pegadinha">
            <p>
              Achar que "ser instituição imune" cobre a folha (cota patronal de INSS) <strong>está
              errado</strong>. A imunidade do art. 150, VI, 'c' é <strong>de impostos</strong>.
              A imunidade da folha vem de outro artigo (CF art. 195, §7º), regulamentado pela
              <strong> LC 187/2021</strong> — o famoso <Term k="CEBAS">CEBAS</Term>, que veremos
              na próxima lição.
            </p>
          </Callout>

          <h2>Súmula Vinculante 52 — o aluguel que continua imune</h2>
          <Callout kind="info" label="Texto da Súmula">
            <p>
              "Ainda quando alugado a terceiros, permanece imune ao IPTU o imóvel pertencente a
              qualquer das entidades referidas pelo art. 150, VI, 'c', da Constituição Federal,
              desde que o valor dos aluguéis seja aplicado nas atividades para as quais tais
              entidades foram constituídas."
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Imunidade vem da Constituição; isenção vem de lei.",
        "Imunidade do art. 150, VI, 'c' alcança impostos sobre patrimônio, renda e serviços.",
        "CTN art. 14 fixa três requisitos: não distribuir, aplicar no País, escriturar regularmente.",
        "Imunidade da folha (cota patronal) NÃO vem do art. 150 — vem do art. 195, §7º (CEBAS).",
        "Súmula Vinculante 52: imune ao IPTU mesmo se imóvel alugado, desde que aluguéis voltem à finalidade.",
      ],
      glossarioLicao: [
        ["Imunidade", "Vedação constitucional de tributar — só muda com emenda."],
        ["Isenção", "Benefício de lei — pode ser revogado por outra lei."],
        ["CTN", "Código Tributário Nacional (Lei 5.172/1966)."],
        ["Súmula Vinculante", "Entendimento do STF que vincula todos os juízes e a administração pública."],
      ],
    },

    {
      id: "m05-l02",
      titulo: "CEBAS — o que é e quanto vale",
      umaLinha:
        "CEBAS é a certificação que dá imunidade da contribuição patronal — e reduz cerca de 32 pontos percentuais da carga sobre folha em uma OSC de saúde.",
      porque:
        "É a alavanca financeira mais importante para uma OSC com folha de pessoal alta. Sem CEBAS, o custo do quadro fica 32% maior em encargos.",
      fonte: "01-legislacao/tributario/lc-187-2021-cebas.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            <Term k="CEBAS">CEBAS</Term> = <strong>Certificação de Entidades Beneficentes
            de Assistência Social</strong>. É concedida a entidades sem fins lucrativos que
            atuem em <strong>saúde, educação ou assistência social</strong> e cumpram requisitos
            específicos de cada eixo.
          </p>

          <h2>De onde vem</h2>
          <p>
            A norma que rege o CEBAS é a <strong>Lei Complementar nº 187, de 17/12/2021</strong>,
            que substituiu integralmente a antiga Lei 12.101/2009. Regulamenta o art. 195, §7º da
            Constituição Federal (que diz que entidades beneficentes de assistência social são
            "isentas" — termo que o STF interpreta como <strong>imunidade</strong>).
          </p>
          <p>
            A regulamentação federal está no <strong>Decreto nº 11.791/2023</strong>, publicado
            em 22/11/2023.
          </p>

          <h2>O efeito prático: a folha 32% mais leve</h2>
          <Tbl
            head={["Tributo", "Sem CEBAS", "Com CEBAS"]}
            rows={[
              ["Cota patronal de INSS (20%)", "Devida", "✅ Imune"],
              ["SAT/RAT (1% a 3%, ajustado pelo FAP)", "Devida", "✅ Imune"],
              ["Terceiros / Sistema S (~5,8%)", "Devida", "✅ Imune"],
              ["FGTS (8%)", "Devido", "❌ Continua devido"],
              ["INSS do empregado (descontado em folha)", "Devido", "❌ Continua devido"],
              ["IRRF", "Devido", "❌ Continua devido"],
            ]}
          />

          <Callout kind="info" label="Conta na ponta do lápis">
            <p>
              A imunidade <strong>elimina ~32 pontos percentuais</strong> da carga adicional
              sobre folha bruta (20% INSS patronal + ~3% SAT/RAT + ~5,8% Sistema S, mais o efeito
              indireto sobre 13º e férias). Em uma operação com folha de R$ 10 milhões/ano, isso
              representa, grosso modo, R$ 3 milhões/ano de economia tributária.
            </p>
          </Callout>

          <h2>Requisitos comuns a todos os eixos</h2>
          <Tbl
            head={["Requisito", "Conteúdo"]}
            rows={[
              ["Personalidade jurídica", "Direito privado, sem fins lucrativos (associação ou fundação)"],
              ["Estatuto", "Não distribuição de patrimônio, finalidade beneficente, destinação em caso de dissolução"],
              ["Não remuneração de dirigentes", "Com exceções para dirigente estatutário com vínculo CLT (art. 5º)"],
              ["Aplicação de superávits na finalidade", "Vedada a distribuição"],
              ["Demonstrações contábeis", "Padronizadas, com auditoria independente quando exigida"],
              ["Atendimento aos critérios do eixo", "Saúde, Educação ou Assistência Social — cada um tem o seu"],
            ]}
          />

          <h2>Eixo Saúde — requisitos específicos</h2>
          <ul>
            <li><strong>Atendimento mínimo ao SUS</strong> de <strong>60%</strong> (regra geral)</li>
            <li><strong>Convênio com gestor SUS</strong> obrigatório</li>
            <li>Comprovação por sistemas oficiais: <Term k="CNES">CNES</Term>, SIA, SIH</li>
            <li>Demonstrações contábeis no padrão da <strong>ITG 2002 (R1)</strong></li>
          </ul>

          <h2>Validade e renovação</h2>
          <Tbl
            head={["Aspecto", "Detalhe"]}
            rows={[
              ["Prazo de validade", "3 anos (regra geral)"],
              ["Renovação", "Antes do término, com comprovação de manutenção dos requisitos"],
              ["Indeferimento", "Cabe recurso administrativo"],
            ]}
          />

          <Callout kind="danger" label="Risco de perda retroativa">
            <p>
              Se em fiscalização fica demonstrado que a OSC <strong>não cumpria os requisitos</strong>
              (ex.: gratuidade abaixo de 60%), a certificação pode ser cassada com efeito retroativo
              — gerando passivo de contribuições patronais não pagas dos anos anteriores. É um
              risco financeiro de grande magnitude.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "CEBAS = Certificação de Entidades Beneficentes de Assistência Social (LC 187/2021).",
        "Eixos: saúde, educação ou assistência social.",
        "Imunidade: cota patronal INSS, SAT/RAT, Sistema S — economia ~32 pontos percentuais.",
        "FGTS continua devido. INSS do empregado e IRRF também.",
        "Eixo saúde: 60% atendimento SUS + convênio + ITG 2002 + CNES/SIA/SIH.",
        "Validade 3 anos. Perda retroativa é risco real.",
      ],
      glossarioLicao: [
        ["CEBAS", "Certificação que dá imunidade da contribuição previdenciária patronal."],
        ["Cota patronal", "Os 20% sobre folha que cabe ao empregador (Lei 8.212/91)."],
        ["SAT/RAT", "Adicional de 1-3% sobre folha para custear acidentes do trabalho."],
        ["Sistema S", "Conjunto de contribuições para entidades como SESC, SENAC, INCRA, etc."],
      ],
    },

    {
      id: "m05-l03",
      titulo: "O Decreto 11.791/2023 — como certificar e renovar",
      umaLinha:
        "O decreto detalha procedimentos: requerimento, análise pelo ministério da área, decisão, recurso, renovação a cada 3 anos, fiscalização contínua.",
      porque:
        "É o passo a passo operacional. Falhar no calendário ou na documentação bloqueia a certificação e retoma a carga tributária integral.",
      fonte: "01-legislacao/tributario/decreto-11791-2023-regulamentacao-cebas.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            O <strong>Decreto nº 11.791</strong>, publicado em 22/11/2023, regulamenta a LC 187/2021.
            Substituiu o Decreto 8.242/2014 (que regulamentava a Lei 12.101/2009 — agora revogada).
          </p>

          <h2>O procedimento de certificação — passo a passo</h2>
          <Tbl
            head={["Etapa", "Responsável", "Conteúdo"]}
            rows={[
              ["1. Requerimento", "Entidade interessada", "Documentação de habilitação + comprovação dos requisitos"],
              ["2. Análise técnica", "Ministério da área (Saúde, Educação ou Desenv. Social)", "Verificação técnica dos requisitos"],
              ["3. Decisão", "Ministério da área", "Concessão, indeferimento ou exigência de complementação"],
              ["4. Recurso", "Entidade", "Cabível contra decisão denegatória, no prazo do decreto"],
              ["5. Renovação", "Entidade certificada", "Antes do término dos 3 anos, com comprovação de manutenção"],
            ]}
          />

          <h2>Eixo Saúde (Capítulo III do decreto)</h2>
          <ul>
            <li>Convênio com gestor SUS — pré-requisito</li>
            <li>Atendimento mínimo ao SUS de 60% (regra geral)</li>
            <li>Comprovação por sistemas oficiais: CNES, SIA, SIH</li>
            <li>Demonstrações contábeis no padrão da ITG 2002 (R1)</li>
          </ul>

          <h2>Eixo Educação (Capítulo IV)</h2>
          <ul>
            <li>Programa de bolsas conforme o nível (educação básica, profissional, superior)</li>
            <li>Adesão a programas oficiais (Prouni, etc.) quando aplicável</li>
            <li>Comprovação por sistemas do MEC</li>
          </ul>

          <h2>Eixo Assistência Social (Capítulo V)</h2>
          <ul>
            <li>Inscrição no Conselho Municipal/Estadual de Assistência Social</li>
            <li>Atendimento gratuito e sem distinção a vulneráveis</li>
            <li>Tipologia conforme Resolução CNAS</li>
          </ul>

          <h2>Fiscalização contínua</h2>
          <Callout kind="warn" label="Não acaba quando se obtém o título">
            <p>
              A fiscalização é <strong>contínua</strong>, feita pelo ministério da área e pela
              Receita Federal. Descumprimento descoberto em qualquer momento pode levar à
              <strong> descertificação</strong>, com retomada da carga tributária integral —
              eventualmente com efeito retroativo.
            </p>
          </Callout>

          <h2>Riscos do calendário</h2>
          <Callout kind="danger" label="O calendário mata">
            <p>
              <strong>Renovação fora do prazo</strong> = lapso na imunidade. Mesmo que toda a
              documentação esteja em ordem, se o pedido for protocolado depois do vencimento,
              a OSC fica desprotegida no intervalo. Por isso, monitorar calendário de renovação
              é peça operacional, não administrativa secundária. <Sym kind="prazo" />
            </p>
          </Callout>

          <h2>Resumindo o que muda em saúde</h2>
          <p>
            Para uma OSC gestora de saúde, a sequência prática é:
          </p>
          <ol>
            <li>Firmar convênio com o gestor SUS (pré-requisito)</li>
            <li>Operar com atendimento ao SUS &gt; 60% e comprovar por CNES/SIA/SIH</li>
            <li>Manter demonstrações ITG 2002 atualizadas (auditadas, quando exigida auditoria)</li>
            <li>Apresentar requerimento ao Ministério da Saúde</li>
            <li>Acompanhar análise; responder eventuais exigências</li>
            <li>Após concessão, monitorar calendário de 3 anos para renovação</li>
          </ol>
        </>
      ),
      recap: [
        "Decreto 11.791/2023 vigente desde 22/11/2023; regulamenta a LC 187/2021.",
        "Procedimento: requerimento → análise → decisão (com possibilidade de recurso) → renovação em 3 anos.",
        "Eixo saúde exige convênio SUS, 60% de atendimento, CNES/SIA/SIH, ITG 2002.",
        "Fiscalização é contínua — descertificação pode ser retroativa.",
        "Calendário de renovação é crítico: protocolar antes do vencimento.",
      ],
      glossarioLicao: [
        ["CNES", "Cadastro Nacional de Estabelecimentos de Saúde."],
        ["SIA", "Sistema de Informações Ambulatoriais do SUS."],
        ["SIH", "Sistema de Informações Hospitalares do SUS."],
        ["Descertificação", "Perda da certificação CEBAS por descumprimento."],
      ],
    },

    {
      id: "m05-l04",
      titulo: "Reoneração da folha (Lei 14.973/2024) — não confundir com CEBAS",
      umaLinha:
        "Esta lei trata da volta gradual da contribuição patronal a 17 setores específicos da iniciativa privada — não tem efeito direto sobre OSCs de saúde, mas é confundida com CEBAS o tempo todo.",
      porque:
        "A confusão é frequente: 'minha OSC vai sofrer reoneração?'. Não. Mas é importante saber por que não, e qual é o regime correto da OSC.",
      fonte: "01-legislacao/tributario/lei-14973-2024-reoneracao-folha.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei nº 14.973, de 16/09/2024</strong>, dispõe sobre a transição da
            <strong> desoneração para a reoneração gradual</strong> da folha de pagamento de
            <strong> 17 setores</strong> historicamente beneficiados pela CPRB — Contribuição
            Previdenciária sobre a Receita Bruta (criada pela Lei 12.546/2011).
          </p>

          <h2>Os 17 setores beneficiados (não inclui saúde-OSC)</h2>
          <ul>
            <li><strong>Indústria</strong>: couro, calçados, confecções, têxtil, proteína animal, máquinas e equipamentos</li>
            <li><strong>Serviços</strong>: tecnologia da informação, call center, comunicação</li>
            <li><strong>Transporte</strong>: rodoviário de cargas, urbano, metrô-ferroviário</li>
            <li><strong>Construção</strong>: civil e pesada</li>
          </ul>

          <h2>Cronograma de reoneração</h2>
          <Tbl
            head={["Ano", "Alíquota sobre folha", "CPRB sobre receita"]}
            rows={[
              ["2024", "0% (desoneração mantida)", "Vigente conforme Lei 12.546/2011"],
              ["2025", "5%", "Reduzida proporcionalmente"],
              ["2026", "10%", "Reduzida proporcionalmente"],
              ["2027", "15%", "Reduzida proporcionalmente"],
              ["2028", "20% (cheia)", "Extinta"],
            ]}
          />

          <h2>Por que isso NÃO atinge OSC-saúde</h2>
          <Callout kind="info" label="Três motivos">
            <ol>
              <li><strong>Setor não enquadrado</strong>: saúde-OSC não está entre os 17 setores beneficiados</li>
              <li><strong>Regime distinto</strong>: OSC com CEBAS opera sob <Term k="imunidade">imunidade</Term> do
              art. 195, §7º CF (LC 187/2021) — regime que não é desoneração nem reoneração, é
              imunidade tributária</li>
              <li><strong>OSC sem CEBAS</strong>: paga cota patronal de 20% normalmente — não foi
              beneficiada pela desoneração, e portanto não é afetada pela reoneração</li>
            </ol>
          </Callout>

          <h2>Tabela de regimes (para fixar a diferença)</h2>
          <Tbl
            head={["Regime", "Quem se aplica", "Onde está", "Cota patronal"]}
            rows={[
              ["Regime padrão", "Empresas em geral", "Lei 8.212/91", "20% sobre folha"],
              ["Desoneração / CPRB", "17 setores específicos", "Lei 12.546/2011", "Substituído por % sobre receita bruta"],
              ["Reoneração gradual", "Os mesmos 17 setores", "Lei 14.973/2024", "Volta gradualmente para 20% até 2028"],
              ["Imunidade CEBAS", "OSC certificada", "CF art. 195, §7º + LC 187/2021", "Zero"],
            ]}
          />

          <Callout kind="warn" label="Pergunta frequente — e a resposta">
            <p>
              <strong>"Minha OSC vai pagar mais com a reoneração?"</strong>
            </p>
            <p>
              <strong>Não.</strong> Se a OSC tem CEBAS, continua imune. Se a OSC não tem CEBAS,
              continua pagando 20%. A reoneração só toca os 17 setores que estavam na
              desoneração — e nenhum deles é "OSC de saúde".
            </p>
          </Callout>

          <h2>Por que essa lei está na trilha</h2>
          <p>
            Porque a confusão é frequente em consultoria. Saber que a Lei 14.973/2024
            <strong> não muda a vida da OSC-saúde</strong>, e poder explicar por quê, é parte
            do trabalho. E também serve para <strong>acompanhar</strong> qualquer eventual
            ampliação futura desse regime — o que pode mudar o cenário.
          </p>
        </>
      ),
      recap: [
        "Lei 14.973/2024 trata da reoneração gradual da folha de 17 setores específicos.",
        "Cronograma: 5% (2025) → 10% (2026) → 15% (2027) → 20% (2028, cheia).",
        "Saúde-OSC NÃO está entre os 17 setores — não é afetada.",
        "Imunidade CEBAS é regime DIFERENTE da desoneração/CPRB.",
        "A peça está na trilha justamente para evitar a confusão habitual.",
      ],
      glossarioLicao: [
        ["Desoneração", "Substituição da cota patronal sobre folha por contribuição sobre receita bruta (CPRB)."],
        ["Reoneração", "Volta gradual à cota patronal sobre folha (Lei 14.973/2024)."],
        ["CPRB", "Contribuição Previdenciária sobre Receita Bruta (Lei 12.546/2011)."],
      ],
    },
  ],
};
