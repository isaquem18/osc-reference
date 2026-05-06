/* MÓDULO 1 — Fundamentos
   Fonte: 06-negocio/proposta-valor.md, GLOSSARIO.md, README.md */

const MODULO_01 = {
  id: "m01",
  numero: 1,
  icone: "🌱",
  titulo: "Fundamentos — o que é tudo isso",
  licoes: [
    {
      id: "m01-l01",
      titulo: "O que é uma OSC e por que ela existe",
      umaLinha:
        "Uma OSC é uma organização privada que atua para o interesse público sem distribuir lucro entre quem a controla.",
      porque:
        "Antes de entender contabilidade ou folha de pagamento de uma OSC, é preciso entender o que ela é juridicamente — porque tudo o que vem depois (regras de contratação, normas contábeis, fiscalização) muda em função desse status.",
      fonte: "06-negocio/proposta-valor.md · GLOSSARIO.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            <strong>OSC</strong> é a sigla de <Term k="OSC">Organização da Sociedade Civil</Term>.
            É um nome técnico que cobre vários tipos de entidade — associações, fundações, organizações
            sociais — que têm uma característica em comum: <strong>são privadas, mas não existem para
            dar lucro</strong> a quem as controla.
          </p>
          <p>
            Pense numa empresa comum (uma padaria, uma loja, uma fábrica): ela existe para gerar
            resultado financeiro para os donos. Uma OSC é diferente. Ela pode arrecadar dinheiro,
            pagar funcionários, ter prédios e equipamentos — mas o resultado positivo não é dividido
            entre os "donos". Esse resultado tem que voltar para a finalidade da entidade
            (atender mais pessoas, comprar mais material, ampliar o serviço).
          </p>

          <h2>O "Terceiro Setor"</h2>
          <p>
            Você vai ouvir muito a expressão <em>terceiro setor</em>. Ela significa simplesmente isto:
          </p>
          <Tbl
            head={["Setor", "Quem é", "Finalidade"]}
            rows={[
              ["Primeiro setor", "Estado (governos federal, estadual, municipal)", "Interesse público, financiado por impostos"],
              ["Segundo setor", "Mercado (empresas privadas com fins lucrativos)", "Lucro para os sócios"],
              ["Terceiro setor", "Organizações privadas sem fins lucrativos (as OSCs)", "Interesse público, sem distribuir lucro"],
            ]}
          />

          <h2>O que uma OSC pode fazer</h2>
          <p>
            Uma OSC pode atuar em qualquer área de interesse público: educação, cultura, meio ambiente,
            assistência social, saúde, direitos humanos, esportes, ciência. O foco desta trilha é uma
            fatia muito específica desse universo: as OSCs que <strong>administram serviços de saúde
            para municípios brasileiros</strong>.
          </p>

          <Callout kind="info" label="O nicho desta trilha">
            <p>
              Há décadas, prefeituras brasileiras — sobretudo de cidades pequenas e médias —
              terceirizam a operação de unidades do SUS para OSCs especializadas. A OSC contratada
              opera Unidades Básicas de Saúde (UBS), Unidades de Pronto Atendimento (UPA), hospitais,
              programas de Saúde da Família, ambulatórios. Toda esta trilha gira em torno
              dessa realidade.
            </p>
          </Callout>

          <h2>Por que isso é complexo</h2>
          <p>
            Uma OSC que opera serviços de saúde municipal é, ao mesmo tempo:
          </p>
          <ul>
            <li>Uma pessoa jurídica de direito privado (igual a uma empresa)</li>
            <li>Que recebe dinheiro público (igual a um órgão de governo)</li>
            <li>Que contrata profissionais regulamentados (médicos, enfermeiros)</li>
            <li>Que precisa prestar contas a vários órgãos ao mesmo tempo</li>
          </ul>
          <p>
            Isso explica por que essa trilha existe: o conjunto de regras é vasto, técnico e disperso.
            Os módulos seguintes destrincham cada pedaço.
          </p>
        </>
      ),
      recap: [
        "OSC = Organização da Sociedade Civil — entidade privada sem fins lucrativos.",
        "Não distribui lucro: superávits voltam para a finalidade.",
        "É chamada de 'terceiro setor', em contraste com Estado (1º) e mercado (2º).",
        "Esta trilha foca OSCs que gerenciam serviços do SUS para municípios brasileiros.",
      ],
      glossarioLicao: [
        ["OSC", "Organização da Sociedade Civil — pessoa jurídica privada do terceiro setor."],
        ["Terceiro setor", "Universo das organizações privadas sem fins lucrativos."],
        ["Superávit", "Resultado positivo de uma OSC — substitui o termo 'lucro'."],
      ],
    },

    {
      id: "m01-l02",
      titulo: "Como o dinheiro chega na OSC de saúde",
      umaLinha:
        "Municípios contratam a OSC para operar unidades do SUS; o repasse mensal do município sustenta a folha e a operação.",
      porque:
        "Entender de onde vem o dinheiro é o primeiro passo para entender por que existem tantas obrigações de prestação de contas, fiscalização e segregação contábil.",
      fonte: "06-negocio/proposta-valor.md (§1.1, §1.2)",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            O fluxo financeiro de uma OSC gestora de saúde municipal tem um formato típico:
          </p>
          <div className="diagram-wrap">
            <svg viewBox="0 0 700 230" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="80" width="170" height="70" rx="8" fill="#d8eaf2" stroke="#1c6e8c" strokeWidth="2"/>
              <text x="105" y="110" fontSize="14" textAnchor="middle" fill="#0c3a4e" fontWeight="600">União / Estado</text>
              <text x="105" y="128" fontSize="11" textAnchor="middle" fill="#0c3a4e">Repasses SUS</text>

              <rect x="265" y="80" width="170" height="70" rx="8" fill="#d8eaf2" stroke="#1c6e8c" strokeWidth="2"/>
              <text x="350" y="110" fontSize="14" textAnchor="middle" fill="#0c3a4e" fontWeight="600">Município</text>
              <text x="350" y="128" fontSize="11" textAnchor="middle" fill="#0c3a4e">Contrata a OSC</text>

              <rect x="510" y="80" width="170" height="70" rx="8" fill="#fff8d6" stroke="#f0c91d" strokeWidth="2"/>
              <text x="595" y="110" fontSize="14" textAnchor="middle" fill="#6f5b00" fontWeight="600">OSC</text>
              <text x="595" y="128" fontSize="11" textAnchor="middle" fill="#6f5b00">Opera unidades</text>

              <line x1="190" y1="115" x2="265" y2="115" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow)"/>
              <line x1="435" y1="115" x2="510" y2="115" stroke="#52606d" strokeWidth="2" markerEnd="url(#arrow)"/>

              <text x="227" y="105" fontSize="10" textAnchor="middle" fill="#52606d">$$</text>
              <text x="472" y="105" fontSize="10" textAnchor="middle" fill="#52606d">$$ (contrato)</text>

              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#52606d"/>
                </marker>
              </defs>
            </svg>
          </div>

          <h2>De onde vem o dinheiro</h2>
          <p>
            O município que contrata a OSC raramente sustenta a saúde só com dinheiro próprio.
            Boa parte vem de <strong>repasses do SUS</strong> (fundo federal, fundo estadual)
            que entram no orçamento municipal e são, em seguida, destinados ao serviço prestado pela OSC.
          </p>

          <h2>Quanto pesa a folha</h2>
          <Callout kind="info" label="Número-chave">
            A folha de pagamento dessas OSCs representa tipicamente <strong>60% a 70% do valor do
            contrato com o município</strong>. Em outras palavras: de cada R$ 100 que entram do
            município, R$ 60 a R$ 70 saem para pagar gente — médicos, enfermeiros, técnicos,
            agentes de saúde, equipe administrativa.
          </Callout>

          <h2>Quem trabalha lá</h2>
          <p>
            Uma OSC de porte médio do nicho costuma operar com <strong>200 a 2.000 colaboradores
            ativos</strong>, distribuídos entre as unidades que ela administra. Esses colaboradores
            estão em três regimes principais (que veremos com calma no Módulo 6):
          </p>
          <ul>
            <li><strong>CLT</strong> — empregados com vínculo formal (a maioria do quadro fixo)</li>
            <li><strong>RPA</strong> — autônomos (típico de plantonistas médicos)</li>
            <li><strong>PJ</strong> — pessoa jurídica (médicos e prestadores especializados)</li>
          </ul>

          <h2>O tamanho do contrato</h2>
          <p>
            Os contratos do município com a OSC variam bastante em valor. Para se ter uma
            ordem de grandeza:
          </p>
          <Tbl
            head={["Faixa", "Valor anual típico"]}
            rows={[
              ["Pequeno", "R$ 5 milhões"],
              ["Médio", "R$ 20 a R$ 80 milhões"],
              ["Grande", "Até R$ 200 milhões"],
            ]}
          />

          <Callout kind="warn" label="Por que isso vai importar">
            <p>
              Esse dinheiro é <strong>público</strong>. Por isso, a fiscalização é forte: Tribunais
              de Contas (TCM, TCE, TCU), Ministério Público, Câmara de Vereadores, Conselho
              Municipal de Saúde — todos podem cobrar prestação de contas. Erros geram <em>glosa</em>
              (recusa de despesas), rescisão contratual e exposição reputacional.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "A OSC opera unidades do SUS por contrato com o município.",
        "Folha = 60% a 70% do valor do contrato.",
        "Operações típicas têm 200 a 2.000 colaboradores ativos.",
        "Contratos vão de R$ 5 milhões a R$ 200 milhões/ano.",
        "Por ser dinheiro público, a fiscalização é intensa.",
      ],
      glossarioLicao: [
        ["Glosa", "Recusa de despesa em prestação de contas — o órgão fiscalizador não aceita o gasto."],
        ["Repasse", "Transferência de recurso público (em geral mensal) do ente que paga ao que executa."],
      ],
    },

    {
      id: "m01-l03",
      titulo: "O mapa da trilha — para onde estamos indo",
      umaLinha:
        "A trilha vai do conceito básico de OSC até prestação de contas avançada, em 18 módulos com progressão linear.",
      porque:
        "Saber onde cada peça encaixa ajuda a manter o raciocínio quando o tema fica técnico — e mostra que cada lição está construindo sobre as anteriores.",
      fonte: "Estrutura da trilha · base de conhecimento mamede",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A trilha tem três grandes blocos. Cada bloco depende do anterior, então a ordem importa:
          </p>

          <h2>Bloco 1 — O terreno (Módulos 1 a 8)</h2>
          <p>
            Quem é a OSC, em que tipo de parceria ela atua com o município, em que sistema de saúde
            ela está inserida, que profissionais ela contrata e quais são os principais riscos
            de conformidade. É a base. Sem isso, a contabilidade fica solta.
          </p>
          <ul>
            <li><Sym kind="legal" /> Tipos jurídicos, MROSC, SUS, CEBAS</li>
            <li><Sym kind="pessoas" /> Regimes de contratação, profissões reguladas</li>
            <li><Sym kind="risco" /> LGPD, PLD-FT</li>
          </ul>

          <h2>Bloco 2 — A contabilidade (Módulos 9 a 12)</h2>
          <p>
            Como a OSC contabiliza diferente de uma empresa comum, quais normas técnicas se aplicam,
            como o plano de contas é estruturado e como ficam as demonstrações contábeis.
          </p>
          <ul>
            <li><Sym kind="demo" /> ITG 2002, NBC TGs aplicáveis</li>
            <li>Plano de contas e centros de custo</li>
            <li>Balanço, DRE, DMPL, DFC, Notas Explicativas</li>
          </ul>

          <h2>Bloco 3 — A operação (Módulos 13 a 18)</h2>
          <p>
            Como funciona o ciclo mensal da folha, quais obrigações acessórias precisam ser
            entregues a cada mês, como se faz a prestação de contas para cada órgão, como se
            organiza a governança interna — e, no fim, uma visão de como esse trabalho de
            consultoria se monta como negócio.
          </p>
          <ul>
            <li><Sym kind="valor" /> Folha mensal, encargos, calendário operacional</li>
            <li><Sym kind="acessoria" /> eSocial, EFD-Reinf, DCTFWeb, ECD, ECF</li>
            <li>Prestação de contas (MROSC, contrato de gestão, CEBAS, Conselho de Saúde)</li>
            <li>Governança e visão de negócio</li>
          </ul>

          <Callout kind="success" label="Como aproveitar melhor">
            <p>
              Comece pela primeira lição do Módulo 1 e siga até o fim. Os termos técnicos (com
              linha tracejada por baixo) mostram a definição quando você passa o mouse — não precisa
              decorar. O importante é entender o conjunto.
            </p>
          </Callout>

          <h2>Notação visual da trilha</h2>
          <p>
            Alguns símbolos aparecem ao longo das lições com significado fixo:
          </p>
          <Tbl
            head={["Símbolo", "Significado"]}
            rows={[
              ["⚖️", "Base legal (lei, decreto, resolução)"],
              ["📊", "Demonstração contábil"],
              ["👥", "Pessoas / RH"],
              ["📅", "Prazo importante"],
              ["⚠️", "Risco / atenção"],
              ["💰", "Rubrica financeira"],
              ["✅ / ❌", "Obrigatório / vedado"],
              ["🤝", "Parceria"],
              ["🧾", "Obrigação acessória"],
            ]}
          />
        </>
      ),
      recap: [
        "Trilha em 3 blocos: o terreno (M1-M8), a contabilidade (M9-M12) e a operação (M13-M18).",
        "Ordem importa: cada módulo pressupõe os anteriores.",
        "Termos com linha tracejada têm definição ao passar o mouse.",
        "Símbolos têm significado fixo (⚖️ legal, 📊 demonstração, 👥 pessoas, ⚠️ risco, etc.).",
      ],
    },
  ],
};
