/* MÓDULO 4 — SUS e o contexto da saúde
   Fontes:
   - 01-legislacao/saude-publica/lei-8080-1990-sus.md
   - 01-legislacao/saude-publica/lei-8142-1990-conselhos-sus.md
   - 01-legislacao/saude-publica/lc-141-2012-financiamento-sus.md */

const MODULO_04 = {
  id: "m04",
  numero: 4,
  icone: "🏥",
  titulo: "SUS — o contexto da saúde",
  licoes: [
    {
      id: "m04-l01",
      titulo: "A Lei Orgânica do SUS — onde a OSC se encaixa",
      umaLinha:
        "A Lei 8.080/1990 cria o SUS, define seus princípios e — crucialmente — autoriza a participação complementar de entidades privadas e do terceiro setor nos serviços públicos de saúde.",
      porque:
        "É a lei que dá fundamento jurídico para uma OSC operar serviços de saúde pública. Sem ela, todo o modelo desabaria.",
      fonte: "01-legislacao/saude-publica/lei-8080-1990-sus.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei nº 8.080, de 19/09/1990</strong>, é conhecida como <strong>Lei Orgânica
            da Saúde</strong>. Junto com a Lei 8.142/1990 (que veremos na próxima lição), forma
            o pilar legal do <Term k="SUS">SUS — Sistema Único de Saúde</Term>.
          </p>

          <h2>O que é o SUS, na definição legal</h2>
          <p>
            O art. 4º define o SUS como o <strong>conjunto de ações e serviços de saúde prestados
            por órgãos e instituições públicas e privadas conveniadas</strong>. A inclusão das
            "instituições privadas conveniadas" abriu a porta para a contratação de OSCs.
          </p>

          <h2>Os princípios do SUS (art. 7º)</h2>
          <Tbl
            head={["Princípio", "O que significa"]}
            rows={[
              ["Universalidade", "Acesso aos serviços em todos os níveis de assistência"],
              ["Integralidade", "Conjunto articulado e contínuo de ações preventivas e curativas"],
              ["Equidade", "Igualdade de assistência sem preconceitos ou privilégios"],
              ["Descentralização", "Direção única em cada esfera de governo"],
              ["Participação da comunidade", "Desenvolvida em conjunto com a Lei 8.142/1990"],
              ["Resolutividade", "Capacidade de solucionar problemas no nível adequado"],
              ["Atenção humanizada", "Incluída pela Lei 15.126/2025"],
            ]}
          />

          <h2>O fundamento da contratação da OSC (arts. 24 a 26)</h2>
          <Callout kind="info" label="O artigo-chave">
            <p>
              Os <strong>arts. 24 a 26</strong> autorizam a <strong>participação complementar
              da iniciativa privada e do terceiro setor</strong> no SUS. É essa autorização que
              dá fundamento legal à contratação da OSC pelo município. Sem esses artigos, o
              modelo das OSCs gestoras de saúde não existiria.
            </p>
          </Callout>

          <h2>O Plano de Saúde do município (art. 36)</h2>
          <p>
            O art. 36 institui o <strong>Plano de Saúde</strong> como instrumento de planejamento
            do gestor. É no Plano que estão as prioridades, metas e investimentos da saúde
            municipal — e qualquer contrato com OSC <strong>tem que estar alinhado a esse Plano</strong>.
          </p>
          <Callout kind="warn" label="Risco direto">
            <p>
              Operação fora do Plano de Saúde municipal pode <strong>invalidar o repasse</strong>.
              Se o município paga a OSC para algo que não está no Plano, o gasto pode ser glosado
              em fiscalização do Tribunal de Contas.
            </p>
          </Callout>

          <h2>Atualizações recentes da lei</h2>
          <p>
            A Lei 8.080/1990 sofre alterações constantes. Algumas das mais recentes:
          </p>
          <Tbl
            head={["Data", "Lei", "O que mudou"]}
            rows={[
              ["27/12/2022", "Lei 14.510/2022", "Telessaúde — incluiu Título III-A (arts. 26-A a 26-H)"],
              ["09/05/2023", "Lei 14.572/2023", "Política Nacional de Saúde Bucal"],
              ["03/07/2024", "Lei 14.912/2024", "Campanhas permanentes sobre riscos da automedicação"],
              ["28/04/2025", "Lei 15.126/2025", "Atenção humanizada como princípio do SUS"],
            ]}
          />

          <Callout kind="info" label="Nova frente: telessaúde">
            <p>
              A Lei 14.510/2022 abriu a possibilidade de prestação de serviços de saúde a
              distância dentro do SUS. Para uma OSC com infraestrutura tecnológica, é uma nova
              frente operacional — desde que respeitados os arts. 26-A a 26-H.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Lei 8.080/1990 cria o SUS e define seus princípios.",
        "Art. 4º admite participação de instituições privadas conveniadas.",
        "Arts. 24-26 são o fundamento legal da contratação de OSCs.",
        "Plano de Saúde do município (art. 36) é a base — contrato com OSC deve estar alinhado.",
        "Lei 14.510/2022 incluiu telessaúde; Lei 15.126/2025 incluiu atenção humanizada como princípio.",
      ],
      glossarioLicao: [
        ["SUS", "Sistema Único de Saúde — universal, integral e descentralizado."],
        ["Universalidade", "Direito de qualquer cidadão acessar o SUS, em todos os níveis."],
        ["Plano de Saúde", "Documento de planejamento do gestor municipal/estadual em saúde."],
        ["Telessaúde", "Prestação de serviços de saúde a distância, regulamentada nos arts. 26-A a 26-H."],
      ],
    },

    {
      id: "m04-l02",
      titulo: "Conselhos de Saúde — quem fiscaliza no município",
      umaLinha:
        "A Lei 8.142/1990 cria Conselhos (deliberativos, permanentes) e Conferências (consultivas, periódicas) com participação da comunidade — e condiciona repasses federais à existência dessas instâncias.",
      porque:
        "O Conselho de Saúde fiscaliza diretamente o município e suas parcerias com OSCs. Pode questionar contratos, condicionar pagamentos e bloquear renovações.",
      fonte: "01-legislacao/saude-publica/lei-8142-1990-conselhos-sus.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei nº 8.142/1990</strong> é uma lei concisa, com apenas 5 artigos, mas com
            efeito enorme: institui os mecanismos de <strong>controle social</strong> sobre o SUS
            e define regras para o repasse de recursos federais a estados e municípios.
          </p>

          <h2>Conferências e Conselhos — a diferença</h2>
          <Tbl
            head={["Instância", "Caráter", "Composição", "Periodicidade"]}
            rows={[
              ["Conferência de Saúde", "Consultivo", "Vários segmentos sociais (paritária)", "A cada 4 anos (regra)"],
              ["Conselho de Saúde", "Deliberativo, permanente", "Mesma composição paritária", "Reuniões periódicas"],
            ]}
          />
          <Callout kind="info" label="Composição paritária">
            <p>
              "Paritária" significa que <strong>50% são usuários</strong> e os outros 50% são
              prestadores, gestores e profissionais. Essa proporção é reforçada pela
              <strong> Resolução CNS 453/2012</strong>. O Conselho não é um órgão técnico
              dentro da Secretaria — é um arranjo que dá voz à sociedade.
            </p>
          </Callout>

          <h2>Habilitação para receber recursos (art. 4º)</h2>
          <p>
            Para receber repasses federais regulares e automáticos, municípios e estados
            precisam ter:
          </p>
          <ol>
            <li><strong>Fundo de Saúde</strong> — unidade orçamentária dedicada</li>
            <li><strong>Conselho de Saúde</strong> com composição paritária</li>
            <li><strong>Plano de Saúde</strong></li>
            <li><strong>Relatórios de Gestão</strong> que permitam controle</li>
            <li><strong>Contrapartida orçamentária</strong> em saúde</li>
            <li>Comissão de elaboração do <strong>Plano de Carreira, Cargos e Salários</strong> (PCCS)</li>
          </ol>

          <Callout kind="danger" label="Quando o município não cumpre">
            <p>
              Se faltar Conselho ativo, Fundo, Plano ou Relatórios, <strong>o repasse federal
              é bloqueado</strong>. O município sem dinheiro não consegue cumprir o cronograma
              de pagamento à OSC — e a operação trava em cadeia. <Sym kind="prazo" />
            </p>
          </Callout>

          <h2>O Conselho fiscalizando a parceria com a OSC</h2>
          <p>
            Três pontos onde o Conselho impacta diretamente a OSC:
          </p>
          <ol>
            <li>
              <strong>Acompanha e fiscaliza</strong> a execução das parcerias com OSCs — pode
              questionar contratos de gestão, termos de fomento e prestações de contas.
            </li>
            <li>
              <strong>Decisões deliberativas</strong> podem condicionar pagamentos e renovações
              — não é apenas opinativo.
            </li>
            <li>
              O <strong>contrato com a OSC deve estar alinhado ao Plano Municipal</strong> de
              Saúde, que passou pelo Conselho.
            </li>
          </ol>

          <Callout kind="warn" label="Pista operacional">
            <p>
              É boa prática a OSC apresentar prestação de contas ao Conselho de Saúde
              periodicamente (geralmente trimestral ou semestral, conforme contrato). A ausência
              de prestação ao Conselho gera ações civis públicas do Ministério Público.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Lei 8.142/1990: Conferências (consultivas, 4 em 4 anos) e Conselhos (deliberativos, permanentes).",
        "Composição paritária: 50% usuários + 50% prestadores/gestores/profissionais.",
        "Para receber repasses, o município precisa ter Fundo, Conselho, Plano, Relatórios, contrapartida e comissão de PCCS.",
        "Conselho de Saúde pode questionar e condicionar contratos com OSCs.",
        "Bloqueio de repasse federal por falha do município afeta diretamente a OSC.",
      ],
      glossarioLicao: [
        ["Conselho de Saúde", "Órgão deliberativo permanente de controle social sobre o SUS."],
        ["Conferência de Saúde", "Espaço de consulta pública periódica."],
        ["Paritária", "Composição com 50% usuários e 50% outros segmentos."],
        ["Fundo de Saúde", "Unidade orçamentária do ente público para os recursos da saúde."],
      ],
    },

    {
      id: "m04-l03",
      titulo: "Financiamento do SUS — quanto cada ente tem que aplicar",
      umaLinha:
        "A LC 141/2012 fixa percentuais mínimos: município aplica 15% e estado 12% das receitas em ações e serviços públicos de saúde (ASPS).",
      porque:
        "O dinheiro que sustenta o contrato com a OSC vem de um cofre regulado por essa LC. Se o município não cumpre o piso ou aplica em despesa estranha, repasses federais são bloqueados — e a OSC sente.",
      fonte: "01-legislacao/saude-publica/lc-141-2012-financiamento-sus.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei Complementar nº 141/2012</strong> regulamenta o <strong>art. 198, §3º
            da Constituição Federal</strong> (incluído pela Emenda Constitucional 29/2000) e
            define os percentuais mínimos que cada ente federativo deve aplicar em saúde.
          </p>

          <h2>Os percentuais mínimos</h2>
          <Tbl
            head={["Ente", "Percentual mínimo", "Base de cálculo"]}
            rows={[
              ["União", "Valor empenhado no exercício anterior + variação nominal do PIB", "(regra própria)"],
              ["Estados e DF", "12%", "Receitas de impostos e transferências estaduais (art. 6º)"],
              ["Municípios e DF", "15%", "Receitas de impostos e transferências municipais (art. 7º)"],
            ]}
          />
          <p>
            Estados ou municípios podem fixar percentuais maiores em sua Constituição Estadual
            ou Lei Orgânica.
          </p>

          <h2>O conceito de ASPS (art. 2º)</h2>
          <p>
            <strong>ASPS</strong> = <Term k="ASPS">Ações e Serviços Públicos de Saúde</Term>.
            São as despesas que <strong>contam</strong> para o cumprimento do percentual mínimo.
            Para uma despesa ser ASPS, precisa atender simultaneamente a <strong>três critérios</strong>:
          </p>
          <ol>
            <li>Destinada exclusivamente às ações e serviços de promoção, proteção e recuperação da saúde</li>
            <li>Estar em conformidade com o <strong>Plano de Saúde</strong></li>
            <li>Ser de responsabilidade específica do setor saúde — não financiar saneamento, assistência social, etc.</li>
          </ol>

          <Callout kind="info" label="Conexão direta com a OSC">
            <p>
              Gasto do município com a OSC <strong>conta como ASPS</strong> quando vinculado a
              ações de saúde previstas no Plano. Essa é a porta de entrada do recurso público
              para a operação da OSC.
            </p>
          </Callout>

          <h2>O que NÃO conta como ASPS (art. 4º)</h2>
          <ul>
            <li>Pagamento de aposentadorias e pensões</li>
            <li>Pessoal ativo da área de saúde quando em atividade alheia à área</li>
            <li>Assistência social sem ligação direta com saúde</li>
            <li>Saneamento básico</li>
            <li>Limpeza urbana e remoção de resíduos</li>
            <li>Ações que não atendam ao princípio da universalidade</li>
          </ul>

          <h2>Como o dinheiro circula</h2>
          <Tbl
            head={["Mecanismo", "Conteúdo"]}
            rows={[
              ["Fundo de Saúde", "Cada ente mantém Fundo dedicado como unidade orçamentária"],
              ["Transferências federais", "Regulares e automáticas, do Fundo Nacional para fundos estaduais e municipais"],
              ["Bloco de financiamento", "Recursos federais organizados em blocos: atenção básica, especializada, vigilância, gestão, investimentos, assistência farmacêutica"],
              ["Conta bancária específica", "Movimentação dos recursos em conta dedicada"],
            ]}
          />

          <h2>O risco em cadeia</h2>
          <Callout kind="danger" label="Cadeia de bloqueio">
            <p>
              <strong>Município descumpre percentual</strong> ou aplica em despesa estranha
              <strong> → bloqueio de transferência federal</strong> ao município
              <strong> → atraso de repasse à OSC</strong>
              <strong> → folha em risco</strong>. <Sym kind="risco" />
            </p>
          </Callout>

          <p>
            Por isso, mesmo que a OSC faça tudo certo, ela depende da saúde fiscal e organizacional
            do município. Acompanhar o <Term k="SIOPS">SIOPS</Term> (Sistema de Informações
            sobre Orçamentos Públicos em Saúde) ajuda a antecipar problemas.
          </p>
        </>
      ),
      recap: [
        "LC 141/2012 regula o piso de gasto em saúde (CF art. 198, §3º).",
        "Município = 15%; Estados/DF = 12% das receitas de impostos e transferências.",
        "Despesa só conta como ASPS se atender três critérios (saúde exclusiva, no Plano, responsabilidade do setor).",
        "Recursos federais vão a Blocos de Financiamento: atenção básica, especializada, vigilância, gestão, investimentos, assist. farmacêutica.",
        "Descumprimento → bloqueio federal → atraso à OSC → folha em risco.",
      ],
      glossarioLicao: [
        ["LC 141/2012", "Lei Complementar que regulamenta o financiamento mínimo do SUS."],
        ["ASPS", "Ações e Serviços Públicos de Saúde — gastos elegíveis para o percentual mínimo."],
        ["Bloco de financiamento", "Agrupamento das transferências federais por linha de serviço."],
        ["SIOPS", "Sistema onde os entes reportam gastos em saúde — base de fiscalização."],
      ],
    },
  ],
};
