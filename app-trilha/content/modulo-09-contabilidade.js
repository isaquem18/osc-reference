/* MÓDULO 9 — Contabilidade: por que a OSC contabiliza diferente
   Fontes:
   - 02-contabilidade/normas-cfc/itg-2002-r1.md
   - 02-contabilidade/normas-cfc/nbc-tg-07-subvencao.md */

const MODULO_09 = {
  id: "m09",
  numero: 9,
  icone: "📒",
  titulo: "Contabilidade — por que OSC é diferente",
  licoes: [
    {
      id: "m09-l01",
      titulo: "ITG 2002 — a norma central do terceiro setor",
      umaLinha:
        "A ITG 2002 (R1) é a interpretação técnica do CFC que adapta a contabilidade brasileira para entidades sem finalidade de lucros — muda nomenclatura, segrega recursos com restrição e exige notas explicativas próprias.",
      porque:
        "É a norma que define como tudo deve ser feito. Sem entender ela, qualquer outra norma técnica fica solta. É a 'constituição contábil' do terceiro setor.",
      fonte: "02-contabilidade/normas-cfc/itg-2002-r1.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>ITG 2002 (R1)</strong> — Interpretação Técnica Geral nº 2002, na versão R1
            — é a norma do CFC (Conselho Federal de Contabilidade) que estabelece os critérios
            específicos para <strong>entidades sem finalidade de lucros</strong>.
          </p>
          <p>
            Origem: Resolução CFC nº 1.409/2012 (vigência a partir de 01/01/2012). A primeira
            revisão (R1) foi publicada em 21/08/2015. Em <strong>dezembro de 2024</strong>, a
            <strong> NBC RES nº 29/2024</strong> alterou os itens 2 e 3, com aplicação obrigatória
            para exercícios iniciados a partir de <strong>01/01/2025</strong>.
          </p>

          <h2>O que mudou em 2024 (NBC RES 29/2024)</h2>
          <Callout kind="info" label="Alteração relevante para o nicho saúde">
            <p>
              O <strong>item 2</strong> passou a reconhecer expressamente como entidades sem
              finalidade de lucros: <strong>associação, fundação de direito privado, organização
              social, organização religiosa e sindicato</strong>.
            </p>
            <p>
              Isso é importante para o nicho OSC-saúde porque consolida a aplicação da ITG 2002
              às <strong>Organizações Sociais (OS)</strong> da Lei 9.637/1998 — que antes da
              revisão tinham espaço para discussão sobre o enquadramento.
            </p>
          </Callout>

          <h2>Terminologia adaptada — primeira coisa a aprender</h2>
          <Tbl
            head={["Conceito de empresa comum", "Equivalente em entidade sem fins lucrativos"]}
            rows={[
              ["Lucro", "Superávit"],
              ["Prejuízo", "Déficit"],
              ["Capital social", "(Não aplicável — Patrimônio Social)"],
              ["Lucros acumulados", "Superávits/déficits acumulados"],
            ]}
          />
          <Callout kind="info" label="Não é só palavra">
            <p>
              A mudança de "lucro/prejuízo" para "superávit/déficit" não é estética — reflete a
              natureza da entidade. Toda a contabilidade da OSC vai usar esse vocabulário.
            </p>
          </Callout>

          <h2>O conceito de recursos com restrição</h2>
          <p>
            A ITG 2002 exige <strong>segregação patrimonial</strong> dos recursos:
          </p>
          <Tbl
            head={["Tipo", "O que é"]}
            rows={[
              ["Sem restrição", "Disponíveis para qualquer finalidade da entidade"],
              ["Com restrição temporária", "Vinculados a finalidade específica até a execução"],
              ["Com restrição permanente", "Vinculados a fundo patrimonial intocável (raro em OSC-saúde)"],
            ]}
          />
          <Callout kind="warn" label="Por que isso importa">
            <p>
              Recurso de uma parceria com o município é um exemplo clássico de recurso
              <strong> com restrição temporária</strong>: só pode ser usado para o que está no
              plano de trabalho, e até a execução acabar. Misturar com recurso sem restrição
              distorce o balanço e gera glosa.
            </p>
          </Callout>

          <h2>Subvenções e assistência governamental</h2>
          <p>
            O tratamento segue a NBC TG 07 (próxima lição), mas a ITG 2002 já dá as diretrizes:
          </p>
          <ul>
            <li>Subvenções <strong>concedidas em caráter individual</strong> (mediante requerimento) — reconhecidas como receita conforme execução</li>
            <li>Subvenções <strong>gerais</strong> a todas as entidades sem fins lucrativos — não reconhecidas como receita</li>
            <li>
              <strong>Imunidades tributárias NÃO se enquadram no conceito de subvenção</strong> —
              não devem ser registradas como receita no resultado
            </li>
          </ul>

          <Callout kind="danger" label="Erro frequente">
            <p>
              Achar que "deixei de pagar 20% de cota patronal por causa do CEBAS, então vou
              registrar isso como receita" é <strong>errado</strong>. A imunidade não é receita —
              é mera não incidência tributária. Vai apenas em nota explicativa, com o valor do
              tributo que seria devido.
            </p>
          </Callout>

          <h2>Trabalho voluntário (item 19)</h2>
          <p>
            A entidade deve <strong>valorizar e contabilizar</strong> o trabalho voluntário
            recebido, com base no <strong>valor justo dos serviços</strong>, como <strong>receita
            e despesa correspondente</strong> (efeito neutro no resultado), com divulgação em
            nota explicativa.
          </p>

          <h2>As demonstrações que a OSC tem que apresentar</h2>
          <ol>
            <li>Balanço Patrimonial</li>
            <li>Demonstração do Resultado (com superávit/déficit)</li>
            <li>Demonstração das Mutações do Patrimônio Líquido (DMPL)</li>
            <li>Demonstração dos Fluxos de Caixa (DFC)</li>
            <li>Notas Explicativas — extensas e padronizadas</li>
          </ol>

          <h2>Notas explicativas — o que tem que estar lá</h2>
          <p>
            A ITG 2002 (itens 20-27) detalha o conteúdo mínimo. Em essência:
          </p>
          <ul>
            <li>Contexto operacional, atividades, áreas de atuação</li>
            <li>Critérios de apuração de receitas e despesas, especialmente com gratuidade</li>
            <li>Subvenções, contribuições e doações recebidas (origem e aplicação)</li>
            <li>Recursos com restrição (separados por tipo)</li>
            <li>Imunidades e isenções usufruídas</li>
            <li>Trabalho voluntário recebido (com valor justo)</li>
            <li>Detalhamento do <strong>custo dos serviços beneficentes</strong> (saúde, educação, assistência social)</li>
          </ul>
        </>
      ),
      recap: [
        "ITG 2002 (R1) é a norma central da contabilidade do terceiro setor — Resolução CFC 1.409/2012.",
        "NBC RES 29/2024 incluiu OS, organização religiosa e sindicato entre as entidades reconhecidas — vigência 01/01/2025.",
        "Lucro/prejuízo → Superávit/Déficit; Patrimônio Líquido → Patrimônio Social.",
        "Recursos têm 3 categorias: sem restrição, com restrição temporária, com restrição permanente.",
        "Imunidade tributária NÃO é receita — vai em nota explicativa.",
        "Trabalho voluntário (item 19) deve ser mensurado e divulgado pelo valor justo.",
        "Demonstrações obrigatórias: BP, DRE, DMPL, DFC, Notas Explicativas detalhadas.",
      ],
      glossarioLicao: [
        ["ITG 2002 (R1)", "Interpretação Técnica Geral nº 2002 (R1) — norma central do CFC para entidades sem fins lucrativos."],
        ["NBC RES", "Resolução do Conselho Federal de Contabilidade que altera ou estabelece NBCs."],
        ["Patrimônio Social", "Substituto do 'Patrimônio Líquido' em entidade sem fins lucrativos."],
        ["Recurso com restrição", "Recurso vinculado a uma finalidade específica até a execução."],
        ["Custo dos serviços beneficentes", "Despesas diretas dos serviços assistenciais — base para comprovar gratuidade."],
      ],
    },

    {
      id: "m09-l02",
      titulo: "NBC TG 07 — como contabilizar subvenções e repasses públicos",
      umaLinha:
        "A NBC TG 07 (R2) define que subvenções (incluindo repasses de parcerias) são reconhecidas como receita CONFORME a execução das despesas — não no momento do recebimento.",
      porque:
        "É o que torna possível ler corretamente a DRE de uma OSC. Sem isso, parece que a entidade tem 'lucro' enorme em meses de repasse e 'prejuízo' em meses sem repasse.",
      fonte: "02-contabilidade/normas-cfc/nbc-tg-07-subvencao.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>NBC TG 07 (R2)</strong> — equivalente ao CPC 07 (R1) — estabelece o
            tratamento contábil para <strong>subvenção governamental</strong> e a divulgação de
            outras formas de assistência governamental.
          </p>

          <h2>Conceitos centrais</h2>
          <Tbl
            head={["Termo", "Definição"]}
            rows={[
              ["Subvenção governamental", "Assistência (monetária ou não) condicionada a cumprimento de obrigações pela entidade"],
              ["Assistência governamental", "Ação do governo destinada a benefício econômico específico para entidade ou grupo"],
              ["Subvenção relacionada a ativos", "Concedida com a condição de adquirir, construir ou outra forma obter ativo de longo prazo"],
              ["Subvenção relacionada à renda", "Demais subvenções não relacionadas a ativos"],
            ]}
          />

          <h2>O princípio fundamental — competência e confronto</h2>
          <Callout kind="info" label="O que a norma exige">
            <p>
              A subvenção deve ser reconhecida <strong>como receita</strong>, sistematicamente,
              <strong> nos períodos em que a entidade reconhecer as despesas correlatas</strong>
              que a subvenção pretende compensar.
            </p>
            <p>
              Em outras palavras: o repasse <strong>não é receita do mês em que entra na conta</strong>.
              É receita do mês em que a despesa correspondente é executada.
            </p>
          </Callout>

          <h2>Como isso aparece no balanço</h2>
          <p>
            O recurso recebido e ainda não executado fica como <strong>passivo (receita
            diferida)</strong> ou como <strong>conta redutora do ativo</strong>, dependendo
            da modalidade.
          </p>

          <Tbl
            head={["Modalidade", "Apresentação no Balanço"]}
            rows={[
              ["Subvenção relacionada a ativos", "Conta redutora do valor contábil do ativo, OU receita diferida no passivo"],
              ["Subvenção relacionada à renda", "Receita no resultado, OU dedução da despesa relacionada"],
            ]}
          />

          <h2>Conexão com a ITG 2002</h2>
          <p>
            A ITG 2002 (R1) faz <strong>expressa referência</strong> à NBC TG 07. Para OSCs:
          </p>
          <ul>
            <li>Subvenções <strong>individuais</strong> (mediante requerimento) → reconhecidas como receita conforme execução</li>
            <li>Subvenções <strong>gerais</strong> a todas as entidades sem fins lucrativos → não são reconhecidas como receita</li>
            <li>
              <strong>Imunidades tributárias NÃO se enquadram</strong> no conceito de subvenção —
              não devem ser registradas como receita no resultado
            </li>
          </ul>

          <h2>Aplicação prática em OSC-saúde</h2>
          <Tbl
            head={["Situação", "Tratamento"]}
            rows={[
              ["Repasses de termo de fomento, colaboração ou contrato de gestão", "Tratados como subvenção governamental"],
              ["Reconhecimento da receita", "Conforme execução do plano de trabalho — não no recebimento"],
              ["Saldo não executado", "Permanece como receita diferida no passivo"],
              ["Aporte para aquisição de bens", "Subvenção relacionada a ativos"],
              ["Cessão de pessoal ou outra assistência não monetária", "Divulgação em notas explicativas"],
            ]}
          />

          <Callout kind="ex" label="Exemplo numérico simples">
            <p>
              <strong>Janeiro</strong>: a OSC recebe R$ 100 mil de repasse de uma parceria.
              Executou R$ 30 mil em despesas previstas no plano.
            </p>
            <ul>
              <li>Receita reconhecida na DRE: <strong>R$ 30 mil</strong></li>
              <li>Saldo no passivo (recursos a executar): <strong>R$ 70 mil</strong></li>
            </ul>
            <p>
              Resultado do mês não fica artificialmente positivo só porque entrou dinheiro novo.
            </p>
          </Callout>

          <h2>Riscos comuns</h2>
          <ul>
            <li>Reconhecer toda a subvenção no recebimento → infla receita, distorce resultado</li>
            <li>Imunidade tributária registrada como receita → erro frequente</li>
            <li>Ausência de receita diferida para parcelas não executadas → subestima passivo</li>
            <li>Subvenção não monetária sem mensuração ao valor justo → demonstrações pouco fiéis</li>
            <li>Falta de divulgação em notas explicativas das condições atreladas à subvenção</li>
          </ul>
        </>
      ),
      recap: [
        "NBC TG 07 (R2) trata de subvenção e assistência governamentais — equivalente ao CPC 07.",
        "Princípio: receita reconhecida CONFORME a execução das despesas (regime de competência + confronto).",
        "Recurso recebido e não executado fica em receita diferida no passivo.",
        "ITG 2002 remete expressamente à NBC TG 07 para OSCs.",
        "Imunidade tributária NÃO é subvenção — não vai a resultado.",
      ],
      glossarioLicao: [
        ["NBC TG 07", "Norma do CFC sobre subvenção e assistência governamentais."],
        ["Subvenção governamental", "Recurso público condicionado a execução de algo pela entidade."],
        ["Receita diferida", "Receita ainda não reconhecida no resultado — fica no passivo."],
        ["Regime de competência", "Reconhecer fato no período em que ocorre, não quando há entrada/saída de dinheiro."],
      ],
    },
  ],
};
