/* MÓDULO 15 — Prestação de contas
   Fontes:
   - 02-contabilidade/prestacao-de-contas/prestacao-mrosc.md
   - 02-contabilidade/prestacao-de-contas/prestacao-contrato-gestao.md
   - 02-contabilidade/prestacao-de-contas/prestacao-cebas.md
   - 02-contabilidade/prestacao-de-contas/prestacao-conselho-saude.md */

const MODULO_15 = {
  id: "m15",
  numero: 15,
  icone: "📄",
  titulo: "Prestação de contas",
  licoes: [
    {
      id: "m15-l01",
      titulo: "Prestação de contas no MROSC — termo de fomento e colaboração",
      umaLinha:
        "Cada parceria MROSC gera prestação de contas (parcial e final) com demonstrativo financeiro por rubrica, conciliação bancária da conta específica, comprovantes e relatório de cumprimento do objeto.",
      porque:
        "Toda parceria MROSC vai parar em prestação de contas. Saber o que tem que entrar evita glosa, devolução de recursos e bloqueio de novas parcerias.",
      fonte: "02-contabilidade/prestacao-de-contas/prestacao-mrosc.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Toda parceria celebrada sob a Lei nº 13.019/2014 — termo de fomento, termo de
            colaboração ou acordo de cooperação com transferência de recursos — gera obrigação
            de <strong>prestação de contas</strong> ao ente público parceiro (arts. 63 a 72).
          </p>

          <h2>Os artigos centrais</h2>
          <Tbl
            head={["Artigo", "Conteúdo"]}
            rows={[
              ["Art. 63", "Prestação de contas final ao término; admissibilidade de prestação parcial em parcerias > 1 ano"],
              ["Art. 64", "Conteúdo obrigatório do plano de trabalho refletido na prestação"],
              ["Art. 65", "Plataforma eletrônica — informações de execução publicadas"],
              ["Art. 66", "Análise: regular / regular com ressalva / irregular"],
              ["Art. 68", "Pareceres conclusivos do gestor da parceria"],
              ["Art. 69", "Devolução com correção monetária quando irregular"],
              ["Art. 70", "Sanções administrativas"],
              ["Art. 71", "Solidariedade do dirigente quando dolo ou culpa"],
            ]}
          />

          <h2>Conjunto típico de documentos</h2>

          <h3>A. Documentos contratuais e de planejamento</h3>
          <ul>
            <li>Cópia do termo da parceria (e aditivos)</li>
            <li>Plano de trabalho aprovado (e revisões)</li>
            <li>Cronograma de desembolso</li>
          </ul>

          <h3>B. Demonstrativos financeiros</h3>
          <ul>
            <li><strong>Demonstrativo da execução financeira</strong> — receitas × despesas, por rubrica e mês</li>
            <li><strong>Conciliação bancária da conta específica</strong></li>
            <li>Extrato bancário completo</li>
            <li>Extrato de aplicação financeira vinculada</li>
            <li>Demonstrativo de saldo a executar</li>
          </ul>

          <h3>C. Documentação de execução</h3>
          <ul>
            <li>Notas fiscais e demais comprovantes de despesas</li>
            <li>Contratos de pessoal (CLT) e RPAs</li>
            <li>Folha de pagamento rateada por parceria</li>
            <li>Comprovantes de recolhimento de encargos (eSocial, FGTS, INSS, IRRF)</li>
            <li>Cotações de fornecedores (mínimo 3 em geral) para contratações relevantes</li>
            <li>Comprovantes de execução das atividades — fotos, listas de presença, atendimentos, indicadores</li>
          </ul>

          <h3>D. Relatório de cumprimento do objeto</h3>
          <ul>
            <li>Relatório de execução — descrição das atividades</li>
            <li>Indicadores e metas — previsto × realizado</li>
            <li>Justificativas para metas não atingidas</li>
            <li>Avaliação de impacto quando exigida</li>
          </ul>

          <h3>E. Documentos institucionais</h3>
          <ul>
            <li>Atos de nomeação dos responsáveis</li>
            <li>Estatuto vigente da OSC</li>
            <li>Comprovantes de regularidade fiscal e trabalhista (CNDs)</li>
            <li>Demonstrações contábeis com parecer do contador</li>
          </ul>

          <h2>Demonstrativo da execução — exemplo</h2>
          <Callout kind="ex" label="Termo de Fomento TF-2024-001 — 1º trimestre 2026">
            <p><strong>I — Receitas</strong></p>
            <ul>
              <li>Saldo anterior em conta específica: R$ 120.000</li>
              <li>Repasse 1ª parcela (15/01/2026): R$ 500.000</li>
              <li>Rendimentos de aplicação no período: R$ 8.500</li>
              <li><strong>Total disponível: R$ 628.500</strong></li>
            </ul>
            <p><strong>II — Execução por rubrica (conforme plano)</strong></p>
            <ul>
              <li>Pessoal CLT (salários + encargos + provisões + benefícios): R$ 356.400</li>
              <li>Pessoal autônomo RPA (médicos + retenções): R$ 97.600</li>
              <li>Materiais e medicamentos: R$ 73.000</li>
              <li>Serviços de terceiros: R$ 24.000</li>
              <li>Despesas administrativas (até 5% conforme plano): R$ 4.700</li>
              <li><strong>Total executado: R$ 555.700</strong></li>
            </ul>
            <p><strong>III — Saldo</strong></p>
            <ul>
              <li>Total disponível - Total executado = <strong>Saldo R$ 72.800</strong> (conferir com extrato)</li>
            </ul>
          </Callout>

          <h2>Resultado da análise (art. 66)</h2>
          <Tbl
            head={["Resultado", "Significado"]}
            rows={[
              ["Regular", "Cumprimento integral do objeto e correta aplicação dos recursos"],
              ["Regular com ressalva", "Cumprimento, com falhas formais que não comprometem objeto nem causam dano"],
              ["Irregular", "Descumprimento do objeto, dano ao erário, omissão no dever de prestar contas, ou desvio de finalidade"],
            ]}
          />

          <h2>Vedações comuns</h2>
          <Callout kind="danger" label="O que NÃO pode ser pago com o recurso">
            <ul>
              <li>Pagamento de dirigente sem previsão expressa (interpretação geral; LC 187/2021 art. 5º para CEBAS)</li>
              <li>Despesas anteriores à vigência da parceria</li>
              <li>Despesas posteriores à vigência</li>
              <li>Despesas alheias ao objeto</li>
              <li>Multas e juros decorrentes de atraso por culpa da OSC</li>
              <li>Bebidas alcoólicas, recreação, brindes não previstos</li>
              <li>Aquisição com fornecedor sem regularidade fiscal</li>
            </ul>
          </Callout>

          <h2>Boas práticas que sustentam a prestação</h2>
          <ol>
            <li><strong>Conta específica — segregação total</strong>. Conciliação mensal.</li>
            <li><strong>Documentação contemporânea ao fato</strong>. Notas fiscais arquivadas em até 5 dias úteis.</li>
            <li><strong>Rateio com critério defensável</strong>. Memória de cálculo arquivada.</li>
            <li><strong>Cotação de mercado</strong>. Para aquisições relevantes, manter 3 cotações.</li>
            <li><strong>Plataforma eletrônica</strong> de transparência — alimentação contínua, não só na prestação final.</li>
          </ol>
        </>
      ),
      recap: [
        "MROSC arts. 63-72: prestação de contas final + parciais (parcerias > 1 ano).",
        "Conteúdo: documentos contratuais, demonstrativos financeiros, comprovantes, relatório de cumprimento, institucionais.",
        "Demonstrativo financeiro = receitas - despesas por rubrica = saldo (= conta bancária).",
        "Análise: regular / regular com ressalva / irregular (art. 66).",
        "Vedações: dirigente sem previsão, fora da vigência, fora do objeto, multas por culpa, bebida/recreação.",
        "Plataforma eletrônica de transparência precisa ser alimentada continuamente (art. 65).",
      ],
      glossarioLicao: [
        ["Prestação de contas parcial", "Apresentação periódica em parcerias plurianuais."],
        ["Prestação de contas final", "Em até 90 dias após o término da vigência."],
        ["Diligência", "Pedido formal de complementação ou esclarecimento durante a análise."],
        ["Plataforma de transparência", "Página pública obrigatória onde a OSC publica execução (art. 65)."],
      ],
    },

    {
      id: "m15-l02",
      titulo: "Prestação de contas em contrato de gestão (Lei 9.637)",
      umaLinha:
        "Contrato de gestão tem foco em metas de desempenho — quantitativas e qualitativas — além da regularidade financeira. Comissão de avaliação acompanha periodicamente; parcela variável pode estar vinculada a indicadores.",
      porque:
        "Diferente do MROSC, aqui o que mais importa é cumprir as metas. Auditoria independente costuma ser exigida; comissão de avaliação tem peso real.",
      fonte: "02-contabilidade/prestacao-de-contas/prestacao-contrato-gestao.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Quando a OSC qualificada como <strong>OS</strong> opera unidades ou programas
            mediante <strong>contrato de gestão</strong> firmado com a Administração Pública
            (Lei 9.637/1998), a lógica da prestação é diferente do MROSC: o foco está em
            <strong> metas de desempenho</strong> (indicadores quantitativos e qualitativos),
            além da regularidade financeira.
          </p>

          <h2>Diferenças centrais frente ao MROSC</h2>
          <Tbl
            head={["Aspecto", "Lei 9.637/1998 (OS)", "Lei 13.019/2014 (MROSC)"]}
            rows={[
              ["Instrumento", "Contrato de gestão", "Termo de fomento/colaboração/cooperação"],
              ["Foco da prestação", "METAS DE DESEMPENHO + regularidade financeira", "Plano de trabalho + regularidade"],
              ["Indicadores", "Centrais (quantitativos e qualitativos)", "Importantes, mas não tão centrais"],
              ["Acompanhamento", "Comissão de avaliação periódica", "Gestor + comissão de monitoramento"],
              ["Vinculação a recursos", "Parcela vinculada a metas", "Parcela vinculada a cronograma"],
              ["Cessão de servidores", "Possível", "Não prevista"],
            ]}
          />

          <h2>Estrutura típica do contrato de gestão na saúde</h2>
          <Tbl
            head={["Elemento", "Conteúdo"]}
            rows={[
              ["Objeto", "Gestão de unidade(s) ou programa(s)"],
              ["Metas quantitativas", "Atendimentos, internações, partos, procedimentos, exames"],
              ["Metas qualitativas", "Tempo médio de espera, taxa de mortalidade, satisfação, indicadores assistenciais"],
              ["Repasse", "Parcelas mensais; parte fixa + parte variável vinculada a metas"],
              ["Vigência", "Geralmente plurianual (3 a 5 anos), com renovação"],
              ["Comissão de avaliação", "Periodicidade (mensal, trimestral) com relatório formal"],
            ]}
          />

          <h2>Documentos da prestação</h2>

          <h3>A. Demonstrativo financeiro mensal/trimestral</h3>
          <ul>
            <li>Receitas recebidas no período (repasses + outras vinculadas)</li>
            <li>Despesas executadas por categoria (pessoal, material, serviço, administrativo)</li>
            <li>Conciliação bancária da conta específica</li>
            <li>Saldo financeiro</li>
            <li>Memória de cálculo para rateios</li>
          </ul>

          <h3>B. Relatório de cumprimento de metas</h3>
          <ul>
            <li>Quadro previsto × realizado por meta</li>
            <li>Justificativas para metas não atingidas</li>
            <li>Indicadores assistenciais</li>
            <li>Indicadores de qualidade (satisfação, ouvidoria)</li>
            <li>Sistemas oficiais SUS — comprovação por CNES, SIA, SIH</li>
          </ul>

          <h3>C. Documentos institucionais e de regularidade</h3>
          <ul>
            <li>Estatuto vigente, atos de nomeação</li>
            <li>CNDs fiscais e trabalhistas</li>
            <li>CEBAS quando aplicável</li>
            <li>Demonstrações contábeis (ITG 2002, com parecer)</li>
          </ul>

          <h3>D. Auditoria independente</h3>
          <Callout kind="info" label="Frequentemente exigida">
            <p>
              Em geral, contratos de gestão na saúde <strong>exigem auditoria independente</strong>
              das demonstrações contábeis, com parecer encaminhado junto à prestação. Auditoria
              adicional pode ser exigida pela comissão de avaliação ou pelo TCE.
            </p>
          </Callout>

          <h2>Relatório de metas — exemplo</h2>
          <Callout kind="ex" label="Hospital Municipal Norte — Trimestre 1/2026">
            <p><strong>Metas quantitativas</strong></p>
            <ul>
              <li>Internações: previsto 1.500, realizado 1.480 (98,67%) — dentro da margem 95-105%</li>
              <li>Atendimentos PS: previsto 24.000, realizado 25.300 (105,42%) — alta demanda em epidemia respiratória</li>
              <li>Cirurgias eletivas: previsto 380, realizado 320 (84,21%) — indisponibilidade do anestesiologista titular em fevereiro</li>
            </ul>
            <p><strong>Metas qualitativas</strong></p>
            <ul>
              <li>Tempo médio de espera no PS: meta ≤ 30 min, realizado 28 min ✓</li>
              <li>Taxa de mortalidade hospitalar: meta ≤ 4,0%, realizado 3,8% ✓</li>
              <li>Satisfação do usuário (Ouvidoria): meta ≥ 80%, realizado 82% ✓</li>
            </ul>
          </Callout>

          <h2>Cuidados específicos</h2>

          <h3>Cessão de servidores públicos (art. 13 Lei 9.637)</h3>
          <Callout kind="warn" label="Servidores cedidos não vão na folha da OS">
            <p>
              Quando o contrato prevê cessão de servidores do ente público para a OS:
            </p>
            <ul>
              <li>Salários permanecem na folha do ente cedente</li>
              <li>A OS administra a alocação operacional</li>
              <li>Na contabilidade da OS, esses servidores <strong>não vão na folha</strong> — apenas em divulgação em notas explicativas (NBC TG 07 — assistência não monetária)</li>
            </ul>
          </Callout>

          <h3>Bens cedidos para uso</h3>
          <p>
            Hospitais, equipamentos, mobiliário cedidos pelo ente para a OS operar a unidade
            <strong> NÃO vão ao Imobilizado da OS</strong>. Divulgação obrigatória em notas
            explicativas (já tratado nos módulos contábeis).
          </p>

          <h3>Parcela variável vinculada a metas</h3>
          <Callout kind="info" label="Reconhecimento contábil">
            <ul>
              <li><strong>Acréscimo</strong>: reconhecer pela competência do período em que a meta foi cumprida (não pela data do recebimento)</li>
              <li><strong>Glosa por não cumprimento</strong>: reverter receita reconhecida ou ajustar quando confirmada</li>
            </ul>
          </Callout>

          <h3>Despesas administrativas — limite contratual</h3>
          <p>
            Contratos de gestão geralmente fixam <strong>percentual-teto</strong> de despesas
            administrativas (5% ou 10%). Rateio precisa respeitar esse limite, sob pena de glosa.
          </p>
        </>
      ),
      recap: [
        "Contrato de gestão (Lei 9.637): foco em metas de desempenho + regularidade financeira.",
        "Comissão de avaliação periódica acompanha; parcela variável pode ser vinculada a metas.",
        "Auditoria independente costuma ser exigida.",
        "Documentos: demonstrativo financeiro, relatório de metas, institucionais, auditoria.",
        "Servidores cedidos: NÃO vão na folha da OS, só em notas explicativas.",
        "Bens cedidos: NÃO vão ao Imobilizado.",
        "Parcela variável: reconhecer por competência (quando meta cumprida).",
      ],
      glossarioLicao: [
        ["Comissão de avaliação", "Órgão que acompanha a execução do contrato e emite parecer (art. 8º Lei 9.637)."],
        ["Parcela variável", "Parte do repasse condicionada ao cumprimento de metas/indicadores."],
        ["Margem de tolerância", "Faixa percentual em torno da meta dentro da qual o cumprimento é aceito (ex.: 95-105%)."],
      ],
    },

    {
      id: "m15-l03",
      titulo: "Prestação de contas para o CEBAS — eixo Saúde",
      umaLinha:
        "OSC com CEBAS-saúde demonstra anualmente ao Ministério da Saúde: convênio SUS, atendimento mínimo de 60% ao SUS (CNES/SIA/SIH), demonstrações contábeis ITG 2002, regularidade.",
      porque:
        "Manter o CEBAS é manter ~32% de economia de carga sobre folha. Cálculo errado de gratuidade ou documentação fora do padrão = descertificação retroativa.",
      fonte: "02-contabilidade/prestacao-de-contas/prestacao-cebas.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Para <strong>manter o CEBAS</strong> (LC 187/2021 e Decreto 11.791/2023), a OSC
            apresenta prestação de contas anual ao Ministério da área (Saúde, Educação ou
            Assistência Social) demonstrando o cumprimento dos requisitos. Esta lição foca o
            eixo <strong>Saúde</strong>.
          </p>

          <h2>Requisitos a demonstrar (eixo Saúde)</h2>
          <Tbl
            head={["Requisito", "Como demonstrar"]}
            rows={[
              ["Convênio com gestor SUS", "Cópia do convênio vigente"],
              ["Atendimento ao SUS de pelo menos 60%", "Sistemas oficiais (CNES, SIA, SIH) — produção SUS / produção total"],
              ["Estatuto com cláusulas obrigatórias", "Não distribuição, finalidade beneficente, destinação em dissolução"],
              ["Não remuneração de dirigentes (com exceções)", "Atas, contratos, declaração formal"],
              ["Aplicação de superávits na finalidade", "Demonstrações contábeis, atas"],
              ["Demonstrações em padrão e prazo", "ITG 2002 (R1), auditoria quando exigida"],
              ["Regularidade fiscal e trabalhista", "CNDs"],
            ]}
          />

          <h2>Calendário</h2>
          <Tbl
            head={["Item", "Prazo"]}
            rows={[
              ["Validade do certificado", "3 anos"],
              ["Renovação", "Antes do fim da validade — comprovar manutenção dos requisitos durante todo o período"],
              ["Decisão denegatória", "Cabe recurso administrativo"],
              ["Prestação anual", "Conforme regramento — geralmente até 30/04 do ano seguinte"],
            ]}
          />

          <h2>Documentos da prestação anual — saúde</h2>

          <h3>A. Documentação institucional</h3>
          <ul>
            <li>Estatuto vigente</li>
            <li>Ata de eleição da diretoria atual</li>
            <li>Comprovante de inscrição no Conselho Municipal de Saúde (recomendado)</li>
            <li>Convênio SUS vigente</li>
          </ul>

          <h3>B. Demonstrações contábeis</h3>
          <ul>
            <li>BP, DRE, DMPL, DFC, Notas Explicativas completas (especialmente itens 20-27 ITG 2002)</li>
            <li>Parecer do contador</li>
            <li>Parecer de auditoria independente quando exigida</li>
          </ul>

          <h3>C. Demonstração da gratuidade — núcleo da prestação</h3>
          <Callout kind="warn" label="Item mais sensível">
            <p>
              Demonstrar que pelo menos <strong>60%</strong> do atendimento foi prestado ao SUS
              gratuitamente. Composição típica:
            </p>
            <ul>
              <li>Quadro comparativo — produção total × produção SUS no exercício</li>
              <li>Extração de dados oficiais — CNES, SIA, SIH</li>
              <li>Cálculo do percentual de gratuidade — em valor monetário ou em produção</li>
              <li>Quadro de profissionais vinculados ao convênio SUS</li>
              <li>Ressalvas e justificativas quando aplicável</li>
            </ul>
          </Callout>

          <h2>Demonstração da gratuidade — duas formas</h2>

          <h3>Método 1 — Percentual de produção</h3>
          <Callout kind="ex" label="Exemplo">
            <ul>
              <li>Produção total no exercício: <strong>125.000 procedimentos</strong></li>
              <li>Produção destinada ao SUS: <strong>88.500 procedimentos</strong></li>
              <li>% de gratuidade SUS = 88.500 / 125.000 = <strong>70,8%</strong></li>
              <li>Atende ao mínimo de 60%? <strong>✓ SIM</strong></li>
            </ul>
          </Callout>

          <h3>Método 2 — Percentual em valor monetário</h3>
          <Callout kind="ex" label="Exemplo">
            <ul>
              <li>Custo total dos serviços de saúde: <strong>R$ 9.280.000</strong></li>
              <li>Custo dos serviços vinculados ao SUS: <strong>R$ 6.660.000</strong></li>
              <li>% de gratuidade SUS = 6.660.000 / 9.280.000 = <strong>71,8%</strong></li>
              <li>Atende ao mínimo de 60%? <strong>✓ SIM</strong></li>
            </ul>
          </Callout>

          <Callout kind="warn" label="Consistência">
            <p>
              A escolha do método deve ser <strong>consistente</strong> ao longo do tempo.
              Mudança de metodologia exige justificativa e impacto demonstrado.
            </p>
          </Callout>

          <h2>Cuidados específicos</h2>

          <h3>1. Remuneração de dirigentes (art. 5º LC 187/2021)</h3>
          <Callout kind="info" label="Permitida com requisitos">
            <p>
              Permite remuneração de dirigente estatutário <strong>vinculado por contrato CLT</strong>
              sob condições:
            </p>
            <ul>
              <li>Atuação efetiva na gestão executiva</li>
              <li>Limite ao valor de mercado para o cargo</li>
              <li>Documentação formal (ata, contrato CLT)</li>
              <li>Divulgação em demonstrações contábeis</li>
            </ul>
            <p>
              Confusão entre dirigente em função honorífica × executiva é fonte recorrente de
              descertificação.
            </p>
          </Callout>

          <h3>2. Receitas não decorrentes da finalidade beneficente</h3>
          <p>
            Receitas de atividade não-fim (ex.: aluguel, serviço a particular) precisam de:
          </p>
          <ul>
            <li>Tratamento contábil segregado (conta específica)</li>
            <li>Justificativa de aplicação na finalidade-fim</li>
            <li>Limite prudencial — receitas extra-fim em volume substancial fragilizam o caráter beneficente</li>
          </ul>

          <h3>3. Manutenção contínua dos requisitos</h3>
          <Callout kind="danger" label="Descertificação retroativa">
            <p>
              A certificação é por 3 anos, mas os requisitos devem ser mantidos durante
              <strong> todo o período</strong>, não apenas na renovação. Fiscalização posterior
              pode questionar exercícios anteriores e levar à descertificação retroativa, com
              <strong> retomada de tributos</strong>.
            </p>
          </Callout>

          <h3>4. CNES/SIA/SIH como prova oficial</h3>
          <p>
            A produção SUS é <strong>comprovada pelos sistemas oficiais</strong>, não pela
            autodeclaração. Sistema interno da OSC deve estar <strong>conciliado</strong> com
            os sistemas SUS.
          </p>

          <h2>Efeitos da perda do CEBAS</h2>
          <Callout kind="danger" label="Materialidade alta">
            <ul>
              <li><strong>Retomada da carga tributária</strong> — cota patronal INSS (20%), SAT/RAT (1-3%), Sistema S (~5,8%)</li>
              <li><strong>~32 pontos percentuais</strong> sobre a folha bruta</li>
              <li><strong>Cobrança retroativa</strong> em casos graves</li>
            </ul>
            <p>
              Manter a certificação é um dos maiores valores em jogo na operação contábil de
              uma OSC-saúde com CEBAS.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "CEBAS-saúde: prestação anual ao Ministério da Saúde.",
        "Demonstrar: convênio SUS, 60%+ atendimento (CNES/SIA/SIH), ITG 2002, regularidade.",
        "Renovação a cada 3 anos — requisitos durante TODO o período.",
        "Demonstração de gratuidade: por produção (procedimentos) ou por valor monetário.",
        "Remuneração de dirigentes só com vínculo CLT efetivo + valor de mercado + ata.",
        "Perda = retomada de ~32% sobre folha + cobrança retroativa.",
      ],
      glossarioLicao: [
        ["CNES", "Cadastro Nacional de Estabelecimentos de Saúde."],
        ["SIA", "Sistema de Informações Ambulatoriais do SUS."],
        ["SIH", "Sistema de Informações Hospitalares do SUS."],
        ["Descertificação retroativa", "Cassação do CEBAS com efeitos sobre exercícios anteriores."],
      ],
    },

    {
      id: "m15-l04",
      titulo: "Apresentação ao Conselho Municipal de Saúde",
      umaLinha:
        "Conselho Municipal de Saúde é instância de controle social (Lei 8.142/1990) — paritária 50% usuários, deliberativa, periódica. A apresentação da OSC deve ser ACESSÍVEL, em linguagem simples, sem dados de pacientes.",
      porque:
        "É onde a sociedade civil exerce vigilância. Linguagem técnica afasta; clareza constrói legitimidade. Erro de LGPD em audiência pública é gravíssimo.",
      fonte: "02-contabilidade/prestacao-de-contas/prestacao-conselho-saude.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            OSCs gestoras de saúde municipal <strong>prestam contas ao Conselho Municipal de
            Saúde (CMS)</strong> como instância de controle social instituída pela Lei 8.142/1990.
            Não substitui a prestação ao gestor SUS nem ao TCE — é uma instância <strong>distinta</strong>
            com função distinta.
          </p>

          <h2>O que o Conselho é (e não é)</h2>
          <Callout kind="info" label="Posicionamento">
            <ul>
              <li><strong>É</strong> parte do controle social do SUS (Lei 8.142/1990)</li>
              <li><strong>NÃO é</strong> o gestor da parceria (esse é a Secretaria Municipal)</li>
              <li><strong>NÃO é</strong> o órgão de fiscalização técnica (esse é controle interno + TCE/TCM)</li>
              <li><strong>É</strong> a instância onde se debate o mérito das parcerias</li>
              <li><strong>É</strong> deliberativo — pode condicionar pagamentos e renovações</li>
            </ul>
          </Callout>

          <h2>O que o Conselho pode demandar</h2>
          <Tbl
            head={["Tipo de informação", "Detalhe"]}
            rows={[
              ["Recursos recebidos", "Valor total, fonte (federal, estadual, municipal), conta específica"],
              ["Atividades desenvolvidas", "Por unidade, por programa, com indicadores de produção"],
              ["Cumprimento de metas", "Comparativo previsto × realizado"],
              ["Composição de pessoal", "Quantidades por categoria; turnover; regime"],
              ["Reclamações da ouvidoria", "Volume, natureza, tratamento"],
              ["Indicadores assistenciais", "Tempo médio, mortalidade, satisfação"],
              ["Demonstrações contábeis", "BP, DRE, DMPL, DFC, NE — anuais e trimestrais quando solicitadas"],
              ["Plano de aplicação", "Como os recursos foram destinados"],
            ]}
          />

          <h2>Frequência típica</h2>
          <Tbl
            head={["Tipo", "Periodicidade"]}
            rows={[
              ["Reuniões ordinárias do CMS", "Mensais"],
              ["Apresentação da OSC", "Trimestral ou semestral, conforme deliberação"],
              ["Audiência pública", "Quando convocada"],
              ["Resposta a demandas pontuais", "Conforme prazo do Conselho"],
              ["Apresentação anual", "Após encerramento do exercício, geralmente em audiência pública"],
            ]}
          />

          <h2>Estrutura de apresentação acessível</h2>
          <Callout kind="info" label="Linguagem para conselheiros (não técnicos)">
            <ol>
              <li>Quem somos — perfil da OSC</li>
              <li>Contratos vigentes com o município (visão geral)</li>
              <li>Como o dinheiro foi recebido e gasto (visão simples)</li>
              <li>O que foi entregue à comunidade (atividades e indicadores)</li>
              <li>Onde houve dificuldades — e o que está sendo feito</li>
              <li>Próximos passos</li>
              <li>Perguntas e respostas</li>
            </ol>
          </Callout>

          <h2>Adaptações de linguagem</h2>
          <Tbl
            head={["Linguagem técnica", "Versão acessível"]}
            rows={[
              ["Repasse de R$ 30M no exercício, executados R$ 29,5M, saldo a executar R$ 500k", "Recebemos R$ 30 milhões no ano. Gastamos R$ 29,5 milhões com a operação. Sobraram R$ 500 mil que vamos usar nas atividades dos próximos meses"],
              ["Custo dos serviços beneficentes", "Quanto custou cuidar dos pacientes"],
              ["Provisão para contingências trabalhistas", "Reserva para casos de processos trabalhistas"],
              ["Cumprimento da meta de tempo médio porta-médico", "Quanto tempo o paciente esperou para ser atendido pela primeira vez"],
            ]}
          />
          <Callout kind="success" label="Simplificar não é enganar">
            <p>
              A apresentação <strong>não simplifica para enganar</strong>, simplifica para
              <strong> dar acesso</strong>. Detalhamento técnico continua disponível em documento
              separado para quem quiser aprofundar.
            </p>
          </Callout>

          <h2>Exemplo — apresentação de 1 página</h2>
          <Callout kind="ex" label="Hospital Municipal Norte — Operação 2026">
            <p><strong>Dinheiro recebido em 2026</strong></p>
            <ul>
              <li>Repasses do Município: R$ 30.000.000</li>
              <li>Outros (rendimentos, doações): R$ 250.000</li>
              <li><strong>Total: R$ 30.250.000</strong></li>
            </ul>
            <p><strong>Como o dinheiro foi gasto (em %)</strong></p>
            <ul>
              <li>Equipe de saúde (médicos, enfermeiros, técnicos): 60%</li>
              <li>Medicamentos e materiais médicos: 15%</li>
              <li>Serviços de apoio (limpeza, lavanderia): 9%</li>
              <li>Equipe administrativa e custos da gestão: 6%</li>
              <li>Energia, água, telefone, manutenção: 5%</li>
              <li>Provisões trabalhistas (férias, 13º): 5%</li>
            </ul>
            <p><strong>O que foi entregue à comunidade em 2026</strong></p>
            <ul>
              <li>Atendimentos de pronto-socorro: 98.000</li>
              <li>Internações: 6.200</li>
              <li>Cirurgias eletivas: 1.450</li>
              <li>Partos: 1.180</li>
              <li>Exames laboratoriais: 145.000</li>
            </ul>
            <p><strong>Indicadores de qualidade</strong></p>
            <ul>
              <li>Tempo médio de espera no PS: 28 minutos (meta ≤ 30) ✓</li>
              <li>Satisfação do usuário: 82% (meta ≥ 80%) ✓</li>
              <li>Mortalidade hospitalar: 3,8% (meta ≤ 4,0%) ✓</li>
            </ul>
          </Callout>

          <h2>Cuidados específicos</h2>

          <h3>1. LGPD — proteção de dados de pacientes</h3>
          <Callout kind="danger" label="Nunca identificar pacientes">
            <p>
              Apresentações ao Conselho <strong>não podem identificar pacientes individualmente</strong>.
              Indicadores em <strong>agregado estatístico</strong> sempre. Mesmo em audiência
              pública. A OSC pode ser identificada (é a contratada). Os pacientes, <strong>nunca</strong>.
            </p>
          </Callout>

          <h3>2. Reclamações da ouvidoria</h3>
          <p>
            Apresentação de <strong>número</strong> de reclamações é boa prática. Detalhamento
            individualizado de reclamantes — vedado por LGPD.
          </p>

          <h3>3. Atas e deliberações</h3>
          <Callout kind="warn" label="Acompanhar a publicação">
            <p>
              Toda apresentação ao Conselho gera <strong>ata</strong>. Deliberações podem
              condicionar:
            </p>
            <ul>
              <li>Pagamentos pelo Fundo Municipal de Saúde</li>
              <li>Renovações de contrato</li>
              <li>Aprovação de aditivos relevantes</li>
            </ul>
            <p>
              A OSC deve <strong>acompanhar a publicação da ata</strong> e <strong>arquivar
              a cópia</strong>.
            </p>
          </Callout>

          <h3>4. Consistência entre instâncias</h3>
          <p>
            Ainda que sejam instâncias distintas, é prática consolidada <strong>harmonizar
            os relatórios</strong>: usar a mesma base de dados ao Conselho, ao gestor SUS e
            ao TCE. Diferenciar pelo nível de detalhamento e linguagem, não pelo conteúdo
            factual.
          </p>
        </>
      ),
      recap: [
        "Conselho Municipal de Saúde = controle social (Lei 8.142/1990), paritário, deliberativo.",
        "É instância DISTINTA do gestor SUS e do TCE — não substitui essas prestações.",
        "Apresentação periódica (trimestral/semestral) + audiência pública anual.",
        "Linguagem ACESSÍVEL — simplificar para dar acesso, não para enganar.",
        "LGPD: nunca identificar pacientes; agregados estatísticos sempre.",
        "Atas registram deliberações que podem condicionar pagamentos e renovações.",
        "Consistência entre o reportado ao Conselho, ao gestor e ao TCE.",
      ],
      glossarioLicao: [
        ["CMS", "Conselho Municipal de Saúde."],
        ["Controle social", "Vigilância da sociedade civil sobre o sistema público."],
        ["Audiência pública", "Reunião aberta ao público com pauta específica."],
        ["Deliberação", "Decisão formal de um órgão colegiado, registrada em ata."],
      ],
    },
  ],
};
