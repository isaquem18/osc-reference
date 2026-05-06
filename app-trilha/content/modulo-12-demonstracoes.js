/* MÓDULO 12 — Demonstrações contábeis
   Fontes:
   - 02-contabilidade/demonstracoes/balanco-patrimonial.md
   - 02-contabilidade/demonstracoes/dre-superavit-deficit.md
   - 02-contabilidade/demonstracoes/dmpl.md
   - 02-contabilidade/demonstracoes/dfc.md
   - 02-contabilidade/demonstracoes/notas-explicativas.md */

const MODULO_12 = {
  id: "m12",
  numero: 12,
  icone: "📊",
  titulo: "Demonstrações contábeis",
  licoes: [
    {
      id: "m12-l01",
      titulo: "Balanço Patrimonial — a fotografia",
      umaLinha:
        "O Balanço Patrimonial mostra ativos, passivos e Patrimônio Social em data específica — em OSC, com subcontas para conta específica por parceria, recursos a executar e PS com restrição.",
      porque:
        "É a fotografia da posição financeira. Sem entender o que cada bloco diz, qualquer outra demonstração fica solta. É também a peça que auditor e órgãos olham primeiro.",
      fonte: "02-contabilidade/demonstracoes/balanco-patrimonial.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            O <strong>Balanço Patrimonial (BP)</strong> mostra, em uma data específica (geralmente
            31/12), três blocos: <strong>Ativo</strong> (o que a OSC tem), <strong>Passivo</strong>
            (o que ela deve), e <strong>Patrimônio Social</strong> (a diferença).
          </p>

          <h2>Estrutura geral</h2>
          <Tbl
            head={["Bloco", "Conteúdo"]}
            rows={[
              ["ATIVO CIRCULANTE", "Caixa, contas a receber, estoques, outros realizáveis em até 12 meses"],
              ["ATIVO NÃO CIRCULANTE", "Realizável a longo prazo, investimentos, imobilizado, intangível"],
              ["PASSIVO CIRCULANTE", "Fornecedores, obrigações trabalhistas, tributárias, sociais, provisões, recursos a executar (até 12 meses)"],
              ["PASSIVO NÃO CIRCULANTE", "Obrigações com vencimento superior a 12 meses"],
              ["PATRIMÔNIO SOCIAL", "PS Inicial, reservas, recursos com restrição, superávits acumulados"],
            ]}
          />

          <h2>O que muda em OSC (vs. empresa comum)</h2>
          <Tbl
            head={["Aspecto", "Empresa", "OSC (ITG 2002)"]}
            rows={[
              ["Patrimônio Líquido", "Capital social, lucros acumulados", "Patrimônio Social, superávits acumulados"],
              ["Lucro/prejuízo do exercício", "Lucro/Prejuízo do Exercício", "Superávit/Déficit do Exercício"],
              ["Recursos com finalidade", "(geralmente não há)", "Subcontas no PS por tipo de restrição"],
            ]}
          />

          <h2>Pontos críticos do BP de OSC-saúde</h2>

          <h3>1. Caixas vinculados a parcerias</h3>
          <p>
            Cada parceria tem sua conta bancária específica (Lei 13.019/2014 art. 51). No BP,
            aparecem como subcontas dentro de "Bancos". Sua existência <strong>comprova</strong>
            a segregação contábil.
          </p>
          <Callout kind="ex" label="Exemplo de subcontas">
            <ul>
              <li>1.1.1.02.01 — Bancos — Conta Movimento Geral</li>
              <li>1.1.1.02.02 — Bancos — Conta Específica CG-2024-001</li>
              <li>1.1.1.02.03 — Bancos — Conta Específica TF-2024-001</li>
            </ul>
          </Callout>

          <h3>2. Recursos de parcerias a executar (passivo circulante)</h3>
          <Callout kind="info" label="O passivo que parece estranho">
            <p>
              Esta linha do passivo aparece como "Recursos de Contrato de Gestão a Executar"
              ou "Recursos de Termo de Fomento a Executar". É o reconhecimento, conforme
              <strong> NBC TG 07</strong>, de que o dinheiro recebido <strong>ainda não é receita</strong>
              da OSC — só vai virar receita conforme as despesas correspondentes forem
              executadas.
            </p>
            <p>
              Saldo na conta bancária específica + saldo aplicado correspondente = saldo a
              executar no passivo. Pequenas divergências entre saldo bancário e saldo a executar
              geram pendências em fiscalização.
            </p>
          </Callout>

          <h3>3. Provisões trabalhistas — sempre presentes</h3>
          <p>
            Férias, 13º, FGTS sobre eles, INSS sobre eles (zero se CEBAS). Devem ser
            <strong> atualizadas mensalmente</strong> pelo regime de competência (NBC TG 25).
          </p>

          <h3>4. Provisões para contingências trabalhistas</h3>
          <p>
            Em ambiente de risco trabalhista (pejotização médica, voluntariado descaracterizado,
            terceirização), provisões para contingências são <strong>frequentes e materiais</strong>.
            Avaliação periódica pelo advogado é essencial.
          </p>

          <h3>5. Imobilizado — segregar bens próprios × bens em cessão</h3>
          <Callout kind="danger" label="Erro frequente">
            <p>
              Bens <strong>cedidos pelo poder público</strong> (hospital cedido, equipamento
              cedido) <strong>NÃO vão ao imobilizado</strong>. Apenas bens com controle
              econômico real da OSC. Divulgação obrigatória dos cedidos em notas explicativas.
            </p>
          </Callout>

          <h3>6. Patrimônio Social com restrição</h3>
          <p>
            Doações com finalidade específica que ainda não foram executadas, e fundos
            patrimoniais (endowment), aparecem em subcontas próprias do PS — segregação
            obrigatória pela ITG 2002.
          </p>

          <h2>Verificações de consistência (antes do fechamento)</h2>
          <Tbl
            head={["Verificação", "Conteúdo"]}
            rows={[
              ["Equação patrimonial", "Ativo = Passivo + PS — sempre"],
              ["Conta bancária específica × Recursos a Executar", "Saldos próximos (com diferença explicável: rendimentos, despesas em trânsito)"],
              ["Provisões trabalhistas × período aquisitivo", "Coerência entre folha e provisão"],
              ["Estoques × inventário físico", "Diferença dentro de tolerância"],
              ["Imobilizado × inventário patrimonial", "Idem"],
              ["Depreciação × política", "Coerente com vida útil definida"],
              ["Contas a Receber × idade", "Provisão para perdas adequada"],
              ["Patrimônio Social × DMPL", "Coerência entre saldo do BP e movimento da DMPL"],
            ]}
          />
        </>
      ),
      recap: [
        "BP = fotografia da posição patrimonial em data específica.",
        "Patrimônio Líquido → Patrimônio Social; Lucro → Superávit (ITG 2002).",
        "Conta bancária específica por parceria (Lei 13.019/2014 art. 51) aparece como subconta.",
        "Recursos a executar = passivo circulante (NBC TG 07).",
        "Provisões trabalhistas mensais; provisões de contingências quando há risco material.",
        "Bens cedidos pelo poder público NÃO vão ao imobilizado — só nota explicativa.",
        "Equação: Ativo = Passivo + PS, sempre.",
      ],
      glossarioLicao: [
        ["Balanço Patrimonial", "Demonstração da posição patrimonial em data específica."],
        ["Ativo circulante", "Bens e direitos realizáveis em até 12 meses."],
        ["Passivo circulante", "Obrigações com vencimento em até 12 meses."],
        ["Equação patrimonial", "Ativo = Passivo + Patrimônio Social — princípio básico."],
      ],
    },

    {
      id: "m12-l02",
      titulo: "DRE — receitas, custos, despesas e o superávit",
      umaLinha:
        "A DRE de uma OSC apresenta receitas (separadas por restrição), custo dos serviços beneficentes (item 8 ITG 2002), despesas operacionais — e o resultado é superávit/déficit, próximo de zero por construção em parcerias.",
      porque:
        "É a peça que mostra o fluxo do exercício. Saber lê-la corretamente evita conclusões erradas (como achar que a OSC tem 'lucro alto' quando na verdade tem só recursos vinculados executando).",
      fonte: "02-contabilidade/demonstracoes/dre-superavit-deficit.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Demonstração do Resultado do Exercício (DRE)</strong> apresenta as
            receitas, custos e despesas de um período (geralmente um ano), chegando ao
            <strong> Superávit (ou Déficit) do Exercício</strong> — substituto do "Lucro/Prejuízo"
            em entidade sem fins lucrativos (ITG 2002 R1, item 9).
          </p>

          <h2>Adaptações da ITG 2002 à DRE</h2>
          <Tbl
            head={["Aspecto", "Empresa", "OSC (ITG 2002)"]}
            rows={[
              ["Resultado", "Lucro/Prejuízo do Exercício", "Superávit/Déficit do Exercício"],
              ["Receitas", "'Receita Operacional Líquida'", "Receita com segregação por restrição"],
              ["Custos", "Custo dos Produtos Vendidos / Serviços Prestados", "Custo dos serviços beneficentes (item 8 ITG 2002)"],
              ["Tributos", "IR e CSLL sobre lucro", "Em geral imune (CF art. 150 VI 'c'); manter linha para casos pontuais"],
            ]}
          />

          <h2>Modelo recomendado — segregação por restrição</h2>
          <p>
            Para OSCs com múltiplas parcerias, é recomendável segregar receitas e custos por tipo
            de restrição, deixando claro o que veio com e sem destinação específica:
          </p>
          <Tbl
            head={["Bloco", "Conteúdo"]}
            rows={[
              ["Receitas Sem Restrição", "Doações livres, eventos, mensalidades, outras"],
              ["Receitas com Recursos de Parcerias Públicas (NBC TG 07 — conforme execução)", "Contrato de Gestão, Termo de Fomento, Termo de Colaboração, Convênios SUS"],
              ["Receitas com Restrição Temporária", "Doações vinculadas (PJ e PF)"],
              ["Outras Receitas", "Trabalho voluntário recebido, recuperação de despesas"],
              ["Custo dos Serviços Beneficentes", "Pessoal assistencial, materiais e medicamentos, terceirizados, depreciação assistencial"],
              ["Despesas Operacionais", "Administrativas, tributárias, financeiras, despesa de trabalho voluntário"],
              ["Receitas Financeiras", "Rendimentos de aplicação, descontos"],
              ["Outros Resultados", "Itens não recorrentes"],
              ["Superávit (Déficit) do Exercício", "Linha final"],
            ]}
          />

          <h2>O resultado próximo de zero por parceria</h2>
          <Callout kind="info" label="Por construção, não por erro">
            <p>
              Em parcerias, o desenho normal é que <strong>receita ≈ despesa correspondente</strong>
              — gera resultado zero ou próximo de zero <strong>por contrato</strong>. O superávit
              acumulado da OSC vem de:
            </p>
            <ul>
              <li>Receitas sem restrição (doações livres, eventos)</li>
              <li>Eventuais sobras de execução</li>
              <li>Receitas financeiras de aplicação dos recursos</li>
            </ul>
          </Callout>

          <h2>Tratamento de itens especiais</h2>

          <h3>Trabalho voluntário (item 19 ITG 2002)</h3>
          <p>
            Aparece como <strong>receita</strong> ("Trabalho Voluntário Recebido") e
            <strong> despesa correspondente</strong> ("Despesa de Trabalho Voluntário"). Efeito
            líquido: zero. Mas a divulgação evidencia o valor mobilizado.
          </p>

          <h3>Imunidade tributária — não vai à DRE como receita</h3>
          <Callout kind="danger" label="Erro recorrente">
            <p>
              ITG 2002 + NBC TG 07 são expressas: <strong>imunidade não é subvenção, não vai à
              DRE</strong>. O efeito é apenas a <strong>ausência</strong> da despesa tributária
              correspondente. Em notas explicativas, divulga-se o valor do tributo que seria
              devido sem a imunidade.
            </p>
          </Callout>

          <h3>Subvenção condicional</h3>
          <p>
            Subvenção condicionada ao cumprimento de meta futura: reconhecer como receita
            apenas quando há razoável segurança de que a condição será cumprida (NBC TG 07).
          </p>

          <h3>Reconhecimento conforme execução</h3>
          <p>
            Recursos de parcerias públicas <strong>não</strong> são reconhecidos integralmente
            no recebimento. A receita aparece na DRE conforme as despesas correspondentes vão
            sendo executadas. Saldo não executado fica no <strong>passivo</strong>.
          </p>

          <h2>A apuração de gratuidade do CEBAS</h2>
          <Callout kind="info" label="Como se calcula a partir da DRE">
            <p>
              <strong>% Gratuidade</strong> = Custo dos serviços beneficentes vinculados ao SUS
              ÷ Custo total dos serviços de saúde prestados.
            </p>
            <p>
              A LC 187/2021 e o Decreto 11.791/2023 exigem mínimo <strong>60%</strong> para
              CEBAS-saúde (regra geral). A separação por centro de custo + projeto torna esse
              cálculo viável.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "DRE em OSC: substitui 'Lucro/Prejuízo' por 'Superávit/Déficit do Exercício'.",
        "Custo dos serviços beneficentes (item 8 ITG 2002) é linha própria — separa do administrativo.",
        "Resultado de parceria fica próximo de zero por construção (NBC TG 07).",
        "Trabalho voluntário: receita = despesa correspondente, efeito líquido zero.",
        "Imunidade NÃO é receita — apenas ausência de despesa, divulgada em NE.",
        "% Gratuidade CEBAS = custo beneficente vinculado SUS / custo total dos serviços.",
      ],
      glossarioLicao: [
        ["DRE", "Demonstração do Resultado do Exercício."],
        ["Custo dos serviços beneficentes", "Custos diretos da atividade-fim assistencial — separados de despesa administrativa."],
        ["Subvenção condicional", "Subvenção atrelada a meta futura — só vira receita com razoável segurança."],
      ],
    },

    {
      id: "m12-l03",
      titulo: "DMPL — como o Patrimônio Social se mexeu no ano",
      umaLinha:
        "A DMPL mostra, em formato matricial, como cada componente do PS (PS Inicial, reservas, recursos com restrição, superávits acumulados) variou no exercício.",
      porque:
        "É a única demonstração que evidencia o movimento entre fundos. Saldo final tem que bater com o BP — divergência é problema de auditoria imediato.",
      fonte: "02-contabilidade/demonstracoes/dmpl.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>DMPL — Demonstração das Mutações do Patrimônio Social</strong> (em OSC,
            "Patrimônio Social", embora a sigla "DMPL" siga difundida) mostra as variações em
            cada componente do PS durante o exercício. É demonstração obrigatória pela NBC TG 26
            e particularmente importante em OSCs porque o PS é segmentado por tipo de restrição.
          </p>

          <h2>Formato matricial</h2>
          <p>
            A DMPL é apresentada em formato de tabela: <strong>linhas</strong> são os
            <strong> eventos</strong> do exercício; <strong>colunas</strong> são os
            <strong> componentes</strong> do Patrimônio Social.
          </p>

          <h3>Componentes típicos (colunas)</h3>
          <Tbl
            head={["Coluna", "Conteúdo"]}
            rows={[
              ["Patrimônio Social Inicial", "Capital de constituição da entidade"],
              ["Reservas Estatutárias", "Reservas com finalidade específica conforme estatuto"],
              ["Recursos com Restrição Temporária", "Saldos de doações vinculadas e fundos com vencimento"],
              ["Recursos com Restrição Permanente", "Fundo patrimonial (endowment), quando houver"],
              ["Superávits/Déficits Acumulados", "Saldo de superávits de exercícios anteriores"],
              ["Total", "Soma das colunas"],
            ]}
          />

          <h3>Eventos típicos (linhas)</h3>
          <ul>
            <li>Saldos em 01/01/AAAA</li>
            <li>Ajustes de exercícios anteriores</li>
            <li>Recebimento de doações vinculadas (aumento em "Restrição Temporária")</li>
            <li>Execução de doações vinculadas (redução em "Restrição Temporária")</li>
            <li>Aporte ao Fundo Patrimonial (aumento em "Restrição Permanente")</li>
            <li>Superávit/Déficit do Exercício (lançamento em "Superávits Acumulados")</li>
            <li>Reclassificações (entre colunas)</li>
            <li>Saldos em 31/12/AAAA</li>
          </ul>

          <h2>Exemplo de DMPL — OSC-saúde</h2>
          <Tbl
            head={["Eventos", "PS Inicial", "Reservas", "Restrição Temp.", "Superávits Acumul.", "Total"]}
            rows={[
              ["Saldos em 01/01/2026", "800.000", "200.000", "280.000", "830.000", "2.110.000"],
              ["Ajustes de exercícios anteriores", "—", "—", "—", "(10.000)", "(10.000)"],
              ["Recebimento de doações vinculadas", "—", "—", "150.000", "—", "150.000"],
              ["Execução de doações vinculadas", "—", "—", "(40.000)", "—", "(40.000)"],
              ["Constituição de reserva", "—", "50.000", "—", "(50.000)", "—"],
              ["Superávit do exercício", "—", "—", "—", "170.000", "170.000"],
              ["Saldos em 31/12/2026", "800.000", "250.000", "390.000", "940.000", "2.380.000"],
            ]}
          />
          <Callout kind="info" label="Valores ilustrativos">
            <p>
              A DMPL real apresenta também o ano anterior em coluna separada. Reapresentação
              retrospectiva é necessária quando há mudança de política contábil ou correção de
              erro relevante.
            </p>
          </Callout>

          <h2>O que a DMPL responde</h2>
          <Tbl
            head={["Pergunta", "Onde olhar"]}
            rows={[
              ["Quanto entrou de doações vinculadas no ano?", "Linha 'Recebimento de doações vinculadas' — coluna Restrição Temp."],
              ["Quanto foi executado?", "Linha 'Execução de doações vinculadas'"],
              ["Qual foi o resultado do exercício?", "Linha 'Superávit do exercício'"],
              ["Qual a posição final por tipo de fundo?", "Linha 'Saldos em 31/12'"],
              ["Houve correção de exercícios anteriores?", "Linha 'Ajustes de exercícios anteriores'"],
            ]}
          />

          <h2>Eventos especiais</h2>

          <h3>Mudança de política contábil</h3>
          <p>
            Reapresentação retrospectiva: o saldo inicial do PS é ajustado como se a nova
            política sempre tivesse sido aplicada (NBC TG 23).
          </p>

          <h3>Liberação de restrição</h3>
          <p>
            Se uma doação restrita é integralmente executada conforme a finalidade, o saldo
            migra de "Restrição Temporária" para zero — não vai automaticamente para "Sem
            Restrição". Já foi reconhecido como receita na DRE quando da execução.
          </p>

          <h3>Reclassificação entre fundos</h3>
          <p>
            Ocorre por <strong>deliberação estatutária</strong> ou alteração da finalidade (com
            aprovação do doador, no caso de doação restrita). Aparece como movimento entre
            colunas, sem impacto no total.
          </p>

          <h3>Aporte ao Fundo Patrimonial (endowment)</h3>
          <p>
            Movimento direto de "Sem Restrição" para "Restrição Permanente". Quando a OSC
            decide capitalizar parte do superávit em fundo perpétuo:
          </p>
          <Callout kind="ex" label="Razonete">
            <p><strong>D</strong> Superávits Acumulados (saída de "Sem Restrição")</p>
            <p><strong>C</strong> Recursos com Restrição Permanente (entrada em "Endowment")</p>
          </Callout>

          <Callout kind="warn" label="A regra fundamental">
            <p>
              <strong>Saldos finais da DMPL = saldos do BP</strong>. Sempre. Divergência
              é problema de auditoria imediato.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "DMPL = como cada componente do PS variou no exercício.",
        "Formato matricial: linhas = eventos, colunas = componentes (PS Inicial, Reservas, Restrição Temp., Superávits Acumul.).",
        "Saldos finais da DMPL DEVEM bater com saldos do PS no BP.",
        "Mudança de política contábil exige reapresentação retrospectiva (NBC TG 23).",
        "Aporte a endowment = movimento direto entre colunas, sem impacto no total.",
      ],
      glossarioLicao: [
        ["DMPL", "Demonstração das Mutações do Patrimônio Social (Líquido)."],
        ["Endowment", "Fundo patrimonial — valor capitalizado, com restrição permanente; usa-se apenas rendimentos."],
        ["Reapresentação retrospectiva", "Apresentar saldos como se a nova política sempre tivesse sido aplicada."],
      ],
    },

    {
      id: "m12-l04",
      titulo: "DFC — entradas e saídas de caixa por atividade",
      umaLinha:
        "A DFC mostra as entradas e saídas de caixa em três blocos: operacionais, investimento e financiamento — método direto (mais didático para OSC) ou indireto (parte do superávit).",
      porque:
        "É a peça que liga regime de competência (DRE) à realidade de caixa. Mostra a saúde de tesouraria e ajuda a antecipar desencaixes.",
      fonte: "02-contabilidade/demonstracoes/dfc.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Demonstração dos Fluxos de Caixa (DFC)</strong> evidencia as entradas e
            saídas de caixa e equivalentes durante o período, agrupadas por <strong>três
            atividades</strong>:
          </p>
          <ol>
            <li><strong>Operacionais</strong> — fluxos relacionados à atividade-fim</li>
            <li><strong>Investimento</strong> — aquisição/alienação de ativos não circulantes</li>
            <li><strong>Financiamento</strong> — captação/amortização de recursos de longo prazo</li>
          </ol>
          <p>
            É demonstração <strong>obrigatória</strong> (NBC TG 26) e regulada pela
            <strong> NBC TG 03</strong>, equivalente ao CPC 03 e ao IAS 7.
          </p>

          <h2>Dois métodos admitidos</h2>

          <h3>Método Direto</h3>
          <p>Apresenta as principais classes de recebimentos e pagamentos brutos:</p>
          <Tbl
            head={["Atividade", "Linhas típicas"]}
            rows={[
              ["Operacionais (recebimentos)", "Recebimentos de parcerias, doações, convênios, receitas financeiras"],
              ["Operacionais (pagamentos)", "Pagamentos a fornecedores, salários, encargos, tributos, despesas"],
              ["Investimento", "Aquisição/alienação de imobilizado e intangível"],
              ["Financiamento", "Captação/amortização de empréstimos"],
            ]}
          />
          <Callout kind="info" label="Para OSC, o direto é mais didático">
            <p>
              Tende a ser mais didático e útil para prestação de contas (mostra explicitamente os
              recebimentos por parceria). Mas exige sistema de classificação dos recebimentos/pagamentos
              por natureza, geralmente possível em ERPs maduros.
            </p>
          </Callout>

          <h3>Método Indireto</h3>
          <p>
            Parte do <strong>Superávit/Déficit do Exercício</strong> e ajusta itens não-caixa
            (depreciação, provisões) e variações nas contas operacionais (estoques, fornecedores):
          </p>
          <Tbl
            head={["Bloco", "Conteúdo"]}
            rows={[
              ["Superávit/Déficit", "Ponto de partida"],
              ["(+/-) Itens não-caixa", "Depreciação, amortização, provisões constituídas/revertidas"],
              ["(+/-) Variações em ativos/passivos", "Contas a receber, estoques, fornecedores, obrigações trabalhistas, recursos a executar"],
              ["= Caixa Líquido das Atividades Operacionais", "Resultado"],
            ]}
          />

          <h2>Pontos críticos para OSC-saúde</h2>

          <h3>Recebimentos de parcerias — em "Operacionais"</h3>
          <p>
            Aparecem em "Operacionais" por se relacionarem à atividade-fim. Para fins gerenciais
            e regulatórios, é útil <strong>decompor por parceria</strong>.
          </p>

          <h3>Caixas vinculados</h3>
          <p>
            A DFC consolidada apresenta o caixa total. Em notas, é recomendável detalhar
            saldos por conta específica (Lei 13.019/2014 art. 51) — útil para conciliação e
            prestação de contas.
          </p>

          <h3>Aquisição de imobilizado com recurso de parceria</h3>
          <Callout kind="info" label="Como aparece na DFC">
            <p>
              Quando um equipamento é adquirido com recurso de parceria:
            </p>
            <ul>
              <li>O fluxo de caixa <strong>sai como "Aquisição de imobilizado"</strong> em investimento</li>
              <li>Não há entrada simultânea (o recurso já entrou anteriormente como recebimento operacional)</li>
              <li>A receita correspondente reconhecida na DRE é não-caixa (vem dos "recursos a executar")</li>
            </ul>
          </Callout>

          <h3>Itens não-caixa relevantes (no método indireto)</h3>
          <Tbl
            head={["Item", "Tratamento"]}
            rows={[
              ["Depreciação", "Soma ao superávit (item não-caixa)"],
              ["Amortização", "Idem"],
              ["Provisões constituídas", "Soma (passivo não-caixa)"],
              ["Provisões revertidas", "Subtrai"],
              ["Trabalho voluntário (receita = despesa)", "Eliminação — efeito zero, sem fluxo"],
              ["Imunidade tributária", "Sem efeito (não é receita nem despesa real)"],
            ]}
          />

          <h2>Caixa e equivalentes — definição (NBC TG 03)</h2>
          <Tbl
            head={["Tipo", "Critério"]}
            rows={[
              ["Caixa", "Numerário em mãos"],
              ["Equivalentes de caixa", "Aplicações de curtíssimo prazo (≤ 90 dias), alta liquidez, conversíveis em valor conhecido, com risco insignificante"],
            ]}
          />
          <Callout kind="warn" label="Cuidado">
            <p>
              Aplicações com prazo superior a 90 dias <strong>não</strong> são equivalentes —
              vão para "Aplicações Financeiras" no ativo circulante. Confundir distorce a DFC.
            </p>
          </Callout>

          <h2>Verificação de consistência</h2>
          <Callout kind="success" label="Regra básica">
            <p>
              <strong>Variação líquida de caixa + saldo inicial = saldo final</strong>, e o
              <strong> saldo final coincide com o caixa do BP</strong>.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "DFC = entradas e saídas de caixa, em 3 atividades: operacionais, investimento, financiamento.",
        "Métodos: direto (recebimentos/pagamentos por classe) ou indireto (parte do superávit + ajustes não-caixa).",
        "Equivalentes = aplicações até 90 dias, alta liquidez, risco insignificante.",
        "Recebimentos de parcerias vão em Operacionais; aquisição de imobilizado vai em Investimento.",
        "Trabalho voluntário e imunidade tributária não geram fluxo de caixa.",
        "Saldo final da DFC = caixa do BP.",
      ],
      glossarioLicao: [
        ["DFC", "Demonstração dos Fluxos de Caixa (NBC TG 03 = IAS 7)."],
        ["Equivalente de caixa", "Aplicação de curtíssimo prazo, alta liquidez, risco baixo."],
        ["Itens não-caixa", "Receitas/despesas que não geram movimento de caixa (depreciação, provisão)."],
      ],
    },

    {
      id: "m12-l05",
      titulo: "Notas Explicativas — onde tudo é detalhado",
      umaLinha:
        "As notas explicativas (especialmente itens 20-27 da ITG 2002) são as mais densas em OSC: contexto, políticas, parcerias, gratuidade, imunidades, voluntariado, bens cedidos.",
      porque:
        "Em auditoria, é onde o auditor passa a maior parte do tempo. Notas curtas ou genéricas são fonte recorrente de ressalva — boa nota explicativa é o que diferencia uma demonstração defensável.",
      fonte: "02-contabilidade/demonstracoes/notas-explicativas.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            As <strong>Notas Explicativas (NE)</strong> integram o conjunto de demonstrações
            contábeis e são <strong>obrigatórias</strong>. Em OSC, ganham peso especial porque
            a ITG 2002 (R1) — em seus itens 20-27 — exige um conjunto de divulgações próprias
            do terceiro setor que não existem em entidade empresarial.
          </p>
          <Callout kind="info" label="O que diferencia">
            <p>
              A qualidade das notas é o que <strong>diferencia uma demonstração defensável</strong>
              de uma demonstração formalmente correta mas pouco útil. Auditores e órgãos
              reguladores leem as NE com atenção; auditoria leve e descritiva é fonte recorrente
              de ressalva.
            </p>
          </Callout>

          <h2>Estrutura típica para OSC-saúde</h2>
          <Tbl
            head={["#", "Nota", "Conteúdo central"]}
            rows={[
              ["1", "Contexto operacional", "Constituição, finalidade, qualificações (OS, OSCIP, CEBAS)"],
              ["2", "Apresentação das demonstrações", "Conformidade com ITG 2002, NBC TG 26 e demais NBCs"],
              ["3", "Resumo das políticas contábeis", "Critérios de mensuração e reconhecimento"],
              ["4", "Caixa e equivalentes", "Detalhamento, contas específicas por parceria"],
              ["5", "Contas a receber", "Composição, idade, perdas estimadas"],
              ["6", "Estoques", "Categorias, método (PEPS/médio), perdas"],
              ["7", "Imobilizado", "Movimentação, depreciação, BENS CEDIDOS por terceiros"],
              ["8", "Intangível", "Movimentação, vidas úteis, amortização"],
              ["9", "Fornecedores e outras obrigações", "Composição"],
              ["10", "Obrigações trabalhistas e provisões", "Detalhamento; nota especial sobre CEBAS"],
              ["11", "Recursos de parcerias a executar", "Saldo por parceria, plano, vigência"],
              ["12", "Provisões e contingências", "Provisões, passivos contingentes, ativos contingentes"],
              ["13", "Patrimônio Social", "Composição, fundos com restrição"],
              ["14", "Receitas — composição por origem", "Por parceria, doação, fonte"],
              ["15", "Custo dos serviços beneficentes", "Detalhamento, demonstração da gratuidade"],
              ["16", "Despesas operacionais", "Composição"],
              ["17", "Imunidades e isenções tributárias usufruídas", "Identificação e mensuração (item 21 ITG 2002)"],
              ["18", "Trabalho voluntário (item 19 ITG 2002)", "Mensuração e divulgação"],
              ["19", "Subvenções e assistências governamentais", "NBC TG 07"],
              ["20", "Bens de terceiros em uso", "Cessão, comodato — sem ativação"],
              ["21", "Compromissos e garantias", "Contratos firmados, garantias prestadas"],
              ["22", "Eventos subsequentes", "Fatos após a data do balanço"],
              ["23", "Aprovação das demonstrações", "Quando, por quem"],
            ]}
          />

          <h2>Conteúdo recomendado por nota — exemplos</h2>

          <h3>Nota 2 — Apresentação das demonstrações</h3>
          <Callout kind="ex" label="Texto típico">
            <p>
              "As presentes demonstrações contábeis foram elaboradas em conformidade com a
              <strong> ITG 2002 (R1) — Entidade sem Finalidade de Lucros</strong> (Resolução CFC
              nº 1.409/2012, atualizada pela NBC RES 29/2024), com a <strong>NBC TG 26 —
              Apresentação das Demonstrações Contábeis</strong> e demais Normas Brasileiras de
              Contabilidade aplicáveis. Foram preparadas com base no <strong>regime de
              competência</strong> e na premissa de <strong>continuidade operacional</strong>,
              em moeda nacional (Real)."
            </p>
          </Callout>

          <h3>Nota 11 — Recursos de parcerias a executar</h3>
          <Tbl
            head={["Parceria", "Vigência", "Valor Total", "Recebido", "Executado", "Saldo a Executar"]}
            rows={[
              ["CG-2024-001 — Contrato de Gestão Mun. X", "2024-2026", "30.000.000", "21.000.000", "20.550.000", "450.000"],
              ["TF-2024-001 — Termo de Fomento Programa A", "2024-2025", "2.500.000", "2.500.000", "2.320.000", "180.000"],
            ]}
          />

          <h3>Nota 17 — Imunidades (item 21 ITG 2002)</h3>
          <Callout kind="ex" label="Texto típico">
            <p>"A Entidade está abrangida por:</p>
            <ul>
              <li>
                <strong>Imunidade tributária de impostos</strong> (CF art. 150, VI, "c" + CTN
                art. 14), atendidos os requisitos. No exercício, a economia tributária estimada
                foi de aproximadamente R$ X (IPTU, ITBI, ICMS, ISS).
              </li>
              <li>
                <strong>Imunidade de contribuições à seguridade social</strong> (CF art. 195, §7º),
                regulamentada pela LC 187/2021 (CEBAS), por força da Certificação como Entidade
                Beneficente — Eixo Saúde (Certificado nº ZZZZ, validade até DD/MM/AAAA). No
                exercício, a economia foi de aproximadamente R$ X.
              </li>
              <li>
                <strong>Isenção de IRPJ e CSLL</strong> (Lei 9.532/1997, art. 15)."
              </li>
            </ul>
          </Callout>

          <h3>Nota 18 — Trabalho voluntário (item 19 ITG 2002)</h3>
          <Callout kind="ex" label="Texto típico">
            <p>
              "Em conformidade com o item 19 da ITG 2002 (R1), a Entidade reconhece e divulga o
              trabalho voluntário recebido, mensurado pelo valor justo. No exercício, foram
              recebidas X horas de trabalho voluntário, mensuradas em R$ Y, registradas como
              receita e despesa correspondentes (efeito líquido nulo). As atividades concentraram-se
              em [áreas]."
            </p>
          </Callout>

          <h3>Nota 20 — Bens de terceiros em uso</h3>
          <Callout kind="ex" label="Texto típico">
            <p>
              "Bens cedidos por terceiros em uso pela Entidade, sem transferência de propriedade,
              <strong> não estão reconhecidos no Imobilizado</strong>. Em 31/12/2026, a Entidade
              utilizava 3 imóveis cedidos pelo Município X (Hospital Municipal Norte, UPA Centro
              e UBS Vila A), conforme Termo de Cessão de Uso. Equipamentos médico-hospitalares
              no valor estimado de R$ X foram cedidos pela Secretaria Municipal de Saúde para
              uso na execução do Contrato de Gestão CG-2024-001, com restituição prevista ao
              fim da vigência."
            </p>
          </Callout>

          <h2>Atenção à LGPD nas notas</h2>
          <Callout kind="warn" label="Não identificar pessoas">
            <p>
              A divulgação <strong>não pode identificar pacientes individualmente</strong>,
              profissionais por nome, ou conter dados sensíveis pessoais. As notas trabalham
              com agregados estatísticos e descrições genéricas — proteção da LGPD sobre dados
              de saúde.
            </p>
          </Callout>

          <h2>Riscos comuns</h2>
          <ul>
            <li>Notas genéricas e curtas — fonte recorrente de ressalva em auditoria</li>
            <li>Esquecer divulgação obrigatória dos itens 20-27 da ITG 2002</li>
            <li>Imunidade lançada como receita em vez de divulgada em NE</li>
            <li>Não divulgar bens cedidos por terceiros</li>
            <li>Não divulgar parcerias por valor material — opacidade na prestação</li>
            <li>Identificação de pacientes por dados que permitam re-identificação — viola LGPD</li>
            <li>Falta de mensuração do trabalho voluntário</li>
            <li>Não atualizar políticas quando há mudança normativa</li>
          </ul>
        </>
      ),
      recap: [
        "Notas Explicativas são obrigatórias e densas em OSC (itens 20-27 da ITG 2002).",
        "Conteúdo mínimo: contexto operacional, políticas, caixas, parcerias, provisões, gratuidade, imunidades, voluntariado, bens cedidos.",
        "Imunidade vai em NE (não na DRE como receita) — divulgar valor estimado.",
        "Trabalho voluntário (item 19): mensuração + receita/despesa + nota com horas e atividades.",
        "Bens cedidos NÃO vão ao imobilizado — divulgação obrigatória em NE.",
        "Atenção LGPD: agregados estatísticos, sem identificar pessoas.",
      ],
      glossarioLicao: [
        ["Notas Explicativas (NE)", "Conjunto de divulgações que integra as demonstrações contábeis."],
        ["Eventos subsequentes", "Fatos relevantes após a data do balanço, antes da emissão das demonstrações."],
        ["Re-identificação", "Risco de identificar pessoa por combinação de dados anonimizados."],
      ],
    },
  ],
};
