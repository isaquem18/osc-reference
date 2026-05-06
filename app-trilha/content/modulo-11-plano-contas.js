/* MÓDULO 11 — Plano de contas e centros de custo
   Fontes:
   - 02-contabilidade/plano-de-contas/modelo-conceitual.md
   - 02-contabilidade/plano-de-contas/plano-de-contas-detalhado.md
   - 02-contabilidade/plano-de-contas/segregacao-recursos-restritos.md
   - 02-contabilidade/plano-de-contas/centros-de-custo-e-rateio.md
   - 02-contabilidade/plano-de-contas/integracao-folha-contabilidade.md */

const MODULO_11 = {
  id: "m11",
  numero: 11,
  icone: "🗂️",
  titulo: "Plano de contas e centros de custo",
  licoes: [
    {
      id: "m11-l01",
      titulo: "Modelo conceitual — três dimensões em paralelo",
      umaLinha:
        "OSC-saúde precisa contabilizar três dimensões ao mesmo tempo: contas, centros de custo (unidades) e projetos (parcerias) — embuti-las no código da conta gera caos.",
      porque:
        "Sem essa separação, é impossível fazer prestação de contas separada por parceria, gerar gerencial por unidade ou apurar gratuidade do CEBAS. É a fundação do trabalho contábil.",
      fonte: "02-contabilidade/plano-de-contas/modelo-conceitual.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Uma OSC-saúde típica precisa rastrear três coisas em paralelo: <strong>quem</strong>
            (que parceria pagou), <strong>onde</strong> (em qual unidade aconteceu) e
            <strong> o quê</strong> (de que natureza foi a despesa). A solução clássica é
            <strong> separar essas dimensões</strong>, em vez de embutir tudo no código da conta.
          </p>

          <h2>As três dimensões</h2>
          <Tbl
            head={["Dimensão", "Onde reside", "Exemplo"]}
            rows={[
              ["Conta contábil", "Plano de contas (estrutura hierárquica)", "3.1.1.01 — Salários CLT"],
              ["Centro de custo / unidade", "Estrutura de centros de custo", "UB-001 — UPA Centro"],
              ["Parceria / contrato", "Estrutura de projetos / contratos", "CG-2024-001 — Contrato de Gestão Mun. X"],
              ["Programa SUS", "Estrutura de programas", "AB-2024 — Atenção Básica 2024"],
              ["Restrição", "Atributo da conta ou centro", "Sem restrição / Restrição temporária / Permanente"],
              ["Tributação (CEBAS ou não)", "Atributo da entidade", "Afeta cálculo de encargos"],
            ]}
          />

          <Callout kind="warn" label="Por que NÃO embutir tudo na conta">
            <p>
              Embutir todas as dimensões no código da conta gera planos com 12+ dígitos
              (algo como <code>3.1.1.01.HOSP01.CG2024.AB</code>), ilegíveis e inflexíveis.
              A separação em <strong>conta + centro de custo + projeto</strong> é o padrão
              dos ERPs profissionais (TOTVS, Sage, Senior, SAP) e o caminho recomendado.
            </p>
          </Callout>

          <h2>Sete princípios estruturantes</h2>
          <ol>
            <li>
              <strong>P1 — Aderência à ITG 2002 (R1)</strong>: Patrimônio Social, Superávit/Déficit
            </li>
            <li>
              <strong>P2 — Segregação de recursos por restrição</strong>: sem restrição /
              temporária / permanente. Aparece no Patrimônio Social e nas receitas.
            </li>
            <li>
              <strong>P3 — Segregação por parceria/contrato</strong>: cada parceria com sua
              conta bancária específica (Lei 13.019/2014, art. 51), receita e despesas vinculadas.
            </li>
            <li>
              <strong>P4 — Segregação por unidade/centro de custo</strong>: cada unidade física
              (hospital, UPA, UBS) e programa transversal é um centro próprio.
            </li>
            <li>
              <strong>P5 — Identificação clara de gratuidade</strong>: linha de "custo dos
              serviços beneficentes" segregada (item 8 ITG 2002).
            </li>
            <li>
              <strong>P6 — Não compensação</strong>: receita de doação não anula despesa
              correspondente — cada uma vive na sua linha (NBC TG 26).
            </li>
            <li>
              <strong>P7 — Tratamento de imunidades e isenções</strong>: imunidade NÃO é receita
              (ITG 2002 + NBC TG 07). Não criar contas como "Receita de imunidade".
            </li>
          </ol>

          <h2>Estrutura macro de grupos</h2>
          <Tbl
            head={["Grupo", "Conteúdo"]}
            rows={[
              ["1 — ATIVO", "Caixa, contas a receber, estoques, imobilizado, intangível"],
              ["2 — PASSIVO", "Fornecedores, obrigações trabalhistas, tributárias, sociais, provisões, recursos a executar"],
              ["3 — PATRIMÔNIO SOCIAL", "PS Inicial, reservas, recursos com restrição, superávits acumulados"],
              ["4 — RECEITAS", "Sem restrição / Com restrição / Parcerias públicas / Financeiras / Outras"],
              ["5 — CUSTO DOS SERVIÇOS BENEFICENTES", "Pessoal assistencial, materiais, terceirizados, depreciação"],
              ["6 — DESPESAS OPERACIONAIS", "Administrativas, pessoal admin, tributárias, financeiras"],
            ]}
          />

          <h2>Por que isso responde a tudo</h2>
          <Tbl
            head={["Demonstração / relatório", "Origem no plano"]}
            rows={[
              ["Balanço Patrimonial", "Grupos 1, 2 e 3"],
              ["DRE", "Grupos 4, 5 e 6"],
              ["DMPL", "Grupo 3 (mutações por tipo de fundo)"],
              ["DFC", "Reclassificação por atividade (operacional, investimento, financiamento)"],
              ["Notas Explicativas", "Detalhamento por conta, com filtros de centro e projeto"],
              ["Prestação de contas por parceria", "Filtro do plano pelo projeto + conciliação com a conta específica"],
              ["Apuração CEBAS", "Custo dos serviços beneficentes (Grupo 5) + receitas vinculadas ao SUS"],
            ]}
          />
        </>
      ),
      recap: [
        "Três dimensões em paralelo: conta + centro de custo + projeto — não embutir tudo no código da conta.",
        "Sete princípios: ITG 2002, segregação por restrição, por parceria, por unidade, gratuidade visível, não compensação, imunidade não é receita.",
        "Seis grupos: Ativo, Passivo, Patrimônio Social, Receitas, Custo dos Serviços Beneficentes, Despesas Operacionais.",
        "Mesmo plano alimenta BP, DRE, DMPL, DFC, Notas, prestação de contas e apuração CEBAS.",
      ],
      glossarioLicao: [
        ["Centro de custo", "Unidade de alocação de despesa (hospital, UPA, programa, área administrativa)."],
        ["Projeto / contrato", "Identificador da parceria que financia (CG, TF, TC, convênio SUS)."],
        ["Custo dos serviços beneficentes", "Linha específica para custos diretos da atividade-fim assistencial."],
      ],
    },

    {
      id: "m11-l02",
      titulo: "Segregação de recursos com restrição — como na prática",
      umaLinha:
        "Recurso recebido de uma parceria entra no passivo (recursos a executar); migra para receita conforme a despesa correspondente é executada — efeito líquido próximo de zero por contrato.",
      porque:
        "É a única forma de ler corretamente a DRE. Sem isso, parece que a OSC tem 'lucro' enorme em meses de repasse e 'prejuízo' em meses sem repasse — o que é falso.",
      fonte: "02-contabilidade/plano-de-contas/segregacao-recursos-restritos.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A NBC TG 07 e a ITG 2002 dizem que a receita de uma parceria <strong>não é
            reconhecida no recebimento</strong> — é reconhecida <strong>conforme a execução</strong>.
            Como isso acontece, mecanicamente, na contabilidade?
          </p>

          <h2>Os três pontos onde a segregação aparece</h2>
          <Tbl
            head={["Onde", "O que mostra"]}
            rows={[
              ["No Patrimônio Social (Balanço)", "Subgrupos: PS sem restrição, com restrição temporária, com restrição permanente"],
              ["Nas receitas (DRE)", "Receita reconhecida conforme execução (NBC TG 07); resto fica em receita diferida no passivo"],
              ["Nas notas explicativas", "Quanto recebido por parceria, quanto executado, saldo, conta bancária, conformidade com o plano"],
            ]}
          />

          <Callout kind="info" label="Onde fica o saldo a executar?">
            <p>
              Tecnicamente cabe debate (alguns autores colocam no PS), mas o mais coerente com a
              <strong> NBC TG 07 é tratar como receita diferida no passivo</strong> até o
              reconhecimento conforme execução. O PS com restrição registra apenas o que já foi
              reconhecido como receita mas tem destinação específica.
            </p>
          </Callout>

          <h2>Cenário concreto — passo a passo</h2>
          <p>
            OSC recebe R$ 1.000.000 de termo de fomento em 01/03/2026 para executar em 12 meses.
          </p>

          <h3>Lançamento 1 — Recebimento (01/03/2026)</h3>
          <Callout kind="ex" label="Razonete">
            <p><strong>D</strong> Bancos — Conta Específica TF-2026-001 ............ R$ 1.000.000,00</p>
            <p><strong>C</strong> Recursos de Termo de Fomento a Executar (Passivo) .. R$ 1.000.000,00</p>
          </Callout>

          <h3>Lançamento 2 — Execução do mês (R$ 80.000 em despesas)</h3>
          <Callout kind="ex" label="Razonete (despesas)">
            <p><strong>D</strong> Salários — Médicos ............ R$ 50.000,00</p>
            <p><strong>D</strong> Encargos Sociais ............... R$ 5.000,00</p>
            <p><strong>D</strong> Medicamentos Consumidos ........ R$ 20.000,00</p>
            <p><strong>D</strong> Aluguel ........................ R$ 5.000,00</p>
            <p><strong>C</strong> Bancos — Conta Específica ...... R$ 80.000,00</p>
          </Callout>
          <Callout kind="ex" label="Razonete (reclassificação de receita)">
            <p><strong>D</strong> Recursos de TF a Executar (Passivo) ... R$ 80.000,00</p>
            <p><strong>C</strong> Receita de Termo de Fomento (DRE) .... R$ 80.000,00</p>
          </Callout>

          <h3>Resultado no mês</h3>
          <ul>
            <li>Receita reconhecida na DRE: <strong>R$ 80.000</strong> (= total executado)</li>
            <li>Despesa reconhecida na DRE: <strong>R$ 80.000</strong></li>
            <li>Saldo a executar (passivo): <strong>R$ 920.000</strong></li>
            <li>Saldo bancário: <strong>R$ 920.000</strong> (mais rendimentos, se houver)</li>
            <li><strong>Resultado da parceria no mês: zero</strong> (receita = despesa correspondente)</li>
          </ul>

          <Callout kind="success" label="Por que fica zero">
            <p>
              É exatamente o que a NBC TG 07 quer: a parceria, em si, não gera "lucro" para a OSC.
              Ela gera atividade. O resultado próximo de zero é <strong>por construção</strong>,
              não erro. A OSC pode gerar superávit por outras vias: doações livres, eventos,
              receitas financeiras, sobras de execução.
            </p>
          </Callout>

          <h2>Casos especiais</h2>

          <h3>Rendimentos de aplicação financeira da conta específica</h3>
          <p>
            Os rendimentos da conta específica geralmente <strong>devem ser aplicados na própria
            parceria</strong> (Lei 13.019/2014, art. 51, §3º). Tratamento:
          </p>
          <ul>
            <li><strong>Rendimento auferido</strong>: D Bancos / C Receitas Financeiras Vinculadas</li>
            <li><strong>Reclassificação</strong>: D Receitas Financeiras / C Recursos a Executar</li>
          </ul>

          <h3>Saldo não executado ao fim da parceria</h3>
          <Tbl
            head={["Instrumento", "Tratamento típico"]}
            rows={[
              ["Termo de fomento/colaboração (MROSC)", "DEVOLUÇÃO ao ente público (Lei 13.019/2014, art. 52)"],
              ["Contrato de gestão (Lei 9.637/1998)", "Conforme cláusula contratual — geralmente devolução"],
              ["Doação restrita expirada", "Conforme a doação — pode ser realocação ou devolução ao doador"],
            ]}
          />

          <h3>Doações restritas — alocação cruzada vedada</h3>
          <Callout kind="danger" label="Não pode mudar a destinação sozinha">
            <p>
              Se uma doação é restrita a "construir centro de fisioterapia", a OSC não pode
              decidir aplicar parte na "campanha de vacinação" sem autorização formal do doador.
              Vira desvio de finalidade — gera glosa, perda de credibilidade e, em parcerias
              públicas, sanção administrativa.
            </p>
          </Callout>

          <h2>Aporte para aquisição de bem (subvenção relacionada a ativo)</h2>
          <p>
            Quando o recurso da parceria compra um bem (ex.: equipamento médico):
          </p>
          <Tbl
            head={["Opção", "Tratamento"]}
            rows={[
              ["Receita diferida no passivo", "Reconhecida ao longo da vida útil do bem, na mesma proporção da depreciação"],
              ["Conta redutora do ativo", "Ativo apresentado pelo valor líquido (custo - subvenção)"],
            ]}
          />
          <p>A escolha deve ser <strong>consistente</strong> ao longo do tempo.</p>
        </>
      ),
      recap: [
        "Receita de parceria é reconhecida CONFORME a execução, não no recebimento (NBC TG 07).",
        "Recurso recebido vai a passivo (Recursos a Executar); migra para receita à medida que despesa correspondente é executada.",
        "Resultado da parceria fica próximo de zero — por construção.",
        "Rendimentos da conta específica devem voltar ao recurso da parceria (art. 51, §3º Lei 13.019/14).",
        "Saldo não executado ao fim de termo MROSC: devolução ao ente público (art. 52).",
        "Doação restrita não pode mudar de destinação sem autorização formal.",
      ],
      glossarioLicao: [
        ["Receita diferida", "Receita ainda não reconhecida no resultado — mantida no passivo até o evento que a libera."],
        ["Reclassificação", "Movimento que muda uma rubrica para outra (passivo → receita)."],
        ["Subvenção condicional", "Subvenção atrelada a meta futura — só vira receita quando há razoável segurança de cumprimento."],
      ],
    },

    {
      id: "m11-l03",
      titulo: "Centros de custo e rateio de despesas",
      umaLinha:
        "Cada lançamento recebe centro de custo (unidade) e projeto (parceria) em paralelo; despesas indiretas como pessoal administrativo são rateadas por critérios consistentes — geralmente % de receita.",
      porque:
        "É como se demonstra custo por unidade, gera prestação de contas por contrato e calcula gratuidade do CEBAS. Critério mal escolhido vira ressalva em auditoria.",
      fonte: "02-contabilidade/plano-de-contas/centros-de-custo-e-rateio.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <h2>Estrutura típica de centros de custo (CCs)</h2>
          <Tbl
            head={["Grupo", "Exemplos"]}
            rows={[
              ["ADMIN — Administração geral", "ADM-001 Sede; ADM-002 TI; ADM-003 RH; ADM-004 Financeiro/Contábil; ADM-005 Compras; ADM-006 Gestão de contratos"],
              ["ASSIST — Operação assistencial (por unidade)", "ASS-HOSP-001 Hospital Norte; ASS-UPA-001 UPA Centro; ASS-UBS-001 UBS Vila A; ASS-AMB-001 Ambulatório"],
              ["PROG — Programas transversais", "PRG-AB Atenção Básica; PRG-VIG Vigilância; PRG-MAT Saúde Materno-Infantil; PRG-FARM Assistência Farmacêutica"],
              ["INVEST — Investimentos / Obras", "INV-OBRAS Obras em andamento; INV-EQUIP Aquisição de equipamentos"],
            ]}
          />

          <h2>Estrutura típica de projetos / contratos</h2>
          <Tbl
            head={["Grupo", "Exemplos"]}
            rows={[
              ["PARC — Parcerias com poder público", "CG-2024-001 Contrato de Gestão; TF-2024-001 Termo de Fomento; TC-2024-001 Termo de Colaboração; CONV-2024-001 Convênio SUS"],
              ["DOA — Doações restritas", "DOA-EMP-2024-001 Doação Empresa Y; DOA-FUND-2024-001 Doação Fundação Z"],
              ["ENDW — Fundo patrimonial", "ENDW-001 Endowment principal"],
            ]}
          />

          <h2>Como cada lançamento é classificado — exemplo prático</h2>
          <Callout kind="ex" label="Médico que atua em duas unidades, financiado por dois contratos">
            <p>
              <strong>Médico</strong> com salário R$ 5.000 que atua <strong>40h na UPA Centro</strong>
              (financiada pelo contrato de gestão CG-2024-001) e <strong>20h no Ambulatório</strong>
              (financiado pelo termo de fomento TF-2024-001).
            </p>
            <p>
              <strong>Conta</strong>: 5.1.1.01.01 — Salários — Médicos <br/>
              <strong>CC</strong>: ASS-UPA-001 (4/6) e ASS-AMB-001 (2/6) — RATEIO POR HORAS <br/>
              <strong>Projeto</strong>: CG-2024-001 (4/6) e TF-2024-001 (2/6) — RATEIO POR FONTE
            </p>
          </Callout>

          <h2>Critérios de rateio recomendados</h2>
          <Tbl
            head={["Tipo de despesa", "Critério recomendado"]}
            rows={[
              ["Salários assistenciais com lotação fixa", "Lotação direta (sem rateio)"],
              ["Salários assistenciais multi-unidade", "Horas trabalhadas em cada unidade (registro de ponto + escala)"],
              ["Encargos sociais", "Mesma proporção do salário-base"],
              ["Materiais médicos", "Por unidade consumidora (RM ou requisição)"],
              ["Medicamentos", "Por unidade dispensadora (registro de farmácia)"],
              ["Energia, água, telecom", "Por unidade física consumidora (medidor próprio) ou por área (m²)"],
              ["Aluguel", "Por unidade ocupante (geralmente sem rateio)"],
              ["Despesas administrativas (folha admin, BPO, contábil, jurídico)", "% receita por contrato (mais comum) OU % pessoal vinculado OU chave fixa contratada"],
            ]}
          />

          <h2>O caso especial das despesas administrativas</h2>
          <p>
            Sede, TI corporativo, RH, contábil, BPO — não pertencem a uma unidade nem a um
            contrato específico. São <strong>rateadas entre os contratos</strong> porque cada
            contrato deve absorver sua fração.
          </p>
          <Tbl
            head={["Chave de rateio", "Lógica"]}
            rows={[
              ["% receita do contrato sobre receita total", "Mais usada — alinha custo administrativo a tamanho da operação"],
              ["% pessoal vinculado", "Alternativa quando o contrato é intensivo em pessoal"],
              ["Chave fixa contratualizada", "Quando o contrato fixa um % máximo (ex.: 'até 5% para custos administrativos')"],
              ["Custo direto identificável", "Quando há identificação direta (ex.: contábil dedicado ao contrato)"],
            ]}
          />

          <Callout kind="warn" label="Cuidado: limite por plano de trabalho">
            <p>
              Lei 13.019/2014 e seu Decreto 11.948/2024 limitam o que pode ser pago com recursos
              de termos de fomento/colaboração. Despesas administrativas só são custeáveis
              dentro do que o plano de trabalho previu, em geral com <strong>percentual-teto</strong>.
              Estourar esse teto = glosa.
            </p>
          </Callout>

          <h2>Apuração mensal por contrato</h2>
          <p>
            Ao fechar o mês, o sistema deve gerar <strong>balancete por projeto/contrato</strong>:
          </p>
          <ul>
            <li>Receitas reconhecidas (NBC TG 07, conforme execução)</li>
            <li>Despesas executadas (todas com a tag do projeto)</li>
            <li>Saldo do período</li>
            <li>Saldo acumulado a executar</li>
          </ul>
          <p>Esse balancete é a <strong>base do demonstrativo da prestação de contas</strong>.</p>

          <h2>Conexão com CEBAS</h2>
          <Callout kind="info" label="Como a separação alimenta a apuração de gratuidade">
            <p>
              Para CEBAS-saúde (mínimo 60% ao SUS — LC 187/2021), a separação por
              <strong> projeto + centro de custo</strong> permite:
            </p>
            <ul>
              <li>Identificar receitas vinculadas ao SUS (contratos de gestão, termos com gestor SUS, convênios)</li>
              <li>Identificar custos dos serviços beneficentes correspondentes</li>
              <li>Calcular % de gratuidade = custos beneficentes / custo total</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "Cada lançamento recebe centro de custo (unidade) e projeto (parceria).",
        "Critérios de rateio devem ser defensáveis e consistentes ao longo do tempo.",
        "Despesas administrativas em geral são rateadas por % de receita do contrato.",
        "Plano de trabalho costuma fixar teto de despesa administrativa — estourar = glosa.",
        "Balancete por projeto é a base do demonstrativo de prestação de contas.",
        "Separação por projeto + centro alimenta a apuração de gratuidade do CEBAS.",
      ],
      glossarioLicao: [
        ["Rateio", "Distribuição proporcional de uma despesa entre vários centros ou projetos."],
        ["Chave de rateio", "Critério usado para definir as proporções (% receita, % pessoal, área m²)."],
        ["Balancete por projeto", "Relatório com receitas e despesas filtradas por projeto/contrato."],
      ],
    },

    {
      id: "m11-l04",
      titulo: "Integração folha → contabilidade — DE-PARA de rubricas",
      umaLinha:
        "A folha gera valores; a contabilidade transforma em lançamentos. Cada rubrica (salário, encargo, retenção, provisão) tem destino definido — sem isso, balanço e folha divergem cronicamente.",
      porque:
        "É onde a ponte folha-contábil acontece. Sem o DE-PARA mecânico, há divergência crônica entre folha contabilizada e folha do eSocial — risco fiscal e auditoria.",
      fonte: "02-contabilidade/plano-de-contas/integracao-folha-contabilidade.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A folha mensal produz dezenas de números (salários, encargos, provisões, retenções).
            A contabilidade tem que transformar cada um em <strong>lançamento</strong> em conta
            específica do plano. Esse mapeamento — conhecido como <strong>DE-PARA</strong> — é
            o que garante que, ao fim do mês, o que foi pago bate com o que foi contabilizado.
          </p>

          <h2>Cinco famílias de lançamento</h2>
          <Tbl
            head={["Família", "Para onde vai"]}
            rows={[
              ["Proventos (do empregado/prestador)", "Despesa do tomador / Custo (Grupo 5 ou 6)"],
              ["Encargos patronais", "Despesa do tomador (Grupo 5 ou 6)"],
              ["Descontos (do bruto)", "Conta a recolher (passivo) ou redução do bruto"],
              ["Provisões", "Despesa + Passivo (NBC TG 25)"],
              ["Retenções na fonte", "Conta a recolher (passivo)"],
            ]}
          />

          <h2>DE-PARA — folha CLT (proventos)</h2>
          <Tbl
            head={["Rubrica", "Conta contábil"]}
            rows={[
              ["Salário-base mensal", "5.1.1.0X.XX (Salários — categoria)"],
              ["Hora extra 50% / 100%", "5.1.1.0X.XX"],
              ["Adicional noturno (CLT 73)", "5.1.1.0X.XX"],
              ["Insalubridade (CLT 192)", "5.1.1.0X.XX"],
              ["Periculosidade (CLT 193)", "5.1.1.0X.XX"],
              ["Gratificação habitual", "5.1.1.0X.XX"],
              ["13º salário (gozo)", "5.1.1.06.XX (provisão revertendo)"],
              ["Férias (gozo) + 1/3", "Provisão Férias revertendo"],
            ]}
          />

          <h2>Encargos patronais — sem CEBAS × com CEBAS</h2>
          <Tbl
            head={["Encargo", "Sem CEBAS — conta a recolher", "Com CEBAS"]}
            rows={[
              ["INSS patronal 20%", "2.1.3.01.02", "R$ 0,00 — apenas divulgação em NE"],
              ["SAT/RAT (1-3% × FAP)", "2.1.3.01.03", "R$ 0,00"],
              ["Sistema S (~5,8%)", "2.1.3.01.04", "R$ 0,00"],
              ["FGTS 8%", "2.1.3.02.01", "Continua devido"],
            ]}
          />
          <Callout kind="warn" label="Imunidade não é receita">
            <p>
              Lançamento alternativo: como a imunidade <strong>não é receita</strong> (NBC TG 07),
              não há lançamento patrimonial. A economia tributária aparece apenas pela
              <strong> ausência</strong> da despesa. Em notas explicativas (item 21 ITG 2002),
              divulga-se o valor que seria devido sem a imunidade.
            </p>
          </Callout>

          <h2>Descontos do empregado (vão para passivo a recolher)</h2>
          <Tbl
            head={["Desconto", "Conta a recolher"]}
            rows={[
              ["INSS empregado (tabela)", "2.1.3.01.01"],
              ["INSS contribuinte individual 11%", "2.1.3.01.01"],
              ["IRRF (CLT)", "2.1.3.03.01"],
              ["IRRF autônomo", "2.1.3.03.02"],
              ["ISS retido (autônomo)", "2.1.3.04.03"],
              ["Vale-transporte (até 6%)", "2.1.4.04.01"],
              ["Pensão alimentícia", "2.1.4.01.01"],
              ["Empréstimo consignado", "Passivo específico"],
              ["Mensalidade sindical (com autorização)", "2.1.4.03.01"],
            ]}
          />

          <h2>Provisões mensais (NBC TG 25)</h2>
          <Tbl
            head={["Provisão", "Conta passivo + despesa", "Frequência"]}
            rows={[
              ["Férias + 1/3 (1/12 ao mês)", "2.1.2.02.01 + 5.1.4.02.01", "Mensal"],
              ["13º salário (1/12 ao mês)", "2.1.2.02.02 + idem", "Mensal"],
              ["FGTS sobre Férias e 13º", "2.1.2.03.01/02 + idem", "Mensal"],
              ["INSS sobre Férias e 13º (zero se CEBAS)", "2.1.2.04.01/02", "Mensal"],
            ]}
          />

          <h2>Folha de RPA (autônomo PF)</h2>
          <Tbl
            head={["Operação", "Conta"]}
            rows={[
              ["Pagamento bruto autônomo", "5.1.2.0X.XX (RPA — categoria)"],
              ["INSS patronal 20% sobre RPA (Lei 8.212/91 art. 22, III)", "5.1.4.01.01 → 2.1.3.01.02"],
              ["INSS empregado 11%", "Desconto → 2.1.3.01.01"],
              ["IRRF tabela progressiva", "Desconto → 2.1.3.03.02"],
              ["ISS retido (se aplicável)", "Desconto → 2.1.3.04.03"],
            ]}
          />

          <h2>Taxa de gestão — duplo lançamento</h2>
          <Callout kind="info" label="A taxa de gestão é abate do recurso da parceria">
            <p>
              A OSC retém um percentual do pagamento ao prestador para cobrir custos administrativos.
              Vai como receita da OSC + redução do recurso da parceria:
            </p>
            <ul>
              <li><strong>D</strong> Recursos a Executar (passivo) ............. R$ X</li>
              <li><strong>C</strong> Receita de Taxa de Gestão (receita) ...... R$ X</li>
            </ul>
            <p>
              A taxa <strong>NÃO é parte do salário do prestador</strong> — é parte do recurso
              recebido pela OSC para custear a operação. Pode ser questionada em prestação de
              contas se exceder limite contratual.
            </p>
          </Callout>

          <h2>Folha de PJ — fora do fechamento clássico</h2>
          <Tbl
            head={["Operação", "Conta"]}
            rows={[
              ["Honorário PJ (NF)", "5.1.3.01.01 → 2.1.1.02.01"],
              ["IRRF retido (1,5% / 4,8%)", "2.1.3.03.03"],
              ["PIS/COFINS/CSLL retidos", "2.1.3.04.01/02"],
              ["ISS retido", "2.1.3.04.03"],
              ["INSS retido (cooperativas, etc.)", "2.1.3.05.01"],
            ]}
          />

          <h2>Cuidados didáticos finais</h2>
          <ol>
            <li><strong>Lançar imunidade como receita</strong> = erro frequente. NBC TG 07: imunidade não é receita.</li>
            <li><strong>Provisões mensais não são opcionais</strong> (NBC TG 25). Sem elas, balanço e DRE distorcem.</li>
            <li>
              <strong>Custo dos serviços beneficentes</strong> é grupo separado da despesa
              administrativa — o rateio entre os centros faz a diferença para CEBAS.
            </li>
            <li>
              <strong>Conta específica por parceria</strong> deve ser respeitada inclusive em
              tributos retidos quando o tributo é proveniente daquela parceria.
            </li>
            <li>
              <strong>Taxa de gestão</strong> = receita da OSC + redução do recurso da parceria
              (duplo lançamento).
            </li>
          </ol>
        </>
      ),
      recap: [
        "Folha gera valores; contabilidade transforma em lançamentos via DE-PARA.",
        "Quatro famílias: proventos, encargos patronais, descontos, provisões/retenções.",
        "Encargos patronais: zero se CEBAS (INSS, SAT/RAT, Sistema S); FGTS sempre.",
        "Provisões mensais (NBC TG 25): férias, 13º, FGTS sobre eles, INSS sobre eles (zero CEBAS).",
        "Taxa de gestão = receita OSC + redução recurso da parceria (duplo lançamento).",
        "Imunidade não é receita — apenas ausência de despesa, divulgada em NE.",
      ],
      glossarioLicao: [
        ["DE-PARA", "Mapeamento entre rubrica da folha e conta contábil."],
        ["Taxa de gestão", "Percentual retido pela OSC sobre o pagamento ao prestador para custear administração."],
        ["Razonete", "Representação simplificada de débito e crédito de uma conta."],
      ],
    },
  ],
};
