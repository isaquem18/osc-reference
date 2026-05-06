/* MÓDULO 17 — Visão de negócio (opcional/complementar)
   Fontes:
   - 06-negocio/proposta-valor.md
   - 06-negocio/publico-alvo.md
   - 06-negocio/servicos.md
   - 06-negocio/precificacao.md
   - 06-negocio/concorrencia.md */

const MODULO_17 = {
  id: "m17",
  numero: 17,
  icone: "💼",
  titulo: "Visão de negócio (opcional)",
  licoes: [
    {
      id: "m17-l01",
      titulo: "A proposta de valor da consultoria",
      umaLinha:
        "Operação especializada de gestão de folha + compliance contábil-fiscal para OSCs gestoras de saúde municipal — combina BPO, plataforma proprietária e responsabilidade técnica contábil única.",
      porque:
        "Entender o negócio ajuda a posicionar o trabalho — quem contrata, por que contrata, o que está em jogo do ponto de vista financeiro do cliente.",
      fonte: "06-negocio/proposta-valor.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A oferta é uma <strong>operação especializada</strong> de gestão de folha de pagamento
            e compliance contábil-fiscal para OSCs gestoras de saúde municipal. Combina:
          </p>
          <ul>
            <li><strong>Operação BPO mensal</strong> (folha do início ao pagamento)</li>
            <li><strong>Plataforma tecnológica proprietária</strong></li>
            <li><strong>Responsabilidade técnica contábil registrada no CFC</strong></li>
          </ul>

          <h2>O contexto de mercado</h2>
          <Tbl
            head={["Dado", "Valor"]}
            rows={[
              ["% do contrato OSC↔município que é folha", "60% a 70%"],
              ["Colaboradores ativos típicos por OSC", "200 a 2.000"],
              ["Ticket médio anual de contratos", "R$ 5 milhões a R$ 200 milhões"],
              ["Faturamento anual da OSC ICP", "R$ 5 milhões a R$ 80 milhões"],
              ["BPO mensal como % do contrato OSC↔município", "Tende a ser MENOS de 0,5%"],
            ]}
          />

          <h2>As dores que a oferta resolve</h2>
          <Tbl
            head={["#", "Dor", "Frequência", "Custo se mal resolvida"]}
            rows={[
              ["1", "Folha mensal complexa, com múltiplas categorias profissionais (RPA médica, CLT, PJ) e múltiplas unidades", "Mensal", "Glosa, atraso, retrabalho"],
              ["2", "Rateio proporcional de salário e encargos por contrato/programa", "Mensal", "Reprovação na prestação de contas"],
              ["3", "Demonstrativos exigidos por cada órgão fiscalizador, em formatos diferentes", "Mensal/trimestral", "Diligências e ressalvas"],
              ["4", "Operação em ambiente de risco trabalhista (pejotização médica)", "Contínua", "Exposição em ações"],
              ["5", "Obrigações acessórias (eSocial, EFD-Reinf, DCTFWeb, FGTS Digital)", "Mensal", "Multas e bloqueio de certidões"],
              ["6", "Validação de regularidade de profissionais (CRM, COREN)", "Mensal", "Pagamento irregular"],
              ["7", "Ausência de plataforma especializada", "Contínua", "Lentidão, erro humano, baixa rastreabilidade"],
              ["8", "Resposta a fiscalizações de TCE e MP", "Pontual e urgente", "Ressalvas, glosa, exposição"],
            ]}
          />

          <h2>Diferenciais defensáveis</h2>
          <Callout kind="success" label="Cinco eixos de diferenciação">
            <ol>
              <li><strong>Plataforma proprietária especializada</strong> — sistema web com módulos de folha de prestadores autônomos e CLT, autorização de pagamento por unidade/programa, exportação FENABRAN, RPA em lote, integração com eSocial</li>
              <li><strong>Camada de IA / RAG sobre domínio especializado</strong> — copilotos com RAG sobre legislação curada (MROSC, LC 187/2021, ITG 2002, NBC TG 07, Decreto 11.948/2024)</li>
              <li><strong>Observabilidade automática como produto</strong> — pipeline detecta padrões de risco (voluntário sem termo, médico PJ recorrente, divergência escala/folha) e emite alertas auditáveis</li>
              <li><strong>Pipeline de dados unificado, da escala ao pagamento</strong> — fluxo único, com rastreabilidade granular de cada decisão</li>
              <li><strong>Responsabilidade técnica contábil única</strong> — toda a operação sob assinatura de contador habilitado no CRC</li>
            </ol>
          </Callout>

          <h2>Camada de proteção (não comercializada)</h2>
          <Tbl
            head={["Mecanismo", "Função"]}
            rows={[
              ["Política interna de 'vermelhos'", "Lista de padrões em que a operação não executa a folha sem documento ou parecer do cliente (ex.: RPA recorrente para mesma pessoa por período além do limite, sem parecer trabalhista arquivado)"],
              ["Alerta de observabilidade", "Quando o sistema detecta padrão de risco, notifica o cliente formalmente"],
              ["Rede de parceiros jurídicos", "Indicação de escritórios especializados para casos que demandam decisão jurídica"],
              ["Cláusula contratual de não-decisão jurídica", "Contrato deixa explícito que a definição de regime de contratação e o assessoramento jurídico permanecem do cliente"],
            ]}
          />

          <h2>Frase-síntese</h2>
          <Callout kind="info" label="Posicionamento em uma linha">
            <p>
              "Operação especializada que entrega à OSC gestora de saúde uma folha de pagamento
              <strong> mensalmente correta, defensável diante de TCE e MP, e tecnologicamente
              assistida</strong> — sob responsabilidade técnica contábil única — para que a
              diretoria possa concentrar atenção em entrega assistencial e renovação de contratos."
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Oferta = BPO + plataforma proprietária + responsabilidade técnica contábil.",
        "Folha = 60-70% do contrato; BPO mensal < 0,5% do contrato OSC↔município.",
        "Diferenciais defensáveis: plataforma + IA/RAG + observabilidade + pipeline unificado + RT contábil.",
        "Camada de proteção: vermelhos, observabilidade, parceiros jurídicos, cláusula de não-decisão.",
        "BPO opera, não decide — escolha de regime é do cliente.",
      ],
      glossarioLicao: [
        ["BPO", "Business Process Outsourcing — terceirização de processo de negócio."],
        ["RAG", "Retrieval-Augmented Generation — IA que consulta base de conhecimento curada para responder."],
        ["Vermelho (interno)", "Padrão operacional em que a operação se recusa a executar sem documento adicional do cliente."],
        ["Rede de parceiros jurídicos", "Conjunto de escritórios especializados para encaminhamento de questões jurídicas."],
      ],
    },

    {
      id: "m17-l02",
      titulo: "Quem é o cliente — ICP e personas",
      umaLinha:
        "ICP: OSC com 200-2.000 colaboradores, 1-5 contratos públicos, faturamento R$ 5M-R$ 80M, gestora de unidades/programas do SUS. Decisor é a diretoria; influenciadores: contador externo, conselho fiscal.",
      porque:
        "Saber quem é o cliente ajuda a entender por que certas peças (rateio, prestação de contas, defensibilidade) têm peso tão grande. E ajuda a evitar prospectar fora do encaixe econômico.",
      fonte: "06-negocio/publico-alvo.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            O universo são <strong>~800 mil OSCs ativas</strong> no Brasil (Mapa das OSCs/IPEA).
            A oferta foca um corte específico: <strong>OSCs que administram serviços de saúde
            do SUS para municípios brasileiros</strong>.
          </p>

          <h2>Por que esse recorte</h2>
          <ul>
            <li>A folha representa a maior parcela do contrato (60% a 70%)</li>
            <li>A operação combina regimes RPA, CLT e PJ com volume significativo</li>
            <li>A fiscalização contínua exige rastreabilidade e demonstrativos consistentes</li>
            <li>A intersecção contábil + trabalhista + regulatório é a mais densa do 3º setor</li>
            <li>O ticket dos contratos justifica economicamente a operação especializada</li>
          </ul>

          <h2>Perfil ideal de cliente (ICP)</h2>
          <Tbl
            head={["Dimensão", "Faixa"]}
            rows={[
              ["Forma jurídica", "Associação, Fundação, OS ou OSCIP"],
              ["Atuação principal", "Gestão de unidades ou programas do SUS por contrato com município"],
              ["Modalidades", "Contrato de gestão, termo de fomento/colaboração, termo de parceria"],
              ["Porte de operação", "200 a 2.000 colaboradores ativos"],
              ["Carteira de contratos", "1 a 5 contratos públicos simultâneos"],
              ["Faturamento anual", "R$ 5 milhões a R$ 80 milhões"],
              ["Estrutura de DP/RH", "1 a 4 pessoas, sem capacidade de absorver picos"],
              ["Maturidade tecnológica", "Baixa a média (ERP genérico + planilhas + manual)"],
              ["CEBAS", "Indiferente — é insumo de cálculo, não filtro"],
            ]}
          />

          <h2>Quem está fora do ICP</h2>
          <Tbl
            head={["Quem", "Por quê"]}
            rows={[
              ["OSCs grandes com DP/RH consolidado", "Têm time próprio e ferramental dedicado"],
              ["OSCs de assistência social/educação/cultura sem operação de saúde", "Modelo de folha distinto"],
              ["Microassociações (até 50 colaboradores)", "Ticket inviável"],
            ]}
          />

          <h2>As três personas</h2>

          <h3>1. Decisor primário — Diretoria executiva</h3>
          <Tbl
            head={["Aspecto", "Descrição"]}
            rows={[
              ["Cargos", "Presidência, diretor administrativo-financeiro, superintendente"],
              ["Preocupações", "Solidez do fechamento mensal, defesa em fiscalizações, renovação de contratos"],
              ["Critérios de decisão", "Confiança técnica, redução de risco, custo proporcional, transparência"],
              ["Canais de chegada", "Indicação por contadores e auditores, eventos do setor, redes profissionais"],
            ]}
          />

          <h3>2. Influenciadores — contador externo, conselho fiscal, gerência de contratos</h3>
          <Callout kind="warn" label="Resistência política potencial">
            <p>
              Validam ou bloqueiam a proposta antes da diretoria. Posicionamento adequado:
              <strong> reforço operacional especializado</strong>, não substituição do contador
              externo. A oferta amplia capacidade do ecossistema atual da OSC sem deslocar
              relações existentes.
            </p>
          </Callout>

          <h3>3. Beneficiário operacional — equipe interna de DP/RH</h3>
          <Callout kind="info" label="Cuidado de posicionamento">
            <p>
              Risco: percepção de ameaça ao próprio cargo se a oferta for posicionada como
              "substituição da equipe interna". Posicionamento adequado: <strong>ampliação
              de capacidade da equipe interna</strong>.
            </p>
          </Callout>

          <h2>Fontes de prospecção</h2>
          <Tbl
            head={["Fonte", "Tipo", "Uso"]}
            rows={[
              ["Mapa das OSCs (IPEA)", "Base pública", "Filtragem por área, porte, modalidade"],
              ["Portais de transparência municipais", "Pública", "Identificação de contratos vigentes"],
              ["Diários Oficiais municipais e estaduais", "Pública", "Publicações de extratos de parcerias"],
              ["Conselhos profissionais (CRC, OAB)", "Rede", "Indicação por contadores e advogados"],
              ["Eventos e redes do setor", "Rede", "GIFE, ABONG, congressos de gestão hospitalar pública"],
              ["Indicação direta de clientes ativos", "Rede", "Após primeiros contratos consolidados"],
            ]}
          />
        </>
      ),
      recap: [
        "Universo: ~800 mil OSCs ativas (Mapa das OSCs/IPEA).",
        "ICP: OSC saúde-municipal, 200-2.000 colaboradores, 1-5 contratos, faturamento R$ 5M-R$ 80M.",
        "Decisor: diretoria executiva. Influenciadores: contador, conselho fiscal. Operacional: DP/RH.",
        "Posicionamento: REFORÇO operacional, não substituição do contador externo.",
        "Fora do ICP: grandes OSCs com tech própria; outras áreas; microassociações.",
        "Prospecção: Mapa OSCs, portais de transparência, diários oficiais, redes profissionais.",
      ],
      glossarioLicao: [
        ["ICP", "Ideal Customer Profile — perfil do cliente que a oferta atende melhor."],
        ["Persona", "Arquétipo de pessoa envolvida na decisão de compra."],
        ["Mapa das OSCs", "Base oficial do IPEA com OSCs ativas no Brasil."],
      ],
    },

    {
      id: "m17-l03",
      titulo: "As duas linhas de serviço — BPO e Implementação",
      umaLinha:
        "L1 = BPO Folha & Compliance recorrente mensal (mensalidade base + por colaborador + por contrato). L2 = Implementação one-shot (60-120 dias, valor fixo por gateways de aceite).",
      porque:
        "Saber o que está e o que NÃO está no escopo evita expectativas erradas. A clareza sobre o que se entrega protege margem e protege o cliente.",
      fonte: "06-negocio/servicos.md · 06-negocio/precificacao.md",
      ultimaRevisao: "2026-05-01",
      status: "vigente",
      render: () => (
        <>
          <h2>As duas linhas, em uma linha</h2>
          <Tbl
            head={["Linha", "Recorrência", "Modelo", "Status"]}
            rows={[
              ["L1 — BPO Folha & Compliance Contábil-Fiscal", "Mensal", "Contrato anual com renovação tácita", "Núcleo da operação"],
              ["L2 — Implementação / Onboarding", "One-shot", "Valor fixo, no início do ciclo", "Pré-requisito da L1"],
            ]}
          />

          <h2>L1 — Escopo (operação BPO mensal)</h2>
          <ul>
            <li>Cadastros e gestão de profissionais (RPA, CLT, PJ)</li>
            <li>Validação periódica de regularidade junto a conselhos profissionais</li>
            <li>Folha mensal: importação de variáveis, cálculo, rateio por contrato/programa/unidade</li>
            <li>Geração de holerite (CLT) e RPA (autônomos) em lote</li>
            <li>Pagamento via remessa FENABRAN multi-banco e conciliação do retorno</li>
            <li>Obrigações acessórias mensais: eSocial, EFD-Reinf, DCTFWeb, FGTS Digital</li>
            <li>Demonstrativo mensal por contrato/parceria</li>
            <li>Suporte com SLA contratualizado</li>
            <li>Apoio em fiscalizações contábil-fiscais (TCE, MP, controle interno)</li>
          </ul>

          <h2>L1 — O que NÃO está incluso</h2>
          <Callout kind="warn" label="Escopo claro evita conflito">
            <ul>
              <li>Decisão sobre regime de contratação — atribuição do cliente</li>
              <li>Pareceres jurídicos de qualquer natureza</li>
              <li>Defesa em ações trabalhistas</li>
              <li>Defesa em fiscalizações estritamente trabalhistas (MPT)</li>
              <li>Negociação coletiva (ACT, CCT)</li>
              <li>Auditoria contábil independente</li>
              <li>Captação de recursos</li>
              <li>Contabilidade geral além da folha (balanço, DRE completas)</li>
            </ul>
            <p>
              Itens fora do escopo são endereçados via <strong>rede de parceiros jurídicos
              e auditores</strong>, com encaminhamento e acompanhamento — sem que a operação
              assuma a responsabilidade técnica.
            </p>
          </Callout>

          <h2>L1 — SLAs indicativos</h2>
          <Tbl
            head={["Indicador", "Faixa indicativa"]}
            rows={[
              ["Prazo de fechamento da folha", "Até o dia útil acordado, dentro da janela legal"],
              ["Resposta a dúvida operacional padrão", "1 dia útil"],
              ["Resposta a dúvida urgente", "4 horas em horário comercial"],
              ["Resposta a fiscalização (escopo coberto)", "1 dia útil para acusar recebimento"],
              ["Disponibilidade da plataforma", "Objetivo de 99,5% mensal"],
              ["Cadência de reuniões de revisão", "Mensal padrão; ad-hoc por demanda"],
            ]}
          />

          <h2>L1 — Modelo de preço</h2>
          <Tbl
            head={["Componente", "Lógica", "Faixa indicativa"]}
            rows={[
              ["Mensalidade base", "Custo fixo de manter o cliente ativo", "R$ 4.000 a R$ 8.000 / mês"],
              ["Por colaborador ativo", "Volume real de processamento", "R$ 25 a R$ 60 / colaborador / mês"],
              ["Por contrato gerido", "Complexidade adicional de rateio e prestação", "R$ 800 a R$ 2.500 / contrato / mês"],
              ["Reajuste anual", "Anual, no aniversário do contrato", "IPCA acumulado 12 meses"],
            ]}
          />
          <Callout kind="info" label="Teto de proporção do contrato">
            <p>
              Ordem de grandeza: o BPO mensal <strong>tende a representar menos de 0,5% do
              valor do contrato OSC↔município</strong>. Toda proposta deve ser conferida contra
              esse limite.
            </p>
          </Callout>

          <h2>L2 — Implementação / Onboarding</h2>
          <p>
            Migração estruturada da OSC para a operação BPO. <strong>Pré-requisito</strong>
            para entrada na L1. Duração típica: <strong>60 a 120 dias</strong>.
          </p>
          <Tbl
            head={["Etapa", "Conteúdo"]}
            rows={[
              ["Diagnóstico inicial", "Levantamento de dados, contratos, regimes, gaps"],
              ["Configuração da plataforma", "Parametrização, carga inicial, plano de contas, rateio, fluxo de autorização"],
              ["Operação em paralelo", "1 a 2 ciclos completos reconciliados com a operação anterior"],
              ["Treinamento", "DP/RH, financeiro/contábil, diretoria"],
              ["Documentação", "Manual operacional, calendário, mapa de responsabilidades"],
            ]}
          />

          <h2>L2 — Preço por porte</h2>
          <Tbl
            head={["Porte do cliente", "Faixa indicativa", "Duração"]}
            rows={[
              ["Pequeno: 200-500 colaboradores, 1-2 contratos", "R$ 25.000 a R$ 50.000", "60 a 90 dias"],
              ["Médio: 500-1.000, 2-3 contratos", "R$ 45.000 a R$ 90.000", "90 a 120 dias"],
              ["Médio-grande: 1.000-2.000, 3-5 contratos", "R$ 80.000 a R$ 160.000", "120 dias"],
            ]}
          />

          <h2>L2 — Pagamento por gateways de aceite</h2>
          <Tbl
            head={["Gateway", "% do valor", "Critério"]}
            rows={[
              ["Diagnóstico concluído", "20%", "Relatório de diagnóstico aceito formalmente"],
              ["Plataforma configurada", "30%", "Configuração validada e cadastros migrados"],
              ["Operação em paralelo concluída", "30%", "1 a 2 ciclos completos reconciliados"],
              ["Entrega final", "20%", "Termo de aceite assinado, documentação entregue"],
            ]}
          />

          <h2>Filosofia de preço</h2>
          <Callout kind="info" label="Por que essa lógica">
            <ul>
              <li><strong>Ancoragem em valor</strong>: orientado pela ordem de grandeza do contrato OSC↔município</li>
              <li><strong>Componentes que escalam com a entrega</strong>: base + colaborador + contrato</li>
              <li><strong>Previsibilidade para o cliente</strong>: sem variável escondida; reajuste anual indexado</li>
              <li><strong>Margem para sustentar a camada tecnológica</strong>: diferencial defensável depende de margem para reinvestir</li>
              <li><strong>Calibração com pilotos antes de tabela final</strong>: faixas indicativas se confirmam com 3 ciclos reais</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "L1 (BPO mensal) + L2 (Implementação one-shot, pré-requisito da L1).",
        "L1 NÃO inclui: pareceres jurídicos, defesa trabalhista, auditoria, captação, contabilidade geral.",
        "Preço L1 = base + colaborador + contrato. Teto: ~0,5% do valor do contrato OSC↔município.",
        "Reajuste anual: IPCA acumulado 12 meses, no aniversário do contrato.",
        "L2 paga por gateways: 20% diagnóstico, 30% configuração, 30% paralelo, 20% entrega final.",
        "Vigência mínima L1: 12 meses; aviso prévio rescisão: 90 dias.",
      ],
      glossarioLicao: [
        ["SLA", "Service Level Agreement — acordo formal de nível de serviço."],
        ["Gateway de aceite", "Marco contratual com aceite formal e pagamento parcial vinculado."],
        ["Aditivo de escopo", "Acordo formal que altera o escopo ou valor do contrato original."],
      ],
    },

    {
      id: "m17-l04",
      titulo: "Concorrência e posicionamento",
      umaLinha:
        "Quadrante 'alta especialização + alta tecnologia' está vazio no mercado. Concorrentes diretos: BPO genérico, contador local, consultoria sem operação, SaaS vertical. Substituto principal: operação interna + ERP genérico + planilha (80% dos casos do ICP).",
      porque:
        "Conhecer a paisagem competitiva é parte do trabalho — explica por que algumas OSCs nem se dão conta de que existe alternativa, e por que outras pagam mais por uma operação especializada.",
      fonte: "06-negocio/concorrencia.md",
      ultimaRevisao: "2026-05-01",
      status: "vigente",
      render: () => (
        <>
          <p>
            O mercado em que a oferta atua <strong>não tem incumbente especializado consolidado</strong>.
            O cliente típico hoje resolve a dor combinando <strong>três a quatro fornecedores
            genéricos</strong> com operação interna parcial.
          </p>

          <h2>Mapa competitivo — quadrantes</h2>
          <Callout kind="info" label="O quadrante vazio">
            <p>
              Eixo X: Generalismo ↔ Tecnologia. Eixo Y: Consultoria sem operação ↔ Operação especializada.
            </p>
            <ul>
              <li><strong>Quadrante superior-esquerdo</strong>: Consultoria contábil/jurídica de 3º setor (sem operação tech)</li>
              <li><strong>Quadrante superior-direito</strong>: <strong>VAZIO</strong> — onde a oferta atua: operação BPO + tech + IA especializada em OSC-saúde</li>
              <li><strong>Quadrante inferior-esquerdo</strong>: Contador local tradicional (planilha + ERP)</li>
              <li><strong>Quadrante inferior-direito</strong>: BPO de folha genérico (sem foco em OSC/saúde)</li>
            </ul>
          </Callout>

          <h2>Concorrentes diretos — categorias</h2>
          <Tbl
            head={["Categoria", "Onde chegam", "Onde NÃO chegam"]}
            rows={[
              ["BPO de folha generalista", "Folha mensal e obrigações acessórias", "Rateio por parceria MROSC; demonstrativo TCE; RPA recorrente médica; CEBAS como variável; observabilidade do SUS"],
              ["Contador local com OSC na carteira", "Responsabilidade técnica contábil", "Plataforma própria; escala 200+; eSocial/EFD/DCTF reativo; demonstrativo formatado; sem IA"],
              ["Consultoria 3º setor sem operação", "Conhecimento de marcos regulatórios", "Operação mensal recorrente; plataforma; absorver trabalho operacional do DP/RH"],
              ["SaaS de folha vertical para 3º setor (raro)", "Camada tecnológica", "Vendem software, não operação; sem RT contábil acoplada; sem IA; sem rede jurídica"],
            ]}
          />

          <h2>Substitutos — como o cliente "resolve sozinho"</h2>
          <Tbl
            head={["Substituto", "Custo aparente", "Custo real escondido"]}
            rows={[
              ["DP/RH 100% interno + ERP genérico + planilha", "Salários + ERP", "Glosa, retrabalho, fragilidade na saída de pessoa-chave, exposição em fiscalização"],
              ["Contador local + planilha", "Honorário + horas internas", "Sem plataforma, sem demonstrativo, sem observabilidade"],
              ["SaaS de folha + operação interna", "Mensalidade SaaS + equipe", "Implementação não trivial, treinamento contínuo, sem RT contábil"],
              ["Freelancer / contador autônomo", "Hora/mensalidade", "Sem garantia de continuidade, sem plataforma, sem rede"],
              ["'Vamos resolver depois'", "Zero", "Custo só aparece em glosa, ressalva ou ação — quando já é tarde"],
            ]}
          />
          <Callout kind="warn" label="O adversário real">
            <p>
              A oferta compete diretamente com a primeira e a segunda linha em <strong>mais de
              80% dos casos do ICP</strong>. O cliente típico tem DP/RH interno enxuto operando
              com ERP genérico + planilha + contador local — combinação que cobre o suficiente
              para passar o mês, mas insuficiente para sustentar fiscalização rigorosa.
            </p>
          </Callout>

          <h2>Quando ganhamos × quando perdemos</h2>
          <Tbl
            head={["Sinal no cliente", "Tendência"]}
            rows={[
              ["Já sofreu glosa, ressalva de TCE ou ação do MP", "Ganhamos — internalizou que a folha não é commodity"],
              ["Está renovando contrato e o município pede demonstrativo mais granular", "Ganhamos — a camada de demonstrativo já existe na oferta"],
              ["Tem mais de 1 contrato e sente dor no rateio", "Ganhamos — diferencial central"],
              ["Diretoria mudou recentemente", "Ganhamos — menos resistência política"],
              ["Está em adequação ao CEBAS", "Ganhamos — janela de regularização"],
              ["Equipe interna pediu ajuda formalmente", "Ganhamos — influenciador favorável"],
              ["Contador atual é vínculo pessoal antigo da diretoria", "Perdemos — resistência política sobrepõe ao argumento técnico"],
              ["Diretoria nunca passou por fiscalização rigorosa", "Perdemos — não interiorizou o risco"],
              ["OSC grande com DP/RH consolidado e tech própria", "Fora do ICP — não persistir"],
              ["Cliente em crise financeira aguda", "Perdemos — decisão é desligar fornecedores, não trocar"],
            ]}
          />

          <h2>Posicionamento — mensagem por categoria de comparação</h2>
          <Tbl
            head={["Quando o cliente compara com...", "Mensagem"]}
            rows={[
              ["BPO genérico", "Folha de OSC-saúde não é igual a folha de comércio. Rateio por parceria, RPA médica, CEBAS e demonstrativo de TCE são variáveis que BPO genérico não modela — e cada uma é fonte de glosa."],
              ["Contador local", "Não substituímos o contador da OSC. Operamos a folha e o compliance da operação de saúde sob RT contábil registrada no CFC, em paralelo à contabilidade geral existente."],
              ["Consultoria sem operação", "Parecer não opera folha. Entregamos execução mensal — fechamento, eSocial, DCTFWeb, FGTS Digital, demonstrativo — não recomendação."],
              ["Software-only", "Software não responde diligência de TCE. A operação combina plataforma + contador responsável + camada de inteligência sobre legislação curada."],
              ["'Fazemos tudo internamente'", "A operação interna tem custo escondido em risco. Geramos rastreabilidade granular auditável e absorvemos os picos do calendário acessório, sem deslocar o time atual."],
            ]}
          />
        </>
      ),
      recap: [
        "Quadrante 'alta especialização + alta tecnologia' está vazio no Brasil — onde a oferta atua.",
        "Concorrentes diretos: BPO genérico, contador local, consultoria sem operação, SaaS vertical.",
        "Substituto principal (80% do ICP): operação interna + ERP genérico + planilha.",
        "Posicionamento contra contador local: REFORÇO, não substituição.",
        "Ganhamos com clientes que JÁ passaram por glosa, ressalva ou ação.",
        "Perdemos por relacionamento pessoal antigo entre diretoria e contador.",
      ],
      glossarioLicao: [
        ["Quadrante competitivo", "Mapa em duas dimensões para visualizar onde concorrentes se posicionam."],
        ["Substituto", "Forma alternativa pela qual o cliente resolve a dor (sem ser concorrente direto)."],
        ["Concorrente indireto", "Fornecedor que disputa orçamento ou atenção sem disputar o mesmo escopo."],
      ],
    },
  ],
};
