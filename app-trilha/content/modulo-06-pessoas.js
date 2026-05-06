/* MÓDULO 6 — Pessoas: regimes de contratação
   Fontes:
   - 03-pessoas-rh/clt-aplicada/regimes-contratacao-osc-saude.md
   - 01-legislacao/trabalhista/clt-aplicada-osc-saude.md
   - 01-legislacao/voluntariado/lei-9608-1998-voluntariado.md */

const MODULO_06 = {
  id: "m06",
  numero: 6,
  icone: "👥",
  titulo: "Pessoas — regimes de contratação",
  licoes: [
    {
      id: "m06-l01",
      titulo: "Os três regimes coexistentes — RPA, PJ e CLT",
      umaLinha:
        "OSCs gestoras de saúde tipicamente operam três regimes ao mesmo tempo (RPA, PJ, CLT) — cada um com suas regras de pagamento, encargos e obrigações.",
      porque:
        "Não dá para entender a folha de uma OSC olhando só para um regime. A operação tem que conviver com os três simultaneamente, e cada um tem riscos próprios.",
      fonte: "03-pessoas-rh/clt-aplicada/regimes-contratacao-osc-saude.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Uma OSC gestora de saúde quase nunca tem só um tipo de "trabalhador". Ela costuma
            operar três regimes em paralelo, porque cada categoria profissional ou cada formato
            de prestação encaixa melhor em um deles.
          </p>

          <h2>Visão comparativa — quando se usa cada um</h2>
          <Tbl
            head={["Dimensão", "RPA (autônomo PF)", "PJ (pessoa jurídica)", "CLT (empregado)"]}
            rows={[
              ["Vínculo jurídico", "Prestação autônoma, sem subordinação habitual", "Contrato civil entre PJ tomadora e PJ prestadora", "Relação de emprego (CLT art. 3º)"],
              ["Frequência típica", "Plantões esporádicos, substituições", "Serviços médicos e técnicos especializados", "Equipe permanente (enfermagem, técnicos, administrativo)"],
              ["Documento", "RPA — Recibo de Pagamento Autônomo", "Nota fiscal de serviços (NFS-e)", "Holerite / contracheque"],
              ["Risco trabalhista", "Médio (descaracterização se houver subordinação habitual)", "Alto em saúde — pejotização médica é alvo do MPT", "Baixo (vínculo formal)"],
            ]}
          />

          <h2>Encargos sobre cada regime — visão de bolso</h2>
          <Tbl
            head={["Encargo", "RPA", "PJ", "CLT"]}
            rows={[
              ["Cota patronal INSS 20%", "Sim (zero se CEBAS)", "Não", "Sim (zero se CEBAS)"],
              ["SAT/RAT 1-3%", "Sim (zero se CEBAS)", "Não", "Sim (zero se CEBAS)"],
              ["Sistema S ~5,8%", "Sim (zero se CEBAS)", "Não", "Sim (zero se CEBAS)"],
              ["FGTS 8%", "Não", "Não", "Sim — sempre, sem imunidade"],
              ["INSS empregado/segurado", "11% sobre teto", "Não (PJ)", "Tabela progressiva"],
              ["IRRF", "Tabela progressiva", "1,5% / 4,8% conforme atividade", "Tabela progressiva"],
              ["Provisão de férias e 13º", "Não", "Não", "Sim (regime de competência — NBC TG 25)"],
            ]}
          />

          <Callout kind="info" label="Efeito CEBAS, em uma linha">
            <p>
              <strong>OSC com CEBAS</strong>: cota patronal 20%, SAT/RAT e Sistema S
              <strong> caem para zero</strong> nos regimes RPA e CLT. O FGTS continua devido na
              CLT (não há imunidade). PJ não tem encargo previdenciário sobre o pagamento.
            </p>
          </Callout>

          <h2>Por que três trilhos paralelos</h2>
          <p>
            A imagem útil: pense em três trilhos paralelos que partem da mesma estação (cadastro
            do colaborador) e seguem em direções com regras de circulação próprias. A locomotiva
            (folha mensal) só pode andar no trilho compatível, sob pena de descarrilar (passivo
            trabalhista, fiscal ou tributário).
          </p>

          <Callout kind="warn" label="O grande risco operacional">
            <p>
              <strong>Tratar uma pessoa em um regime indevido</strong> (por exemplo, manter como PJ
              um médico que tem todos os requisitos de empregado CLT) é um dos riscos mais altos
              da operação. O Ministério Público do Trabalho atua ativamente em desconfigurar
              pejotização — passivo retroativo, encargos não pagos, indenizações.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Três regimes coexistem: RPA, PJ e CLT.",
        "Cada um tem encargos, retenções, riscos e obrigações próprias.",
        "Imunidade CEBAS zera cota patronal de INSS, SAT/RAT e Sistema S em RPA e CLT.",
        "FGTS na CLT continua devido — não há imunidade.",
        "Tratar pessoa em regime errado = passivo trabalhista grave.",
      ],
      glossarioLicao: [
        ["RPA", "Recibo de Pagamento Autônomo — formaliza pagamento a pessoa física sem vínculo."],
        ["PJ", "Pessoa Jurídica — empresa contratada como prestadora."],
        ["CLT", "Consolidação das Leis do Trabalho — regime de emprego formal."],
        ["MPT", "Ministério Público do Trabalho — fiscaliza relações de trabalho."],
      ],
    },

    {
      id: "m06-l02",
      titulo: "Regime RPA — quando o autônomo é autônomo de verdade",
      umaLinha:
        "RPA é para quem presta serviço sem subordinação habitual — médico plantonista esporádico é o caso clássico. Encargos: INSS empregado 11%, IRPF, possível ISS; e cota patronal 20% se a OSC não tem CEBAS.",
      porque:
        "É o regime mais comum em médicos plantonistas em OSCs de saúde. E é também o mais sensível à descaracterização para vínculo de emprego.",
      fonte: "03-pessoas-rh/clt-aplicada/regimes-contratacao-osc-saude.md (§2)",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            <strong>RPA</strong> = Recibo de Pagamento Autônomo. É o documento que formaliza o
            pagamento a uma <strong>pessoa física que presta serviço sem subordinação habitual</strong>
            — ou seja, sem o vínculo característico de uma relação de emprego.
          </p>

          <h2>Os requisitos legais — quem cabe em RPA</h2>
          <Tbl
            head={["Norma", "Conteúdo"]}
            rows={[
              ["CLT art. 3º", "Define o que NÃO é vínculo: ausência de subordinação habitual, pessoalidade ou onerosidade características de relação celetista"],
              ["Lei 8.212/91 art. 22, III", "Cota patronal de 20% sobre remuneração de contribuintes individuais"],
              ["Lei 8.212/91 art. 21", "INSS do segurado: 11% sobre o valor recebido, limitado ao teto do RGPS"],
              ["CF art. 195, §7º + LC 187/2021", "OSC com CEBAS é IMUNE da cota patronal de 20%, SAT/RAT e Sistema S"],
              ["RIR/2018", "IRPF retido conforme tabela progressiva"],
              ["LC 116/2003", "ISS retido pelo tomador conforme legislação municipal — em geral, autônomos PF não geram retenção, mas há municípios que exigem"],
            ]}
          />

          <h2>Como o pagamento se monta</h2>
          <Callout kind="ex" label="Exemplo numérico — médico plantonista, R$ 5.000 bruto">
            <p>
              Para uma OSC <strong>sem</strong> CEBAS:
            </p>
            <ul>
              <li>Bruto: R$ 5.000,00</li>
              <li>(-) INSS empregado 11% sobre teto: ~R$ 786,00 (limitado ao teto do RGPS)</li>
              <li>(-) IRPF (tabela progressiva): conforme tabela RFB</li>
              <li>(-) ISS retido (se exigido pelo município): conforme alíquota local</li>
              <li><strong>= Líquido pago ao médico</strong></li>
              <li><strong>+ Cota patronal 20%</strong>: R$ 1.000,00 (encargo da OSC)</li>
              <li><strong>+ SAT/RAT + Sistema S</strong>: ~5% adicional (encargo da OSC)</li>
            </ul>
            <p>
              Para uma OSC <strong>com</strong> CEBAS: cota patronal de 20%, SAT/RAT e Sistema S
              caem para zero. Custo total da OSC = bruto.
            </p>
          </Callout>

          <h2>Documentos no cadastro do prestador</h2>
          <ul>
            <li>CPF, RG, CNH (cópia ou foto digital)</li>
            <li>CTPS (mesmo para autônomo, é frequente solicitar)</li>
            <li><strong>Órgão de classe</strong>: COREN (enfermagem), CRM (medicina), CRO (odontologia)
            — número, emissor, data de expedição, validade</li>
            <li>Banco para pagamento (agência, conta, chave PIX)</li>
            <li>Lotação (programa/unidade onde vai atuar)</li>
            <li>Função / cargo</li>
            <li>Data inicial do contrato</li>
          </ul>

          <h2>Validar regularidade no conselho de classe — antes de pagar</h2>
          <Callout kind="warn" label="Não pode pagar profissional inativo">
            <p>
              Pagar a um médico com <Term k="RT">RT</Term> (registro técnico) inativo no CRM, ou a
              um enfermeiro com inscrição vencida no COREN, é <strong>vulnerabilidade fiscalizatória</strong>.
              A regularidade no conselho deve ser verificada antes de cada pagamento, especialmente
              em renovações anuais.
            </p>
          </Callout>

          <h2>O risco real: descaracterização para CLT</h2>
          <Callout kind="danger" label="O sintoma trabalhista">
            <p>
              <strong>RPA recorrente</strong> (mesmo prestador, mesmas horas, mesmo local, ao
              longo de meses) com indícios de <strong>subordinação habitual</strong> é alvo
              direto do <Term k="MPT">MPT</Term>. Pode ser <strong>descaracterizado para CLT</strong>
              com efeitos retroativos: passivo de FGTS, INSS, férias, 13º, multa, etc.
            </p>
            <p>
              Linha de defesa: documentação contemporânea, termos de adesão claros, segregação
              operacional clara entre "plantão esporádico" e "trabalho fixo".
            </p>
          </Callout>
        </>
      ),
      recap: [
        "RPA é para autônomo PF sem subordinação habitual.",
        "Encargos: INSS empregado 11% (sobre teto), IRPF, possível ISS.",
        "Cota patronal de 20%, SAT/RAT e Sistema S são da OSC — zero se CEBAS.",
        "Cadastro exige documentos pessoais + órgão de classe (CRM, COREN, CRO).",
        "Risco principal: descaracterização para vínculo CLT por habitualidade.",
      ],
      glossarioLicao: [
        ["Subordinação habitual", "Sujeição contínua às ordens do empregador — característica clássica de vínculo CLT."],
        ["Teto do RGPS", "Limite máximo da contribuição ao Regime Geral da Previdência Social."],
        ["Pejotização", "Prática de contratar como PJ alguém que tem todos os elementos de empregado."],
      ],
    },

    {
      id: "m06-l03",
      titulo: "Regime PJ — pessoa jurídica prestando serviço",
      umaLinha:
        "PJ é a contratação por meio de empresa do prestador — comum em médicos especialistas. Não há cota patronal sobre a NF, mas há retenções federais e o risco trabalhista é alto em saúde.",
      porque:
        "É o regime mais delicado em saúde. O 'tema 725' do STF deu segurança jurídica à terceirização, mas a 'pejotização médica' segue sendo alvo do MPT.",
      fonte: "03-pessoas-rh/clt-aplicada/regimes-contratacao-osc-saude.md (§3)",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            No regime PJ, a OSC contrata uma <strong>empresa</strong> (pessoa jurídica) para
            prestar serviços. Em saúde, é típico para médicos especialistas com clínica própria
            e para serviços técnicos especializados.
          </p>

          <h2>Os requisitos legais</h2>
          <Tbl
            head={["Norma", "Conteúdo"]}
            rows={[
              ["Código Civil arts. 421 e ss.", "Liberdade contratual entre tomador e prestador PJ"],
              ["Lei 12.546/2011 e RIR/2018 art. 714/716", "IRRF 1,5% (serviços profissionais) ou 4,8% (serviços hospitalares NCM, em casos pontuais) — conferir CNAE"],
              ["IN RFB 1.234/2012 e atualizações", "Retenções de IR/CSLL/PIS/COFINS por entes públicos e equiparados"],
              ["STF — Tema 725 (RE 958.252)", "Terceirização de atividade-fim é lícita — abre espaço legal à contratação PJ na saúde"],
              ["Lei 12.842/2013 (Lei do Ato Médico)", "PJ contratada deve oferecer profissional habilitado"],
              ["STF — Tema 1118 (RE 688.267)", "Vinculação trabalhista de PJ formada por profissionais autônomos — analisado caso a caso"],
            ]}
          />

          <h2>Como funciona o pagamento</h2>
          <p>
            A PJ emite <strong>nota fiscal de serviços (NFS-e)</strong>, e a OSC paga conforme
            condições contratuais. Não há "folha" no sentido clássico — o pagamento de PJ
            <strong> não passa pela folha</strong>, vai direto pelo financeiro.
          </p>
          <p>
            A OSC tomadora pode ter que <strong>reter na fonte</strong> alguns tributos federais
            (IR, PIS, COFINS, CSLL conforme atividade), o que segue regras específicas para entes
            públicos e equiparados (IN RFB 1.234/2012).
          </p>

          <h2>Cadastro PJ</h2>
          <ul>
            <li>CNPJ válido (validação dos 14 dígitos)</li>
            <li>Data de abertura</li>
            <li>Banco, agência, conta, chave PIX</li>
            <li>Lotação e função</li>
            <li>Vínculo a contrato específico (id_contrato)</li>
          </ul>

          <h2>Os três pilares da defensibilidade</h2>
          <Callout kind="warn" label="Quando a PJ é defensável">
            <p>
              A contratação PJ se sustenta quando há <strong>três pilares</strong>:
            </p>
            <ol>
              <li><strong>Ausência de subordinação habitual</strong> (não há ordem direta cotidiana)</li>
              <li><strong>Prestação por estrutura empresarial real</strong> (não apenas o profissional)</li>
              <li><strong>Documentação cuidada</strong> (contrato, NF, ata, parecer jurídico)</li>
            </ol>
          </Callout>

          <Callout kind="danger" label="O risco principal">
            <p>
              A <strong>pejotização médica</strong> é o item de maior risco trabalhista da operação.
              Médico que mantém só sua "MEI" para receber, com plantões fixos, escala dada pela
              OSC, sem estrutura empresarial real — é o caso clássico que o MPT desconfigura para
              vínculo CLT.
            </p>
            <p>
              A operação BPO <strong>registra</strong> o vínculo PJ, mas <strong>não decide</strong>
              se é defensável — essa é uma decisão jurídica que cabe ao cliente e ao seu
              assessoramento jurídico próprio.
            </p>
          </Callout>

          <h2>Atenção a gaps de UI/processos</h2>
          <p>
            Em muitas operações:
          </p>
          <ul>
            <li>Não há <strong>cálculo automatizado</strong> de retenções federais para PJ no módulo de folha</li>
            <li>Falta validação de habilitação profissional (CRM, COREN) do sócio responsável técnico</li>
            <li>Não há tela específica para EFD-Reinf das retenções</li>
          </ul>
          <p>
            Esses gaps precisam ser supridos por controles paralelos.
          </p>
        </>
      ),
      recap: [
        "PJ é a contratação de uma empresa prestadora — comum em médicos especialistas.",
        "Pagamento via NFS-e; não há cota patronal sobre a NF.",
        "Pode haver retenção federal de IR/PIS/COFINS/CSLL (IN RFB 1.234/2012).",
        "STF Tema 725 admite terceirização inclusive em atividade-fim.",
        "Risco principal: pejotização médica — exige três pilares de defesa.",
        "BPO registra; cliente decide se é defensável.",
      ],
      glossarioLicao: [
        ["NFS-e", "Nota Fiscal de Serviços eletrônica."],
        ["CNAE", "Classificação Nacional de Atividades Econômicas — define enquadramento do serviço."],
        ["Tema 725 (STF)", "Decisão que reconheceu a licitude da terceirização inclusive em atividade-fim."],
        ["Pejotização médica", "Contratar como PJ médico que tem requisitos de empregado."],
      ],
    },

    {
      id: "m06-l04",
      titulo: "Regime CLT — emprego formal",
      umaLinha:
        "CLT é o regime de emprego formal — quadro permanente, com FGTS sempre devido, INSS, IRRF, férias, 13º, jornada regulamentada e estabilidades específicas.",
      porque:
        "É o regime que cobre a maior parte do quadro fixo (enfermagem, técnicos, administrativo) e o que tem mais regras a observar mensalmente.",
      fonte: "03-pessoas-rh/clt-aplicada/regimes-contratacao-osc-saude.md (§4) · 01-legislacao/trabalhista/clt-aplicada-osc-saude.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>CLT — Consolidação das Leis do Trabalho</strong> (Decreto-Lei 5.452/1943)
            é o marco central da relação de emprego no Brasil. Para uma OSC gestora de saúde, é
            o regime que cobre a maior parte da equipe permanente (enfermagem, técnicos,
            administrativo). Foi profundamente alterada pela <strong>Reforma Trabalhista (Lei
            13.467/2017)</strong>.
          </p>

          <h2>Modalidades de contrato em saúde-OSC</h2>
          <Tbl
            head={["Modalidade", "Quando se aplica"]}
            rows={[
              ["Prazo indeterminado", "Regra geral — a maioria dos contratos"],
              ["Prazo determinado", "Substituição transitória; contrato de experiência (até 90 dias)"],
              ["Trabalho intermitente (Lei 13.467/2017)", "Plantonista pontual, eventos"],
              ["Tempo parcial", "Funções com jornada reduzida (até 30h/sem ou 26h/sem com extras)"],
              ["Teletrabalho (arts. 75-A a 75-E)", "Funções administrativas, telessaúde"],
            ]}
          />

          <h2>Jornada de trabalho — regra geral e o caso 12x36</h2>
          <Tbl
            head={["Tema", "Regra"]}
            rows={[
              ["Jornada padrão", "8 horas/dia, 44 horas/semana"],
              ["Hora extra", "Até 2 horas/dia, adicional mínimo 50%"],
              ["Escala 12x36", "12 horas trabalho + 36 horas descanso. Permitida em saúde por convenção ou acordo coletivo (art. 59-A) — modelo predominante em hospitais e UPAs"],
              ["Descanso entre jornadas", "Mínimo 11 horas"],
              ["Intervalo intrajornada", "1h (jornadas acima de 6h)"],
              ["Adicional noturno", "Mínimo 20% sobre hora diurna"],
            ]}
          />

          <h2>Adicionais comuns em saúde</h2>
          <Tbl
            head={["Adicional", "Base legal", "Aplicação"]}
            rows={[
              ["Insalubridade", "CLT art. 192", "10%, 20% ou 40% sobre o salário-mínimo (regra geral, com debates jurisprudenciais sobre base de cálculo)"],
              ["Periculosidade", "CLT art. 193", "30% do salário-base (algumas atividades específicas)"],
              ["Adicional noturno", "CLT art. 73", "20% sobre hora diurna"],
              ["Gratificação de função", "Estatutário/contratual", "Comum em supervisão e coordenação"],
            ]}
          />

          <h2>Estabilidades</h2>
          <Tbl
            head={["Hipótese", "Base legal", "Período"]}
            rows={[
              ["Gestante", "ADCT art. 10, II, 'b'", "Da confirmação até 5 meses após o parto"],
              ["Acidente do trabalho", "Lei 8.213/1991 art. 118", "12 meses após cessação do auxílio-doença acidentário"],
              ["Dirigente sindical", "CF art. 8º, VIII", "Do registro até 1 ano após o mandato"],
              ["Membro da CIPA", "CLT art. 165", "Do registro até 1 ano após o mandato"],
            ]}
          />

          <h2>Rescisão — modalidades</h2>
          <Tbl
            head={["Modalidade", "Aviso", "Multa FGTS", "Levantamento FGTS", "Seguro-desemprego"]}
            rows={[
              ["Sem justa causa pelo empregador", "Sim (proporcional)", "40%", "Sim", "Sim"],
              ["Pedido de demissão", "Sim (do empregado)", "Não", "Não", "Não"],
              ["Justa causa", "Não", "Não", "Não", "Não"],
              ["Comum acordo (art. 484-A)", "Metade", "20%", "Até 80%", "Não"],
              ["Término de contrato a prazo", "Não (regra)", "Conforme caso", "Sim", "Conforme caso"],
            ]}
          />

          <h2>O que faz a CLT pesar mais que os outros regimes</h2>
          <Callout kind="info" label="Encargos exclusivos do CLT">
            <ul>
              <li><strong>FGTS 8%</strong> — sempre devido, sem imunidade nem mesmo com CEBAS</li>
              <li><strong>Provisão de férias e 13º</strong> — mensal, regime de competência (NBC TG 25)</li>
              <li><strong>Encargos sobre férias e 13º</strong> — INSS e SAT/RAT (zero se CEBAS), FGTS sempre</li>
              <li><strong>Pisos salariais</strong> da categoria (CCT/ACT) — atenção à Lei 14.434/2022 da enfermagem</li>
            </ul>
          </Callout>

          <Callout kind="warn" label="Atenção: pisos da enfermagem">
            <p>
              A <strong>Lei 14.434/2022</strong> instituiu piso salarial nacional da Enfermagem.
              Sua aplicação foi <strong>condicionada por decisões do STF</strong> (ADI 7.222 e
              correlatas) à indicação de fontes de recursos — especialmente para entes públicos e
              entidades sem fins lucrativos com recurso público. Acompanhar a jurisprudência
              atualizada para entender se é aplicável no caso da OSC.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "CLT é o regime de emprego formal — cobre a maior parte do quadro permanente.",
        "Reformada profundamente pela Lei 13.467/2017 (Reforma Trabalhista).",
        "Escala 12x36 é predominante em saúde, com base em norma coletiva (art. 59-A).",
        "Adicionais relevantes: insalubridade (10/20/40%), periculosidade (30%), noturno (20%).",
        "Estabilidades: gestante (5 meses pós-parto), acidente (12 meses), CIPA (1 ano), dirigente sindical.",
        "FGTS 8% sempre devido, mesmo com CEBAS. Provisão de férias e 13º mensal.",
      ],
      glossarioLicao: [
        ["CLT", "Consolidação das Leis do Trabalho — Decreto-Lei 5.452/1943."],
        ["Reforma Trabalhista", "Lei 13.467/2017 — alterou ampla parte da CLT."],
        ["Escala 12x36", "12 horas de trabalho seguidas de 36 horas de descanso, exige norma coletiva."],
        ["CIPA", "Comissão Interna de Prevenção de Acidentes."],
        ["CCT/ACT", "Convenção Coletiva de Trabalho / Acordo Coletivo de Trabalho."],
      ],
    },

    {
      id: "m06-l05",
      titulo: "Voluntariado — quando é legítimo e quando é armadilha",
      umaLinha:
        "Voluntário é pessoa física que presta serviço gratuito formalizado por termo de adesão (Lei 9.608/1998) — sem vínculo empregatício. Mas habitualidade em função de produção é armadilha.",
      porque:
        "Voluntariado mal feito vira passivo trabalhista. E o item 19 da ITG 2002 ainda exige que a OSC mensure e divulgue contabilmente o trabalho voluntário.",
      fonte: "01-legislacao/voluntariado/lei-9608-1998-voluntariado.md",
      ultimaRevisao: "2026-04-29",
      status: "vigente",
      render: () => (
        <>
          <p>
            A <strong>Lei nº 9.608/1998</strong> disciplina o serviço voluntário. Lei concisa, com
            apenas 5 artigos, mas com efeito relevante: o voluntariado bem feito não gera vínculo
            empregatício nem obrigação trabalhista, previdenciária ou afim.
          </p>

          <h2>O que é serviço voluntário, na lei</h2>
          <p>
            Atividade <strong>não remunerada</strong> prestada por pessoa física a entidade pública
            ou a instituição privada de fins não lucrativos, com objetivos:
          </p>
          <ul>
            <li>Cívicos</li>
            <li>Culturais</li>
            <li>Educacionais</li>
            <li>Científicos</li>
            <li>Recreativos</li>
            <li><strong>Assistência à pessoa</strong> (alterado pela Lei 13.297/2016, antes era "assistência social, inclusive mutualidade")</li>
          </ul>

          <h2>Os requisitos da legitimidade</h2>
          <Tbl
            head={["Requisito", "Detalhe"]}
            rows={[
              ["Atividade não remunerada", "Sem contraprestação financeira"],
              ["Termo de adesão", "Documento formal com objeto e condições"],
              ["Sem subordinação habitual", "Não tem chefe, escala fixa, ordem direta cotidiana"],
              ["Atividade compatível", "Dentro das áreas listadas"],
              ["Entidade beneficiária qualificada", "Pública ou privada sem fins lucrativos"],
            ]}
          />

          <h2>O ressarcimento de despesas é permitido</h2>
          <p>
            O voluntário <strong>pode ser ressarcido</strong> por despesas comprovadamente
            realizadas (transporte, alimentação) — desde que com comprovação. O que não pode é
            ter "ajuda de custo" fixa sem comprovação — isso descaracteriza para remuneração.
          </p>

          <h2>Em saúde-OSC — onde aparece</h2>
          <p>
            OSCs gestoras de saúde <strong>raramente</strong> operam com voluntários em larga
            escala — a operação assistencial pesada é feita por profissionais contratados
            (CLT ou RPA). Quando aparece, costuma ser em:
          </p>
          <ul>
            <li>Programas comunitários (campanhas de vacinação, grupos educativos)</li>
            <li>Atividades de apoio (humanização, recreação em pediatria)</li>
            <li>Conselhos consultivos e mobilização</li>
          </ul>

          <h2>Os erros que viram passivo</h2>
          <Callout kind="danger" label="Sintomas trabalhistas no 'voluntariado'">
            <ul>
              <li><strong>Termo de adesão genérico ou ausente</strong> — descaracterização fácil</li>
              <li><strong>Médico que "voluntária" em plantão fixo</strong> (todo sábado à noite) — alvo direto do MPT</li>
              <li><strong>Habitualidade e subordinação</strong> presentes — sintomas trabalhistas clássicos</li>
              <li><strong>Valor fixo de "ajuda de custo"</strong> sem comprovação — caracteriza remuneração disfarçada</li>
            </ul>
          </Callout>

          <h2>O lado contábil: item 19 da ITG 2002</h2>
          <Callout kind="info" label="O que a contabilidade exige">
            <p>
              A <strong>ITG 2002 (R1), item 19</strong>, exige que a OSC <strong>mensure e divulgue</strong>
              o trabalho voluntário recebido — pelo <strong>valor justo dos serviços</strong>,
              registrado como <strong>receita e despesa correspondente</strong> (efeito neutro
              no resultado), com divulgação em nota explicativa.
            </p>
            <p>
              Mesmo que poucos profissionais voluntariem, o valor desse trabalho aparece nas
              demonstrações.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Voluntariado: atividade não remunerada com termo de adesão (Lei 9.608/1998).",
        "Áreas: cívica, cultural, educacional, científica, recreativa, assistência à pessoa.",
        "Ressarcimento de despesas comprovadas é permitido; ajuda de custo fixa não.",
        "Sintomas trabalhistas (habitualidade, subordinação) descaracterizam.",
        "ITG 2002 item 19: valor do trabalho voluntário deve ser mensurado e divulgado.",
      ],
      glossarioLicao: [
        ["Termo de adesão", "Documento que formaliza a relação voluntária (objeto, condições, duração)."],
        ["Ressarcimento de despesas", "Reembolso de gastos comprovados — não é remuneração."],
        ["Habitualidade", "Repetição regular da atividade — sintoma trabalhista clássico."],
      ],
    },
  ],
};
