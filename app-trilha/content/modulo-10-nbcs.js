/* MÓDULO 10 — Normas técnicas aplicáveis (NBC TGs)
   Fontes:
   - 02-contabilidade/normas-cfc/nbc-tg-26-apresentacao-demonstracoes.md
   - 02-contabilidade/normas-cfc/nbc-tg-1000-pmes.md
   - 02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md
   - 02-contabilidade/normas-cfc/nbc-tg-27-imobilizado.md
   - 02-contabilidade/normas-cfc/nbc-tg-04-intangivel.md
   - 02-contabilidade/normas-cfc/nbc-tg-16-estoques.md */

const MODULO_10 = {
  id: "m10",
  numero: 10,
  icone: "📐",
  titulo: "NBCs aplicáveis a OSC-saúde",
  licoes: [
    {
      id: "m10-l01",
      titulo: "NBC TG 26 — como apresentar as demonstrações contábeis",
      umaLinha:
        "A NBC TG 26 é a norma transversal sobre apresentação de demonstrações — define estrutura, princípios, conteúdo mínimo. Para OSC, é aplicada subsidiariamente à ITG 2002.",
      porque:
        "É o arcabouço sobre o qual a ITG 2002 constrói as adaptações. Saber o que é geral e o que é específico ajuda a montar demonstrações fiéis e auditáveis.",
      fonte: "02-contabilidade/normas-cfc/nbc-tg-26-apresentacao-demonstracoes.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>NBC TG 26</strong> — equivalente ao <strong>CPC 26 (R1)</strong> e ao
            <strong> IAS 1</strong> internacional — é a norma sobre <strong>apresentação das
            demonstrações contábeis</strong>. Estabelece base, estrutura mínima e conteúdo do
            relatório financeiro de qualquer entidade.
          </p>

          <h2>Conjunto completo de demonstrações</h2>
          <Tbl
            head={["Demonstração", "Finalidade"]}
            rows={[
              ["Balanço Patrimonial (BP)", "Posição patrimonial e financeira em data específica"],
              ["Demonstração do Resultado (DRE)", "Receitas, despesas e resultado do exercício"],
              ["Demonstração do Resultado Abrangente (DRA)", "Resultado + outros resultados abrangentes"],
              ["Demonstração das Mutações do Patrimônio Líquido (DMPL)", "Movimentações no PL durante o exercício"],
              ["Demonstração dos Fluxos de Caixa (DFC)", "Entradas e saídas por atividade (operacional, investimento, financiamento)"],
              ["Notas Explicativas", "Políticas contábeis, detalhamentos e divulgações"],
            ]}
          />
          <Callout kind="info" label="O que muda em OSC">
            <p>
              Para entidades sem finalidade de lucros, a <strong>ITG 2002 dispensa a DRA</strong>
              quando não há outros resultados abrangentes — caso comum em OSCs. As demais
              demonstrações são obrigatórias.
            </p>
          </Callout>

          <h2>Princípios gerais (considerações gerais)</h2>
          <Tbl
            head={["Princípio", "Conteúdo"]}
            rows={[
              ["Apresentação justa e conformidade", "Demonstrações devem refletir adequadamente posição financeira, desempenho e fluxos de caixa"],
              ["Continuidade", "Premissa de que a entidade prosseguirá com suas atividades em futuro previsível"],
              ["Regime de competência", "Reconhecimento de receitas e despesas conforme o fato gerador, independentemente do recebimento/pagamento"],
              ["Materialidade e agregação", "Itens relevantes apresentados separadamente; itens não relevantes podem ser agregados"],
              ["Compensação", "Regra geral: ativos e passivos, receitas e despesas NÃO devem ser compensados, salvo quando a norma exigir/permitir"],
              ["Frequência", "No mínimo, anual"],
              ["Informação comparativa", "Demonstrações apresentadas com período comparativo do exercício anterior"],
              ["Consistência", "Apresentação e classificação dos itens mantidas de um período para outro"],
            ]}
          />

          <h2>Estrutura mínima do Balanço Patrimonial</h2>
          <Tbl
            head={["Bloco", "Itens típicos"]}
            rows={[
              ["Ativo", "Caixa, contas a receber, estoques, imobilizado, intangível, ativo tributário"],
              ["Passivo", "Fornecedores, obrigações fiscais, trabalhistas e sociais, provisões, empréstimos"],
              ["Patrimônio Líquido (Patrimônio Social, em OSC)", "Patrimônio Social, reservas, superávits/déficits acumulados, recursos com restrição"],
            ]}
          />

          <Callout kind="info" label="Apresentação circulante × não-circulante">
            <p>
              A regra geral é apresentar com base no <strong>prazo de 12 meses</strong>:
              circulante (até 12 meses) e não circulante (após 12 meses). Apresentação
              por liquidez é alternativa pouco usada em OSC.
            </p>
          </Callout>

          <h2>O que muda na adaptação para OSC</h2>
          <Tbl
            head={["Tema", "Tratamento na ITG 2002 + NBC TG 26"]}
            rows={[
              ["Nomenclatura", "Lucro/prejuízo → superávit/déficit (ITG 2002 item 9)"],
              ["Patrimônio Líquido", "Renomeado Patrimônio Social com segregação de fundos com restrição"],
              ["DRE", "Pode trazer linha de 'custo dos serviços beneficentes' (saúde, educação, assistência social)"],
              ["DRA", "Dispensada quando não há outros resultados abrangentes (caso comum)"],
              ["DMPL", "Mostra mutação por tipo de fundo (sem restrição, com restrição temporária, com restrição permanente)"],
              ["DFC", "Apresentação por atividade — recursos de parcerias geralmente são operacionais"],
              ["Notas", "Adicionais conforme ITG 2002 itens 20-27 (origem dos recursos, gratuidade, imunidades)"],
            ]}
          />
        </>
      ),
      recap: [
        "NBC TG 26 = norma transversal de apresentação de demonstrações (equivalente IAS 1).",
        "Conjunto completo: BP + DRE + DRA + DMPL + DFC + Notas.",
        "OSC dispensa DRA quando não há outros resultados abrangentes (ITG 2002).",
        "Princípios: competência, continuidade, materialidade, não compensação, comparabilidade, consistência.",
        "Apresentação padrão: circulante × não-circulante (12 meses).",
      ],
      glossarioLicao: [
        ["NBC TG 26", "Norma técnica geral sobre apresentação das demonstrações contábeis."],
        ["Regime de competência", "Reconhecer no período do fato gerador, não quando o dinheiro entra/sai."],
        ["DRA", "Demonstração do Resultado Abrangente — dispensada em OSC sem outros resultados abrangentes."],
        ["Compensação contábil", "Cancelar saldos opostos — em regra, vedada."],
      ],
    },

    {
      id: "m10-l02",
      titulo: "NBC TG 1000 — contabilidade simplificada para PMEs",
      umaLinha:
        "Para entidades de pequeno e médio porte, a NBC TG 1000 reúne em um só documento o tratamento de quase todos os temas contábeis em versão simplificada — boa parte das OSCs-saúde se enquadra.",
      porque:
        "Entender se a OSC é PME (no sentido contábil) define o conjunto de normas que ela aplica. Aplicar a norma errada gera retrabalho e críticas em auditoria.",
      fonte: "02-contabilidade/normas-cfc/nbc-tg-1000-pmes.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>NBC TG 1000</strong> — equivalente ao <strong>IFRS for SMEs</strong> — é
            o conjunto consolidado e simplificado de normas contábeis aplicável às
            <strong> pequenas e médias empresas</strong> brasileiras. Em vez de aplicar dezenas
            de NBC TGs específicas, a entidade aplica um documento único com versões
            simplificadas de quase todos os temas.
          </p>

          <h2>O que define uma "PME" para a NBC TG 1000</h2>
          <p>
            A norma usa critério qualitativo (não monetário):
          </p>
          <ol>
            <li><strong>Não tem obrigação pública de prestação de contas</strong> — não negocia ações ou títulos no mercado, nem detém ativos em condição fiduciária para amplo grupo (bancos, seguradoras, fundos de pensão)</li>
            <li><strong>Elabora demonstrações contábeis para fins gerais</strong> para usuários externos</li>
          </ol>
          <Callout kind="info" label="A maioria das OSC-saúde se enquadra">
            <p>
              A definição não usa receita ou número de empregados. A maioria das OSCs gestoras
              de saúde de pequeno e médio porte enquadra-se conceitualmente como PME para fins
              da NBC TG 1000.
            </p>
          </Callout>

          <h2>Critério paralelo (Lei 11.638/2007)</h2>
          <p>
            Para fins legais brasileiros, há um critério adicional baseado em valores:
          </p>
          <Tbl
            head={["Porte", "Limites"]}
            rows={[
              ["Grande porte", "Ativo total > R$ 240 milhões OU receita bruta anual > R$ 300 milhões (no exercício anterior)"],
              ["Não-grande porte", "Abaixo desses limites — pode aplicar NBC TG 1000"],
            ]}
          />

          <h2>Diferenças entre NBC TG 1000 e o conjunto completo</h2>
          <Tbl
            head={["Tema", "NBC TGs completas", "NBC TG 1000"]}
            rows={[
              ["Volume normativo", "Mais de 40 NBC TGs específicas", "Documento único consolidado"],
              ["Opções de mensuração", "Frequentemente várias", "Geralmente única opção, mais simples"],
              ["Divulgações", "Extensas", "Reduzidas"],
              ["Imobilizado", "Custo ou reavaliação", "Custo (regra)"],
              ["Intangível", "Vida útil indefinida possível", "Vida útil sempre definida (10 anos por padrão)"],
              ["Combinação de negócios", "Detalhada", "Simplificação"],
              ["Tributos diferidos", "NBC TG 32 detalhada", "Seção 29 simplificada"],
            ]}
          />

          <h2>Como aplica em OSC-saúde</h2>
          <Tbl
            head={["Cenário", "Norma aplicável"]}
            rows={[
              ["OSC de pequeno/médio porte", "ITG 2002 (R1) + NBC TG 1000 subsidiariamente"],
              ["OSC de grande porte (Lei 11.638/2007)", "ITG 2002 (R1) + conjunto completo de NBC TGs"],
              ["OSC microporte / muito pequena", "ITG 1000 (norma simplificadíssima) — pouco usada em saúde-OSC"],
            ]}
          />

          <Callout kind="warn" label="A ITG 2002 sempre prevalece">
            <p>
              A ITG 2002 (R1) sempre <strong>prevalece nos pontos específicos do terceiro setor</strong>.
              A discussão entre NBC TG 1000 e conjunto completo só importa para os temas
              <strong> não cobertos pela ITG 2002</strong>.
            </p>
          </Callout>

          <h2>Em prática</h2>
          <p>
            Na maioria das OSC-saúde de porte médio do nicho, o conjunto operacional é:
          </p>
          <ul>
            <li><strong>ITG 2002 (R1)</strong> para temas específicos (nomenclatura, fundos, gratuidade, voluntariado, notas)</li>
            <li><strong>NBC TG 1000</strong> para temas gerais (estoques, imobilizado, intangível, provisões, eventos subsequentes)</li>
            <li><strong>NBC TG 07</strong> específica para subvenções (a ITG 2002 remete expressamente a ela)</li>
          </ul>
          <p>
            Esse trio cobre praticamente toda a contabilidade de uma OSC-saúde de pequeno/médio porte.
          </p>
        </>
      ),
      recap: [
        "NBC TG 1000 = norma consolidada e simplificada (equivalente IFRS for SMEs).",
        "Critério para usar: não ter obrigação pública de prestação de contas (qualitativo).",
        "Lei 11.638/2007: grande porte = ativo > R$ 240 mi ou receita > R$ 300 mi.",
        "ITG 2002 sempre prevalece nos pontos do terceiro setor.",
        "Conjunto típico para OSC-saúde média: ITG 2002 + NBC TG 1000 + NBC TG 07.",
      ],
      glossarioLicao: [
        ["NBC TG 1000", "Norma simplificada para pequenas e médias entidades — equivalente IFRS for SMEs."],
        ["IFRS for SMEs", "Versão internacional simplificada das normas IFRS."],
        ["Lei 11.638/2007", "Lei que altera a Lei das S.A. e fixa critérios de grande porte."],
        ["ITG 1000", "Norma muito simplificada para microempresa — pouco usada em OSC-saúde."],
      ],
    },

    {
      id: "m10-l03",
      titulo: "NBC TG 25 — provisões e contingências (especialmente trabalhistas)",
      umaLinha:
        "A NBC TG 25 obriga a reconhecer provisão quando há obrigação presente, saída provável de recursos e valor estimável — em saúde-OSC, isso afeta férias, 13º, encargos e contingências de pejotização.",
      porque:
        "Provisões mal feitas distorcem o balanço. E contingências trabalhistas (médico PJ pleiteando vínculo, voluntário descaracterizado) são frequentes em saúde — saber classificar entre 'provável', 'possível' e 'remota' é essencial.",
      fonte: "02-contabilidade/normas-cfc/nbc-tg-25-provisoes.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>NBC TG 25 (R2)</strong> — equivalente ao <strong>CPC 25</strong> e ao
            <strong> IAS 37</strong> — estabelece critérios para reconhecimento, mensuração e
            divulgação de <strong>provisões</strong>, <strong>passivos contingentes</strong> e
            <strong> ativos contingentes</strong>.
          </p>

          <h2>Definições centrais</h2>
          <Tbl
            head={["Termo", "Definição"]}
            rows={[
              ["Provisão", "Passivo de prazo ou valor incerto"],
              ["Passivo", "Obrigação presente, derivada de eventos passados, com saída esperada de recursos"],
              ["Passivo contingente", "(i) obrigação possível, ou (ii) obrigação presente cuja saída é improvável ou cujo valor não pode ser estimado de forma confiável"],
              ["Ativo contingente", "Ativo possível resultante de eventos passados, confirmação por evento futuro incerto"],
            ]}
          />

          <h2>Reconhecer provisão — três requisitos cumulativos</h2>
          <ol>
            <li><strong>Obrigação presente</strong> (legal ou não formalizada) decorrente de evento passado</li>
            <li><strong>Saída de recursos provável</strong> (probabilidade {">"} 50%)</li>
            <li><strong>Valor estimável de forma confiável</strong></li>
          </ol>

          <Callout kind="info" label="Tabela de decisão">
            <Tbl
              head={["Probabilidade", "Tratamento"]}
              rows={[
                ["Praticamente certa (>95%)", "Reconhecer como passivo (não como provisão)"],
                ["Provável (>50% e ≤95%)", "Reconhecer PROVISÃO (passivo no balanço)"],
                ["Possível (não improvável, mas <50%)", "DIVULGAR em notas como passivo contingente"],
                ["Remota (improvável)", "Não reconhecer e não divulgar (regra geral)"],
                ["Valor não estimável", "DIVULGAR em notas; não reconhecer"],
              ]}
            />
          </Callout>

          <h2>Provisões trabalhistas — sempre presentes em CLT</h2>
          <Tbl
            head={["Provisão", "Base de cálculo", "CEBAS afeta?"]}
            rows={[
              ["Férias e 1/3 constitucional", "Salário + 1/3 + dias proporcionais", "Não direto, mas afeta encargos sobre férias"],
              ["13º salário", "Salário proporcional ao período aquisitivo", "Idem"],
              ["FGTS sobre férias", "8% sobre férias e 1/3", "❌ Não — FGTS sempre devido"],
              ["INSS sobre férias e 13º (cota patronal)", "20% (regra) — 0% se CEBAS", "✅ Sim"],
              ["SAT/RAT/Sistema S sobre férias e 13º", "Sobre folha — 0% se CEBAS", "✅ Sim"],
            ]}
          />

          <h2>Contingências trabalhistas em saúde — frequentes</h2>
          <Tbl
            head={["Cenário", "Tratamento típico"]}
            rows={[
              ["Médico PJ pleiteando vínculo", "Provisão se prognóstico provável; divulgação se possível; nada se remoto"],
              ["Voluntário pleiteando vínculo", "Mesma classificação por prognóstico"],
              ["Ação coletiva de categoria (sindicato)", "Avaliar individualmente cada pedido"],
              ["Horas extras (12x36 sem norma coletiva)", "Provável se ausente a norma coletiva"],
            ]}
          />

          <h2>Outras provisões e contingências</h2>
          <Tbl
            head={["Hipótese", "Tratamento"]}
            rows={[
              ["Glosa potencial em prestação de contas MROSC", "Geralmente passivo contingente — divulgar em notas"],
              ["Multa de fiscalização TCE/TCM", "Provisão se notificação formal e prognóstico provável"],
              ["Ação civil pública por desvio de finalidade", "Avaliar caso a caso — geralmente contingente"],
              ["Devolução de saldo não executado de parceria", "Passivo certo — reconhece como obrigação"],
            ]}
          />

          <h2>Mensuração — melhor estimativa</h2>
          <Tbl
            head={["Aspecto", "Tratamento"]}
            rows={[
              ["Melhor estimativa", "Valor que a entidade pagaria racionalmente para liquidar a obrigação"],
              ["Distribuição contínua", "Quando há intervalo de valores: usar valor esperado (média ponderada)"],
              ["Valor presente", "Quando o efeito do tempo é material, descontar a taxa que reflita risco"],
              ["Reembolso esperado", "Tratar como ativo separado quando recuperação for praticamente certa"],
            ]}
          />

          <Callout kind="warn" label="Erros comuns">
            <ul>
              <li>Não provisionar férias e 13º mensalmente → distorce resultado</li>
              <li>Provisão de encargos sem considerar CEBAS → superestima passivo</li>
              <li>Tratar contingência possível como provável → provisão excessiva</li>
              <li>Tratar contingência provável como possível → subestima passivo</li>
              <li>Falta de avaliação periódica do prognóstico com advogado</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "Provisão exige: obrigação presente + saída provável (>50%) + valor estimável.",
        "Possível (<50%) = divulga em notas, não provisiona.",
        "Remota = nem registra nem divulga.",
        "Provisões trabalhistas mensais: férias, 13º, FGTS sobre eles, INSS (zero se CEBAS), SAT/RAT/Sistema S (zero se CEBAS).",
        "Contingências de pejotização médica e voluntariado descaracterizado são frequentes — classificação por prognóstico do advogado.",
      ],
      glossarioLicao: [
        ["NBC TG 25", "Norma sobre provisões, passivos contingentes e ativos contingentes."],
        ["Provisão", "Passivo de prazo ou valor incerto, mas cuja saída é provável e estimável."],
        ["Passivo contingente", "Obrigação possível ou de valor não estimável — só divulgação."],
        ["Prognóstico", "Avaliação do advogado sobre chance de perda em ação judicial."],
      ],
    },

    {
      id: "m10-l04",
      titulo: "NBC TG 27 — imobilizado (e o cuidado com bens cedidos)",
      umaLinha:
        "Bens próprios (custo - depreciação - perdas) são fáceis. O cuidado é com bens cedidos pelo poder público para uso e bens adquiridos com recurso de parceria — cada cenário tem tratamento diferente.",
      porque:
        "Ativar bem cedido infla o ativo da OSC. Não capturar bem adquirido com subvenção distorce o balanço. As regras precisam estar claras para a auditoria sobreviver.",
      fonte: "02-contabilidade/normas-cfc/nbc-tg-27-imobilizado.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>NBC TG 27</strong> — equivalente ao <strong>CPC 27</strong> e ao
            <strong> IAS 16</strong> — define o tratamento contábil para <strong>ativo
            imobilizado</strong>: itens tangíveis usados na produção, no fornecimento de
            bens/serviços, em aluguel ou em fins administrativos, com utilização esperada por
            mais de um período.
          </p>

          <h2>Quando reconhecer um item de imobilizado</h2>
          <ol>
            <li>For provável que <strong>benefícios econômicos futuros</strong> (ou utilidade/potencial de serviço, em OSC) fluam para a entidade</li>
            <li>O <strong>custo do item puder ser mensurado com confiabilidade</strong></li>
          </ol>

          <h2>Mensuração inicial — custo</h2>
          <Tbl
            head={["Componente", "Conteúdo"]}
            rows={[
              ["Preço de compra", "Inclusive impostos não recuperáveis; deduzidos descontos comerciais"],
              ["Custos diretamente atribuíveis", "Transporte, instalação, montagem, testes iniciais, honorários"],
              ["Custos de desmontagem e remoção", "Quando há obrigação legal/contratual no fim da vida útil"],
              ["Custos de empréstimo capitalizáveis", "Quando aplicável (NBC TG 20)"],
            ]}
          />

          <h2>Mensuração subsequente</h2>
          <Tbl
            head={["Modelo", "Tratamento"]}
            rows={[
              ["Custo (padrão para OSC)", "Custo - depreciação acumulada - perdas por irrecuperabilidade"],
              ["Reavaliação", "Valor justo na data da reavaliação - depreciação subsequente - perdas (raro em OSC)"],
            ]}
          />

          <h2>Vidas úteis típicas</h2>
          <Tbl
            head={["Categoria", "Vida útil típica (anos)"]}
            rows={[
              ["Imóveis (edificações)", "25 a 50"],
              ["Veículos", "5 a 10"],
              ["Móveis e utensílios", "10"],
              ["Computadores e periféricos", "3 a 5"],
              ["Equipamentos médico-hospitalares", "5 a 10"],
              ["Instalações", "10 a 20"],
            ]}
          />

          <h2>Componentização (item 43)</h2>
          <p>
            Itens significativos com vidas úteis distintas devem ser <strong>depreciados
            separadamente</strong>. Exemplo: equipamento médico cuja peça principal tem vida
            útil de 10 anos e peças de reposição com vida útil de 3 anos — depreciam separadamente.
          </p>

          <h2>Cenários típicos em OSC-saúde</h2>

          <h3>Bens próprios da OSC</h3>
          <p>Tratamento padrão: custo - depreciação - perdas. Sem complicação adicional.</p>

          <h3>Bens adquiridos com recurso de parceria</h3>
          <Tbl
            head={["Cenário", "Tratamento"]}
            rows={[
              ["Bem comprado com termo de fomento, propriedade da OSC após", "Reconhecer no imobilizado pelo custo. Subvenção conforme NBC TG 07"],
              ["Bem com obrigação de transferência ao ente público no fim", "Avaliar controle durante vigência. Se controle existe, reconhece. Tratamento como subvenção condicional"],
              ["Bem adquirido com recurso de contrato de gestão (Lei 9.637)", "Pode haver previsão contratual específica — atenção ao art. 12 e regulamentação aplicável"],
              ["Bem doado por terceiro privado", "Reconhecer pelo valor justo, com receita correspondente"],
            ]}
          />

          <h3>Bens CEDIDOS pelo poder público para uso</h3>
          <Callout kind="danger" label="Erro frequente">
            <p>
              Hospital municipal cedido a uma OS para operar é <strong>cessão de uso</strong>
              — sem transferência de propriedade. <strong>Não vai no imobilizado da OSC</strong>.
              Vai apenas em <strong>nota explicativa</strong> como "bens em uso por cessão".
            </p>
            <p>
              Ativar bens cedidos infla o ativo da OSC sem corresponder a controle econômico real.
            </p>
          </Callout>

          <h3>Benfeitorias em imóvel de terceiro</h3>
          <p>
            Benfeitorias realizadas pela OSC em imóvel cedido podem ser ativadas como imobilizado
            (em conta específica), <strong>depreciadas pelo prazo da cessão</strong> (ou vida
            útil técnica, o que for menor).
          </p>

          <h2>Conexão com o custo dos serviços beneficentes</h2>
          <p>
            A depreciação dos imobilizados utilizados na atividade beneficente compõe o
            <strong> custo dos serviços beneficentes</strong> (item 6 da ITG 2002 R1) — relevante
            para comprovar gratuidade e cumprir o regime do CEBAS.
          </p>
        </>
      ),
      recap: [
        "Imobilizado = item tangível com uso esperado por mais de um período.",
        "Mensuração: custo - depreciação - perdas (modelo padrão para OSC).",
        "Bens cedidos pelo poder público NÃO vão no imobilizado — só em nota explicativa.",
        "Benfeitorias em imóvel cedido podem ser ativadas, depreciando pelo prazo da cessão.",
        "Bens com subvenção: reconhecer + tratamento NBC TG 07 (subvenção relacionada a ativo).",
        "Componentização: itens com vidas úteis distintas, depreciar separadamente.",
        "Depreciação de imobilizado assistencial entra no custo dos serviços beneficentes.",
      ],
      glossarioLicao: [
        ["NBC TG 27", "Norma sobre ativo imobilizado (equivalente IAS 16)."],
        ["Vida útil", "Período pelo qual se espera que o ativo seja usado pela entidade."],
        ["Componentização", "Depreciar separadamente partes significativas com vidas úteis distintas."],
        ["Cessão de uso", "Permissão para usar bem do ente público sem transferência de propriedade."],
      ],
    },

    {
      id: "m10-l05",
      titulo: "NBC TG 04 — intangível (e o cuidado com SaaS)",
      umaLinha:
        "Software adquirido com licença perpétua é intangível (amortiza ~5 anos). Software por assinatura mensal (SaaS) é despesa do período. Treinamento nunca é intangível.",
      porque:
        "É a confusão mais comum em OSC: ativar SaaS ou treinamento. Ambos são erros — distorce o ativo e dificulta a auditoria.",
      fonte: "02-contabilidade/normas-cfc/nbc-tg-04-intangivel.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>NBC TG 04 (R1)</strong> — equivalente ao <strong>CPC 04</strong> e ao
            <strong> IAS 38</strong> — define o tratamento de <strong>ativos intangíveis</strong>:
            ativos não monetários <strong>identificáveis</strong>, sem substância física,
            controlados pela entidade e dos quais se espera benefícios econômicos futuros (ou
            potencial de serviço, em OSC).
          </p>

          <h2>Critério de identificabilidade</h2>
          <p>
            Um ativo é "identificável" quando:
          </p>
          <ol>
            <li><strong>É separável</strong> — pode ser vendido, transferido, licenciado, alugado ou trocado individualmente; OU</li>
            <li><strong>Resulta de direitos contratuais ou legais</strong></li>
          </ol>
          <Callout kind="info" label="Goodwill não cabe">
            <p>
              <strong>Goodwill</strong> (ágio por expectativa de rentabilidade) <strong>não atende</strong>
              ao critério de identificabilidade — é tratado por norma específica (NBC TG 15) e
              não se aplica usualmente a OSC.
            </p>
          </Callout>

          <h2>Reconhecimento — quando entra como ativo</h2>
          <ol>
            <li>For provável que benefícios futuros fluam à entidade</li>
            <li>O custo puder ser mensurado com confiabilidade</li>
            <li>Atender ao critério de identificabilidade</li>
            <li>A entidade tiver <strong>controle</strong> sobre o ativo</li>
          </ol>

          <h2>Geração interna — pesquisa × desenvolvimento</h2>
          <Tbl
            head={["Fase", "Tratamento"]}
            rows={[
              ["Pesquisa", "Despesa — sempre. Não atende aos critérios de ativação"],
              ["Desenvolvimento", "Pode ser ativado quando atende aos seis critérios cumulativos do item 57 (viabilidade técnica, intenção de concluir, capacidade de uso/venda, benefícios prováveis, recursos disponíveis, mensurabilidade)"],
            ]}
          />
          <p>
            Para OSCs, ativação de desenvolvimento é <strong>rara</strong> — exige documentação
            rigorosa dos seis critérios.
          </p>

          <h2>Vida útil — definida × indefinida</h2>
          <Tbl
            head={["Tipo", "Tratamento"]}
            rows={[
              ["Vida útil definida", "Amortização sistemática ao longo da vida útil; teste de irrecuperabilidade quando houver indícios"],
              ["Vida útil indefinida", "NÃO amortiza; teste de irrecuperabilidade ANUAL obrigatório + sempre que houver indícios"],
            ]}
          />
          <Callout kind="warn" label="Não confundir">
            <p>
              Vida útil "indefinida" não significa eterna — significa que, com base em análise,
              não há previsão de limite. Geralmente, <strong>softwares e licenças têm vida útil
              definida</strong>; marcas com renovação automática indefinida podem ter vida útil
              indefinida (raro em OSC).
            </p>
          </Callout>

          <h2>Vidas úteis típicas em OSC</h2>
          <Tbl
            head={["Categoria", "Vida útil típica (anos)"]}
            rows={[
              ["Software adquirido (sistema de gestão, ERP, folha)", "5"],
              ["Licenças por prazo (ex.: 3 anos)", "Prazo do contrato"],
              ["Marca registrada com renovação", "10 (revisar)"],
              ["Direito de uso contratual", "Prazo do contrato"],
            ]}
          />

          <h2>SaaS — o caso mais confundido</h2>
          <Callout kind="danger" label="SaaS NÃO é intangível">
            <p>
              <strong>Software por assinatura mensal/anual (SaaS)</strong> é tratado como
              <strong> despesa do período</strong>, não como intangível.
            </p>
            <p>
              Por quê? Porque não há ativo controlado pela entidade — apenas direito de uso por
              prazo curto. O fornecedor mantém o software; a OSC apenas paga para usar.
            </p>
          </Callout>

          <h2>Software adquirido com licença perpétua</h2>
          <ul>
            <li>Ativar como intangível</li>
            <li>Amortizar em ~5 anos (vida útil típica)</li>
            <li>Implementação e parametrização acessória: ativar com a licença</li>
            <li>Treinamento: <strong>despesa</strong> (não ativável)</li>
          </ul>

          <h2>Direitos de uso adquiridos</h2>
          <p>
            Direitos de uso de marca, patente, banco de dados — quando adquiridos por prazo
            determinado: <strong>ativar e amortizar pelo prazo</strong>.
          </p>

          <h2>Contexto BPO de folha</h2>
          <Tbl
            head={["Item", "Tratamento na OSC"]}
            rows={[
              ["Software próprio do BPO", "NÃO é ativo da OSC (é da operação BPO; contraprestação mensal é despesa da OSC)"],
              ["Customizações específicas da OSC desenvolvidas pelo BPO e cedidas em uso", "Divulgar em notas, sem ativação na OSC"],
            ]}
          />

          <h2>Riscos comuns</h2>
          <ul>
            <li>Ativar SaaS como intangível — não atende a controle</li>
            <li>Ativar treinamento — não atende a separabilidade nem controle</li>
            <li>Não fazer teste de irrecuperabilidade anual em intangíveis com vida útil indefinida</li>
            <li>Vida útil indefinida sem fundamentação rigorosa</li>
            <li>Ativação de pesquisa como desenvolvimento</li>
            <li>Confundir software adquirido com SaaS — naturezas contábeis diferentes</li>
          </ul>
        </>
      ),
      recap: [
        "Intangível = ativo identificável, sem substância física, controlado pela entidade.",
        "Pesquisa = despesa sempre; desenvolvimento pode ser ativado se atender aos 6 critérios.",
        "SaaS é despesa do período (não há ativo controlado).",
        "Licença perpétua de software: ativar e amortizar em ~5 anos.",
        "Treinamento NUNCA é intangível.",
        "Vida útil indefinida exige teste de irrecuperabilidade anual.",
      ],
      glossarioLicao: [
        ["NBC TG 04", "Norma sobre ativo intangível (equivalente IAS 38)."],
        ["SaaS", "Software as a Service — modelo de assinatura, sem licença permanente."],
        ["Identificabilidade", "Critério para reconhecer intangível: separabilidade ou direitos contratuais/legais."],
        ["Goodwill", "Ágio por expectativa de rentabilidade — tratado em norma específica (NBC TG 15)."],
      ],
    },

    {
      id: "m10-l06",
      titulo: "NBC TG 16 — estoques (medicamentos, materiais, OPME)",
      umaLinha:
        "Estoques são mensurados pelo menor entre custo e valor realizável líquido. Em OSC-saúde, foco em medicamentos e materiais — controle de validade é crítico, e UEPS é vedado.",
      porque:
        "Medicamento vencido vira perda; material extraviado vira diferença; recurso de parceria pagando estoque consumido em outra parceria vira glosa. A norma define como tratar tudo isso.",
      fonte: "02-contabilidade/normas-cfc/nbc-tg-16-estoques.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>NBC TG 16 (R2)</strong> — equivalente ao <strong>CPC 16 (R1)</strong> e ao
            <strong> IAS 2</strong> — disciplina o tratamento contábil dos <strong>estoques</strong>:
            ativos mantidos para venda, em produção, ou na forma de materiais e suprimentos
            consumidos no processo de produção ou na prestação de serviços.
          </p>

          <h2>Em OSC-saúde, o foco é o terceiro caso</h2>
          <p>
            <strong>Medicamentos, materiais médico-hospitalares, materiais de laboratório,
            materiais administrativos</strong> — tudo consumido na prestação dos serviços
            assistenciais. Não há "venda" típica.
          </p>

          <h2>Mensuração — princípio geral</h2>
          <Callout kind="info" label="A regra">
            <p>
              Estoques são mensurados pelo <strong>menor entre</strong>:
            </p>
            <ul>
              <li><strong>Custo</strong></li>
              <li><strong>Valor realizável líquido (VRL)</strong></li>
            </ul>
          </Callout>

          <h2>Custo dos estoques</h2>
          <Tbl
            head={["Componente", "Conteúdo"]}
            rows={[
              ["Custos de aquisição", "Preço de compra + impostos não recuperáveis + transporte + manuseio. Descontos deduzem custo"],
              ["Custos de transformação", "Mão de obra direta + custos indiretos (raro em OSC-saúde)"],
              ["Outros custos atribuíveis", "Apenas se necessários para colocar o estoque em condições de uso"],
            ]}
          />

          <h2>Custos EXCLUÍDOS</h2>
          <ul>
            <li>Quantidade anormal de desperdício</li>
            <li>Custos de armazenagem (exceto necessários ao processo)</li>
            <li>Despesas administrativas</li>
            <li>Despesas de venda</li>
          </ul>

          <h2>Métodos permitidos de atribuição de custo</h2>
          <Tbl
            head={["Método", "Aplicação"]}
            rows={[
              ["Custo específico", "Itens não intercambiáveis (raro em medicamentos)"],
              ["PEPS / FIFO (Primeiro a Entrar, Primeiro a Sair)", "Permitido — coerente com fluxo físico em medicamentos"],
              ["Custo Médio Ponderado", "Permitido — mais comum"],
              ["UEPS / LIFO", "❌ NÃO PERMITIDO pela NBC TG 16"],
            ]}
          />

          <Callout kind="warn" label="Mesmo método para itens similares">
            <p>
              A entidade deve usar <strong>o mesmo método</strong> para itens de natureza similar.
              Mudança de método exige justificativa e reapresentação retrospectiva.
            </p>
          </Callout>

          <h2>Categorias típicas em saúde</h2>
          <Tbl
            head={["Categoria", "Característica"]}
            rows={[
              ["Medicamentos", "Consumo direto no paciente; controle por validade obrigatório"],
              ["Materiais médico-hospitalares", "Seringas, luvas, gazes, fios cirúrgicos — consumo direto"],
              ["Materiais de laboratório", "Reagentes, descartáveis; controle por lote"],
              ["Materiais de limpeza/higiene", "Consumo administrativo"],
              ["Materiais de escritório", "Consumo administrativo"],
              ["OPME (Próteses, Órteses, Materiais Especiais)", "Alto valor unitário; rastreabilidade individual"],
            ]}
          />

          <h2>Controle físico e contábil</h2>
          <ul>
            <li>Inventário físico periódico (mensal ou trimestral) — fundamental</li>
            <li>Sistema de gestão integrado à dispensação clínica e ao almoxarifado</li>
            <li>Acuracidade do estoque {">"} 95% é meta operacional típica</li>
            <li>Conciliação mensal entre estoque físico, contábil e dispensação registrada no prontuário</li>
          </ul>

          <h2>Perdas — quando reconhecer</h2>
          <Tbl
            head={["Tipo", "Tratamento"]}
            rows={[
              ["Vencimento de medicamento", "Reduzir estoque ao VRL (zero, geralmente); reconhecer perda no resultado"],
              ["Quebra/avaria", "Idem"],
              ["Furto/extravio", "Reconhecer perda; investigar; tratar como evento de risco"],
              ["Devolução ao distribuidor", "Reduzir estoque; reconhecer recuperação se houver"],
            ]}
          />

          <h2>Estoques de doação recebida</h2>
          <ul>
            <li>Reconhecimento pelo <strong>valor justo</strong> na data do recebimento</li>
            <li>Receita correspondente: subvenção (se ente público) ou doação (se privado)</li>
            <li>Divulgação em notas explicativas detalhando origem e aplicação</li>
          </ul>

          <h2>Estoques adquiridos com recurso de parceria — atenção crítica</h2>
          <Callout kind="danger" label="Não misturar parcerias">
            <p>
              Estoque adquirido com recurso de uma parceria <strong>não pode ser usado em
              outra</strong> sem ajuste contábil. É outra forma de glosa frequente em
              fiscalização. A segregação por contrato/parceria precisa ser visível no controle.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Estoques: menor entre custo e valor realizável líquido (VRL).",
        "PEPS (FIFO) e Custo Médio Ponderado são permitidos. UEPS (LIFO) é VEDADO.",
        "Em saúde: medicamentos, materiais médico-hospitalares, lab, OPME, administrativos.",
        "Inventário físico periódico é essencial; meta de acuracidade > 95%.",
        "Vencimento, avaria, extravio = perda, reduzir estoque ao VRL.",
        "Doações: valor justo + receita correspondente + divulgação.",
        "Estoque de uma parceria não pode pagar consumo de outra.",
      ],
      glossarioLicao: [
        ["NBC TG 16", "Norma sobre estoques (equivalente IAS 2)."],
        ["VRL", "Valor Realizável Líquido — preço de venda menos custos de conclusão e venda."],
        ["PEPS / FIFO", "Primeiro a Entrar, Primeiro a Sair — método permitido."],
        ["UEPS / LIFO", "Último a Entrar, Primeiro a Sair — VEDADO pela norma."],
        ["OPME", "Órteses, Próteses e Materiais Especiais — alto valor unitário."],
      ],
    },
  ],
};
