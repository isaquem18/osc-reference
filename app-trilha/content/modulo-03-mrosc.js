/* MÓDULO 3 — MROSC: o marco das parcerias
   Fontes:
   - 01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md
   - 01-legislacao/osc-marco-regulatorio/decreto-11948-2024-regulamentacao-mrosc.md */

const MODULO_03 = {
  id: "m03",
  numero: 3,
  icone: "🤝",
  titulo: "MROSC — o marco das parcerias",
  licoes: [
    {
      id: "m03-l01",
      titulo: "O que é o MROSC e por que ele existe",
      umaLinha:
        "MROSC é a lei que organiza, em todo o Brasil, as parcerias entre o Poder Público e as OSCs — define instrumentos, processo de seleção, plano de trabalho e prestação de contas.",
      porque:
        "Toda parceria entre uma OSC e o município (fora os contratos de gestão da OS) passa por aqui. Ele define o vocabulário, os prazos e as regras que reaparecem em todo o resto da operação.",
      fonte: "01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            <strong>MROSC</strong> = Marco Regulatório das Organizações da Sociedade Civil.
            É o nome popular da <strong>Lei nº 13.019, de 31 de julho de 2014</strong>.
            Antes dela, cada órgão público fazia parceria com OSC do jeito que entendia, com
            base em portarias e instruções pulverizadas. O MROSC <strong>uniformizou</strong>
            o regime em todo o país.
          </p>

          <Callout kind="info" label="Quando entrou em vigor">
            <ul>
              <li>Para a <strong>União, Estados e DF</strong>: 1º de janeiro de <strong>2016</strong></li>
              <li>Para os <strong>municípios</strong>: 1º de janeiro de <strong>2017</strong></li>
            </ul>
            <p>
              A regulamentação federal vigente é o <strong>Decreto nº 11.948/2024</strong>,
              que substituiu integralmente o Decreto 8.726/2016 (a próxima lição entra nesse decreto).
            </p>
          </Callout>

          <h2>Os três instrumentos criados pelo MROSC</h2>
          <Tbl
            head={["Instrumento", "Quem propõe", "Há repasse?"]}
            rows={[
              ["Termo de Fomento", "A OSC propõe ao poder público", "Sim"],
              ["Termo de Colaboração", "O poder público propõe à OSC", "Sim"],
              ["Acordo de Cooperação", "Qualquer parte", "Não — sem repasse de recurso"],
            ]}
          />
          <p>
            Em saúde municipal, os instrumentos mais usados são <strong>termo de fomento</strong>
            e <strong>termo de colaboração</strong> — quando o instrumento adequado não é o
            <Term k="contrato de gestão">contrato de gestão</Term> da Lei 9.637/1998 (que vimos no Módulo 2).
          </p>

          <h2>Princípios que organizam tudo</h2>
          <p>
            Quatro ideias atravessam toda a lei e ajudam a entender por que cada exigência existe:
          </p>
          <ol>
            <li><strong>Mútua cooperação</strong> — não é compra de serviço, é colaboração para um fim de interesse público</li>
            <li><strong>Chamamento público</strong> como regra para escolher a OSC parceira</li>
            <li><strong>Plano de trabalho</strong> como peça central do que vai ser feito</li>
            <li><strong>Prestação de contas</strong> obrigatória, com prazos e formato definidos</li>
          </ol>

          <h2>Estrutura macro da lei (88 artigos)</h2>
          <ul>
            <li>Disposições preliminares (princípios, conceitos)</li>
            <li>Habilitação das OSCs</li>
            <li>Procedimento de Manifestação de Interesse Social (PMIS)</li>
            <li>Chamamento público (regra) e dispensa/inexigibilidade</li>
            <li>Plano de trabalho e sua aprovação</li>
            <li>Celebração da parceria</li>
            <li>Execução e monitoramento</li>
            <li>Prestação de contas (arts. 63 a 72) — capítulo central</li>
            <li>Sanções</li>
            <li>Disposições finais e transitórias</li>
          </ul>

          <Callout kind="warn" label="Estados e municípios podem regulamentar">
            <p>
              O MROSC é nacional, mas estados, DF e municípios podem editar regulamentação própria,
              desde que respeitem os princípios e regras gerais da lei nacional. Por isso, em cada
              cidade pode haver decreto municipal específico — sempre verificar.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "MROSC = Lei 13.019/2014, vigente para União/Estados/DF desde 2016 e para municípios desde 2017.",
        "Criou três instrumentos: termo de fomento, termo de colaboração, acordo de cooperação.",
        "Princípios: mútua cooperação, chamamento público, plano de trabalho, prestação de contas.",
        "Regulamentação federal atual: Decreto 11.948/2024.",
        "Estados e municípios podem editar regulamento próprio — sempre verificar.",
      ],
      glossarioLicao: [
        ["MROSC", "Marco Regulatório das Organizações da Sociedade Civil — Lei 13.019/2014."],
        ["Termo de Fomento", "Parceria com repasse, proposta pela OSC."],
        ["Termo de Colaboração", "Parceria com repasse, proposta pelo poder público."],
        ["Acordo de Cooperação", "Parceria sem repasse de recurso."],
      ],
    },

    {
      id: "m03-l02",
      titulo: "Chamamento público, dispensa e inexigibilidade",
      umaLinha:
        "A regra é selecionar a OSC por chamamento público (uma 'chamada' aberta com critérios). A dispensa e a inexigibilidade são exceções com hipóteses taxativas.",
      porque:
        "É como o município legitima a escolha da OSC. Se o procedimento for falho, a parceria pode ser questionada — e a operação BPO é diretamente afetada.",
      fonte: "01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md (arts. 24, 30-31)",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            O MROSC determina, no <strong>art. 24</strong>, que a regra é o <strong>chamamento
            público</strong>: uma chamada aberta, com critérios objetivos, em que várias OSCs
            podem se candidatar para executar uma parceria.
          </p>
          <p>
            A ideia é evitar o "convite direto" sem justificativa: se o município vai destinar
            recurso público a uma OSC, precisa de um processo competitivo — semelhante a uma
            licitação, mas adaptado à natureza da parceria.
          </p>

          <h2>Como funciona o chamamento público</h2>
          <ol>
            <li>O ente público publica edital descrevendo o objeto da parceria, metas, recursos disponíveis</li>
            <li>OSCs interessadas apresentam <strong>plano de trabalho</strong></li>
            <li>Comissão de Seleção avalia conforme critérios do edital</li>
            <li>Resultado é divulgado; cabe recurso</li>
            <li>OSC vencedora apresenta documentos de habilitação (art. 33)</li>
            <li>Celebração do termo</li>
          </ol>

          <Callout kind="info" label="Critérios qualitativos (Decreto 11.948/2024)">
            <p>
              O novo decreto regulamentar permitiu privilegiar critérios como
              <strong> inovação, criatividade, territorialidade e sustentabilidade</strong> no
              chamamento — não apenas o menor preço.
            </p>
          </Callout>

          <h2>Dispensa de chamamento (art. 30)</h2>
          <p>
            O chamamento pode ser <strong>dispensado</strong> em hipóteses específicas previstas
            na lei. Não é uma escolha discricionária — são casos taxativos. Exemplos:
          </p>
          <ul>
            <li>Urgência em razão de paralisação de serviços essenciais</li>
            <li>Guerra, calamidade pública, grave perturbação da ordem</li>
            <li>Programas de proteção a pessoas ameaçadas</li>
            <li>Atividades voltadas a inovação, em alguns casos</li>
          </ul>

          <h2>Inexigibilidade (art. 31)</h2>
          <p>
            Acontece quando o chamamento é <strong>inviável por inexistência de competição</strong>
            — por exemplo, há uma única OSC com a especificidade técnica para executar o objeto.
            Aqui também, é exceção, exige justificativa formal e fundamentada.
          </p>

          <h2>Por que isso importa para a operação</h2>
          <Callout kind="warn" label="Risco operacional">
            <p>
              Se o procedimento de seleção for inválido (sem justificativa adequada para
              dispensa, sem critérios objetivos no chamamento), a parceria pode ser questionada
              pelo Tribunal de Contas, pelo Ministério Público ou por qualquer interessado.
              Isso pode <strong>suspender repasses</strong>, atingindo diretamente o pagamento
              dos profissionais que a OSC sustenta.
            </p>
          </Callout>

          <h2>Habilitação da OSC (art. 33)</h2>
          <p>
            Antes de assinar a parceria, a OSC apresenta documentos que atestam regularidade:
          </p>
          <ul>
            <li>Certidão de regularidade fiscal e tributária</li>
            <li>Certidão negativa de débitos trabalhistas</li>
            <li>Estatuto e atos constitutivos</li>
            <li>Comprovação de tempo de existência mínimo (varia por nível: 1 a 3 anos)</li>
            <li>Experiência prévia na área de atuação</li>
            <li>Capacidade técnica e operacional</li>
          </ul>
        </>
      ),
      recap: [
        "Regra: chamamento público (art. 24).",
        "Exceções: dispensa (art. 30) e inexigibilidade (art. 31), em hipóteses taxativas.",
        "Critérios qualitativos foram ampliados pelo Decreto 11.948/2024.",
        "Habilitação da OSC (art. 33) exige certidões, estatuto, tempo de existência e capacidade técnica.",
        "Procedimento falho = risco de suspensão do repasse mais à frente.",
      ],
      glossarioLicao: [
        ["Chamamento público", "Processo competitivo aberto para selecionar a OSC parceira."],
        ["Dispensa", "Hipótese excepcional em que o chamamento pode deixar de ser feito (lista taxativa, art. 30)."],
        ["Inexigibilidade", "Quando o chamamento é inviável por inexistência de competição (art. 31)."],
        ["Habilitação", "Conjunto de documentos que comprovam regularidade da OSC para celebrar a parceria."],
      ],
    },

    {
      id: "m03-l03",
      titulo: "Plano de trabalho e conta específica",
      umaLinha:
        "O plano de trabalho define exatamente o que pode ser feito (e pago) com o recurso. A conta específica isola o dinheiro de cada parceria — recurso de uma não se mistura com o de outra.",
      porque:
        "São as duas peças que sustentam a prestação de contas. Tudo o que sair fora do plano de trabalho ou for pago de outra conta vira motivo para glosa.",
      fonte: "01-legislacao/osc-marco-regulatorio/lei-13019-2014-mrosc.md (arts. 42, 46, 51)",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            Duas peças centrais aparecem em cada parceria do MROSC e ditam o ritmo de toda
            a operação contábil-financeira: o <strong>plano de trabalho</strong> e a
            <strong> conta específica</strong>.
          </p>

          <h2>Plano de trabalho (art. 42)</h2>
          <p>
            O plano de trabalho é o <strong>documento que descreve, em detalhe, o que a parceria
            vai realizar</strong>: metas, prazos, etapas, indicadores e — fundamental para o
            financeiro — as <strong>rubricas de despesa</strong> autorizadas.
          </p>

          <Tbl
            head={["O que o plano traz", "Por que importa para a operação"]}
            rows={[
              ["Metas e indicadores", "Determinam o que precisa ser comprovado"],
              ["Cronograma de execução", "Pauta o calendário do BPO"],
              ["Rubricas de despesa permitidas", "Folha só pode pagar o que está aqui"],
              ["Valor previsto por rubrica", "Limite de cada categoria"],
              ["Cronograma de desembolso", "Quando o município repassa cada parcela"],
            ]}
          />

          <Callout kind="danger" label="Regra de ouro">
            <p>
              <strong>Pagamento fora do plano de trabalho = glosa imediata.</strong> Se o plano
              prevê "pessoal de enfermagem" e a OSC paga uma campanha publicitária com aquele
              dinheiro, a despesa será rejeitada na prestação de contas. O dinheiro pode ter que
              ser devolvido com correção.
            </p>
          </Callout>

          <h2>Despesas custeáveis (art. 46)</h2>
          <p>
            A lei lista o que <strong>pode</strong> ser pago com recurso da parceria. Em geral:
          </p>
          <ul>
            <li>Remuneração de pessoal (com encargos)</li>
            <li>Diárias e passagens</li>
            <li>Aquisição de material de consumo</li>
            <li>Aquisição de equipamento e material permanente</li>
            <li>Custos indiretos (com limites e justificativa)</li>
            <li>Tarifas bancárias da conta específica</li>
          </ul>

          <h2>Conta específica (art. 51)</h2>
          <p>
            Cada parceria do MROSC <strong>obriga</strong> a OSC a abrir uma conta bancária
            <strong> específica</strong> em instituição financeira pública. Todo o repasse da
            parceria entra nessa conta, e todos os pagamentos relativos àquela parceria saem
            dessa conta.
          </p>

          <Callout kind="warn" label="Não pode misturar">
            <p>
              Se a OSC tem três parcerias, são três contas. Recurso da parceria A não pode pagar
              despesa da parceria B. Mistura é causa frequente de glosa em qualquer fiscalização.
            </p>
          </Callout>

          <h2>Como isso conecta com o plano de contas</h2>
          <p>
            Como veremos no Módulo 11 (plano de contas), cada conta específica vira uma
            <strong>subconta de bancos</strong> no razão. E cada parceria vira um
            <strong>projeto/contrato</strong> que filtra todas as receitas e despesas relacionadas.
            É a única forma de gerar a prestação de contas em formato exigido sem retrabalho.
          </p>

          <h2>Diagrama do fluxo</h2>
          <div className="diagram-wrap">
            <svg viewBox="0 0 700 240" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="20" width="180" height="60" rx="6" fill="#d8eaf2" stroke="#1c6e8c" strokeWidth="2"/>
              <text x="110" y="48" fontSize="13" textAnchor="middle" fill="#0c3a4e" fontWeight="600">Município</text>
              <text x="110" y="65" fontSize="11" textAnchor="middle" fill="#0c3a4e">repasse mensal</text>

              <rect x="260" y="20" width="180" height="60" rx="6" fill="#fff8d6" stroke="#f0c91d" strokeWidth="2"/>
              <text x="350" y="48" fontSize="13" textAnchor="middle" fill="#6f5b00" fontWeight="600">Conta específica</text>
              <text x="350" y="65" fontSize="11" textAnchor="middle" fill="#6f5b00">só esta parceria</text>

              <rect x="500" y="20" width="180" height="60" rx="6" fill="#e2f3e0" stroke="#4d8b3f" strokeWidth="2"/>
              <text x="590" y="48" fontSize="13" textAnchor="middle" fill="#1d4d1a" fontWeight="600">Despesas previstas</text>
              <text x="590" y="65" fontSize="11" textAnchor="middle" fill="#1d4d1a">no plano de trabalho</text>

              <line x1="200" y1="50" x2="260" y2="50" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow2)"/>
              <line x1="440" y1="50" x2="500" y2="50" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow2)"/>

              <rect x="20" y="140" width="660" height="80" rx="8" fill="#fce4e4" stroke="#c44545" strokeWidth="2" strokeDasharray="6 4"/>
              <text x="350" y="170" fontSize="13" textAnchor="middle" fill="#7a1f1f" fontWeight="600">Pagamento fora do plano OU de outra conta</text>
              <text x="350" y="195" fontSize="12" textAnchor="middle" fill="#7a1f1f">→ GLOSA na prestação de contas</text>

              <defs>
                <marker id="arrow2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#52606d"/>
                </marker>
              </defs>
            </svg>
          </div>
        </>
      ),
      recap: [
        "Plano de trabalho (art. 42) descreve metas, cronograma e rubricas — define o que pode ser pago.",
        "Despesa fora do plano = glosa.",
        "Conta específica (art. 51) por parceria — isolamento absoluto de recursos.",
        "Recurso de uma parceria não pode pagar despesa de outra.",
        "Plano de contas precisa refletir essa separação para a prestação de contas funcionar.",
      ],
      glossarioLicao: [
        ["Plano de trabalho", "Documento que descreve metas, cronograma, rubricas e valores da parceria."],
        ["Rubrica", "Categoria de despesa permitida (pessoal, material, serviços, etc.)."],
        ["Conta específica", "Conta bancária dedicada à parceria, em banco público (art. 51)."],
        ["Glosa", "Rejeição de despesa em prestação de contas — gera obrigação de devolver."],
      ],
    },

    {
      id: "m03-l04",
      titulo: "O Decreto 11.948/2024 — o que mudou na prática",
      umaLinha:
        "O decreto regulamentar atual substituiu o de 2016, simplificou procedimentos, deu papel ativo à Administração e abriu critérios qualitativos no julgamento.",
      porque:
        "É o regulamento federal vigente — o que vale para parcerias com órgãos federais. Estados e municípios podem ter regulamentação própria, mas frequentemente seguem este como referência.",
      fonte: "01-legislacao/osc-marco-regulatorio/decreto-11948-2024-regulamentacao-mrosc.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            O <strong>Decreto nº 11.948</strong>, publicado em 12/03/2024, regulamenta no
            âmbito federal a Lei 13.019/2014. Substituiu integralmente o antigo Decreto 8.726/2016.
          </p>

          <h2>O que mudou em relação ao decreto anterior</h2>
          <Tbl
            head={["Tema", "Inovação"]}
            rows={[
              ["Conceitos", "Complementação dos conceitos de termo de fomento e termo de colaboração para maior clareza"],
              ["Papel da Administração", "Obrigação de orientar e facilitar a parceria, atuando ativamente desde o início"],
              ["Emendas parlamentares", "Regras específicas para parcerias oriundas de emendas"],
              ["Critérios qualitativos", "Pode privilegiar inovação, criatividade, territorialidade, sustentabilidade no chamamento"],
              ["Flexibilização", "Dispensa de autorização prévia para alterações que não excedam 10% do valor do contrato"],
              ["Destinação de bens", "Bens adquiridos podem permanecer com a OSC ou com beneficiários, demonstrada utilidade social"],
            ]}
          />

          <h2>O que muda na operação BPO</h2>
          <Callout kind="success" label="Mais flexibilidade">
            <p>
              <strong>Plano de trabalho mais flexível</strong> — alterações até 10% do valor sem
              autorização prévia simplifica ajustes operacionais frequentes (remanejo de rubricas
              dentro de uma mesma natureza).
            </p>
          </Callout>
          <Callout kind="success" label="Bens previsíveis">
            <p>
              <strong>Destinação de bens ao final da parceria</strong> agora é mais previsível.
              Antes, havia muitas dúvidas sobre o que fazer com equipamentos comprados pela OSC
              com recurso da parceria.
            </p>
          </Callout>
          <Callout kind="info" label="Apoio do parceiro público">
            <p>
              <strong>Orientação ativa do parceiro público</strong> pode reduzir glosa por
              divergência interpretativa: o município passa a ter o dever de orientar a OSC, não
              só fiscalizá-la depois.
            </p>
          </Callout>

          <h2>O que ainda exige cuidado</h2>
          <ul>
            <li>
              <strong>Aplicação a entes subnacionais</strong> — o decreto é federal. Estados e
              municípios podem ter regulamentação distinta. Sempre verificar.
            </li>
            <li>
              <strong>Limite de 10% para alterações</strong> — controlar para não ultrapassar.
            </li>
            <li>
              <strong>Critérios qualitativos no edital</strong> podem variar — atenção ao chamamento específico.
            </li>
            <li>
              <strong>Coexistência com regulamentações anteriores</strong> — parcerias antigas
              podem seguir o regramento do Decreto 8.726/2016 durante a transição.
            </li>
          </ul>

          <h2>Resumindo a posição do decreto</h2>
          <p>
            Quando alguém disser "essa parceria segue o MROSC", há três peças para olhar:
          </p>
          <ol>
            <li>A <strong>Lei 13.019/2014</strong> — princípios e estrutura geral</li>
            <li>O <strong>Decreto regulamentador</strong> aplicável (federal, estadual ou municipal)</li>
            <li>O <strong>edital de chamamento</strong> (e o termo assinado) — particulariza ainda mais</li>
          </ol>
        </>
      ),
      recap: [
        "Decreto 11.948/2024 vigente desde 12/03/2024; substituiu integralmente o Decreto 8.726/2016.",
        "Trouxe critérios qualitativos (inovação, criatividade, territorialidade, sustentabilidade).",
        "Permitiu alterações no plano de trabalho até 10% sem autorização prévia.",
        "Definiu papel ativo da Administração: orientar, não só fiscalizar.",
        "Estados e municípios podem editar regulamentação própria — sempre verificar.",
      ],
      glossarioLicao: [
        ["Decreto regulamentador", "Norma do Executivo que detalha como aplicar uma lei."],
        ["Emenda parlamentar", "Recurso destinado por parlamentar individualmente para programa específico."],
        ["Critério qualitativo", "Avaliação que vai além do valor, considerando inovação, contexto territorial, etc."],
      ],
    },
  ],
};
