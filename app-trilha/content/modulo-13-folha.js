/* MÓDULO 13 — Folha de pagamento na prática
   Fontes:
   - 03-pessoas-rh/folha-encargos/configuracoes-folha-parametrizacao.md
   - 03-pessoas-rh/folha-encargos/calculo-rpa-taxa-gestao.md
   - 03-pessoas-rh/folha-encargos/calculo-folha-clt.md
   - 03-pessoas-rh/folha-encargos/calendario-mensal-folha.md */

const MODULO_13 = {
  id: "m13",
  numero: 13,
  icone: "💰",
  titulo: "Folha de pagamento na prática",
  licoes: [
    {
      id: "m13-l01",
      titulo: "Configuração da folha — as flags que mudam tudo",
      umaLinha:
        "Cada folha mensal recebe um conjunto de flags (incide_inss, tipo_inss, alíquota ISS, taxa de gestão) que decidem o cálculo — configurar errado gera glosa ou autuação.",
      porque:
        "É onde o status CEBAS, o município contratante e o regime de cada prestador entram no cálculo. A escolha errada não aparece no mesmo mês — aparece em fiscalização meses depois.",
      fonte: "03-pessoas-rh/folha-encargos/configuracoes-folha-parametrizacao.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Antes de lançar qualquer pagamento, a folha do mês precisa ser <strong>configurada</strong>.
            Essa configuração é um conjunto de "flags" que determinam o comportamento do cálculo
            — se haverá cota patronal, qual a alíquota de ISS, qual a taxa de gestão, etc.
          </p>

          <h2>Configurações da Folha de Prestadores (RPA)</h2>
          <Tbl
            head={["Campo", "Norma", "Função"]}
            rows={[
              ["mes_folha", "Regime de competência (NBC TG 26)", "Mês-base de competência"],
              ["incide_inss (sim/não)", "Lei 8.212/91 art. 22, III + LC 187/2021 art. 9º", "Define se cota patronal de 20% incide. DESLIGAR quando OSC tem CEBAS válido"],
              ["tipo_inss (numérico)", "Manual eSocial — códigos FPAS (Anexo Decreto 3.048/99)", "Identifica o regime previdenciário da folha; vincular ao CNAE da OSC"],
              ["incide_iss (sim/não)", "LC 116/2003 + lei municipal", "Define retenção de ISS pelo tomador. Em regra, RPA de PF não gera, mas alguns municípios exigem"],
              ["aliquota_iss", "Lei municipal", "Geralmente 2% a 5%; varia por município"],
              ["porcentagem_gerencial", "Cláusula contratual + Decreto 11.948/2024", "Taxa de gestão sobre o pagamento. Tipicamente 5-15%, com teto contratual"],
              ["unir_calculo", "Operacional", "Soma todos os lançamentos do mesmo CPF no mês — relevante para teto RGPS e tabela IRPF progressiva"],
              ["unir_rpa", "Operacional", "Gera UM RPA consolidado por prestador no mês"],
              ["especial", "Operacional", "Marca folha como 13º, rescisão, complemento"],
            ]}
          />

          <h2>Combinações típicas</h2>
          <Tbl
            head={["Cenário", "incide_inss", "incide_iss", "aliquota_iss", "porcentagem_gerencial"]}
            rows={[
              ["OSC com CEBAS, município X (ISS 5%)", "❌ Não", "✅ Sim", "5,00%", "conforme contrato"],
              ["OSC sem CEBAS, município Y (sem retenção ISS)", "✅ Sim", "❌ Não", "—", "conforme contrato"],
              ["OSC com CEBAS em adequação", "Conforme parecer", "Conforme município", "Conforme município", "Conforme contrato"],
            ]}
          />

          <h2>Configurações da Folha CLT</h2>
          <Tbl
            head={["Campo", "Norma", "Função"]}
            rows={[
              ["mes_folha", "Regime de competência", "Mês-base"],
              ["aliquota_fgts", "Lei 8.036/1990 art. 15", "Regra geral 8%; em casos específicos pode variar (afastamento, etc.)"],
              ["aliquota_fpas", "Anexo Decreto 3.048/99", "Alíquota associada ao código FPAS — variações para Sistema S"],
              ["porcentagem_gerencial", "Contrato + Decreto 11.948/2024", "Taxa de gestão (igual à folha RPA)"],
              ["tipo_inss", "Manual eSocial", "Código identifica regime previdenciário CLT"],
            ]}
          />
          <Callout kind="info" label="CLT vs RPA">
            <p>
              A folha CLT <strong>não tem</strong> a flag <code>incide_inss</code> — em CLT o
              INSS patronal é a regra (e a imunidade CEBAS é tratada no <code>tipo_inss</code>
              específico). O <code>aliquota_fgts</code> permite parametrizar casos especiais sem
              alterar a lei.
            </p>
          </Callout>

          <h2>Cuidados críticos</h2>
          <Callout kind="danger" label="Quatro erros que doem">
            <ol>
              <li>
                <strong>Trocar `incide_inss` em folha já em curso</strong> — invalida cálculos
                já feitos. Configurar uma vez no início.
              </li>
              <li>
                <strong>`aliquota_fgts` parametrizável é flexibilidade, não brecha</strong> —
                sempre usar 8% salvo casos legítimos.
              </li>
              <li>
                <strong>`tipo_inss` errado</strong> — gera DCTFWeb inconsistente, retrabalho
                na DIRBI, autuação possível.
              </li>
              <li>
                <strong>`porcentagem_gerencial` acima do teto contratual</strong> — glosa
                imediata em fiscalização.
              </li>
            </ol>
          </Callout>

          <h2>Conexão com CEBAS</h2>
          <Callout kind="warn" label="Validação cruzada">
            <p>
              A flag <code>incide_inss</code> controla o que aparece no <strong>cálculo da
              folha</strong>. A imunidade efetiva depende de <strong>CEBAS válido</strong>
              (LC 187/2021), atendimento aos requisitos do CTN art. 14 e correta declaração na
              ECF (Bloco U) e DIRBI. Se a OSC desligou <code>incide_inss</code> mas o CEBAS
              expirou, há cota patronal não recolhida — risco de autuação retroativa.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Folha começa por configuração de flags antes de qualquer lançamento.",
        "Folha RPA: incide_inss, tipo_inss, incide_iss, alíquota_iss, taxa_gestao, unir_calculo, unir_rpa.",
        "Folha CLT: alíquota_fgts (8% padrão), tipo_inss, taxa_gestao.",
        "CEBAS válido = desligar incide_inss (mas conferir validade do CEBAS!).",
        "Alíquota ISS varia por município — conferir lei municipal.",
        "Taxa de gestão acima do teto contratual = glosa.",
      ],
      glossarioLicao: [
        ["FPAS", "Código que identifica o Fundo da Previdência e Assistência Social — define enquadramento previdenciário."],
        ["Flag", "Configuração booleana que liga/desliga uma regra de cálculo."],
        ["Tipo de INSS", "Código numérico que define o regime previdenciário (relacionado ao CNAE)."],
      ],
    },

    {
      id: "m13-l02",
      titulo: "Cálculo do RPA — passo a passo",
      umaLinha:
        "RPA: bruto - INSS empregado 11% - IRPF tabela progressiva - eventual ISS = líquido. Cota patronal 20% (zero se CEBAS) é encargo da OSC. Taxa de gestão é abate adicional sobre o recurso da parceria.",
      porque:
        "É o cálculo mais comum em médico plantonista. Saber montar passo a passo dá segurança para auditar valores e responder a dúvidas dos prestadores.",
      fonte: "03-pessoas-rh/folha-encargos/calculo-rpa-taxa-gestao.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <h2>Os componentes do RPA</h2>
          <Tbl
            head={["Componente", "Norma", "Quem paga"]}
            rows={[
              ["Valor bruto (base)", "Lei 8.212/91 art. 21; RIR/2018", "Bruto contratado"],
              ["INSS empregado 11% (com teto)", "Lei 8.212/91 art. 21", "Retido do prestador"],
              ["IRPF tabela progressiva", "Lei 7.713/88 + RIR/2018", "Retido do prestador"],
              ["ISS retido (se aplicável)", "LC 116/2003 + lei municipal", "Retido do prestador"],
              ["Cota patronal INSS 20% (zero se CEBAS)", "Lei 8.212/91 art. 22, III + LC 187/2021", "Encargo da OSC"],
              ["Taxa de gestão", "Cláusula contratual + Decreto 11.948/2024", "Abate do recurso da parceria"],
            ]}
          />

          <h2>Exemplo numérico — médico plantonista</h2>
          <Callout kind="ex" label="Cenário 1: OSC COM CEBAS">
            <p>
              Médico plantonista, valor bruto do plantão R$ 2.000, sem dependentes,
              município com ISS 5% para autônomos, taxa de gestão contratual de 10%.
            </p>
            <Tbl
              head={["Item", "Valor", "Norma"]}
              rows={[
                ["Valor bruto", "R$ 2.000,00", "—"],
                ["(-) INSS empregado 11% sobre R$ 2.000", "R$ (220,00)", "Lei 8.212 art. 21"],
                ["(-) IRPF (base R$ 1.780, faixa progressiva)", "R$ (XX,XX)", "Tabela RFB vigente"],
                ["(-) ISS retido 5% sobre R$ 2.000", "R$ (100,00)", "LC 116 + lei municipal"],
                ["= Líquido recebido pelo prestador", "R$ ~1.6XX,00", "—"],
                ["+ Cota patronal INSS 20%", "R$ 0,00 (imune)", "LC 187/2021"],
                ["+ Taxa de gestão 10% sobre R$ 2.000", "R$ 200,00", "Contrato"],
                ["= Custo total para a parceria", "R$ 2.200,00", "Bruto + gestão"],
              ]}
            />
          </Callout>

          <Callout kind="ex" label="Cenário 2: mesmo plantão, OSC SEM CEBAS">
            <Tbl
              head={["Item", "Valor"]}
              rows={[
                ["Valor bruto", "R$ 2.000,00"],
                ["Retenções (INSS + IRPF + ISS)", "Iguais — saem do prestador"],
                ["Líquido prestador", "R$ ~1.6XX,00 (idêntico)"],
                ["+ Cota patronal INSS 20%", "R$ 400,00 (encargo da OSC)"],
                ["+ Taxa de gestão 10%", "R$ 200,00"],
                ["= Custo total para a parceria", "R$ 2.600,00"],
              ]}
            />
            <p>
              <strong>Diferença = R$ 400</strong> (18,2% mais caro para a parceria).
            </p>
          </Callout>

          <Callout kind="info" label="Em escala">
            <p>
              Em uma operação com 20 plantões/mês × R$ 2.000 = R$ 40.000 de bruto, a economia
              mensal com CEBAS é de <strong>R$ 8.000</strong> apenas em cota patronal — torna
              a manutenção da certificação financeiramente decisiva.
            </p>
          </Callout>

          <h2>Detalhe: por que `unir_calculo` importa</h2>
          <Callout kind="warn" label="Múltiplos lançamentos no mês">
            <p>
              Se o mesmo médico tem <strong>vários plantões no mesmo mês</strong>, ligar
              <code> unir_calculo</code> faz o sistema somar todas as bases para apurar
              <strong> uma única retenção</strong>. Isso é importante por dois motivos:
            </p>
            <ul>
              <li><strong>Teto RGPS</strong> para INSS empregado: cada plantão pode estar abaixo do teto, mas a soma estoura</li>
              <li><strong>Tabela progressiva IRPF</strong>: faixa correta é apurada sobre o total mensal</li>
            </ul>
            <p>Sem unir, há risco de retenção a menor — autuação na revisão.</p>
          </Callout>

          <h2>Geração do RPA físico</h2>
          <ul>
            <li>RPA individual ou em lote (por mês inteiro)</li>
            <li>Saída em PDF (ZIP quando lote)</li>
            <li>Acompanha o pagamento como documento fiscal</li>
            <li>Comprovante bancário deve ser anexado por prestador (controle interno)</li>
          </ul>
        </>
      ),
      recap: [
        "RPA = bruto - INSS empregado 11% (com teto) - IRPF (tabela) - eventual ISS = líquido.",
        "Cota patronal 20% é encargo da OSC — zero se CEBAS.",
        "Taxa de gestão = abate adicional do recurso da parceria, contratualmente limitada.",
        "unir_calculo = soma todos lançamentos do CPF no mês (importante para teto RGPS e IRPF progressivo).",
        "Sem CEBAS, custo do plantão é ~18% maior (cota patronal devida).",
      ],
      glossarioLicao: [
        ["Teto RGPS", "Valor máximo de salário-de-contribuição ao Regime Geral da Previdência Social."],
        ["Tabela progressiva", "Faixas de alíquotas crescentes conforme a base de cálculo."],
        ["Base de cálculo", "Valor sobre o qual a alíquota é aplicada para apurar o tributo."],
      ],
    },

    {
      id: "m13-l03",
      titulo: "Cálculo da Folha CLT — encargos, provisões, FGTS",
      umaLinha:
        "Folha CLT inclui adicionais (insalubridade, periculosidade, noturno), retenções (INSS, IRPF), encargos patronais (INSS 20%/zero CEBAS, SAT/RAT, Sistema S), FGTS 8% sempre, e provisões mensais de férias e 13º.",
      porque:
        "Folha CLT é mais complexa que RPA por causa das provisões e do FGTS. Ignorar provisões mensais distorce demonstrações; ignorar FGTS gera passivo fiscal grande.",
      fonte: "03-pessoas-rh/folha-encargos/calculo-folha-clt.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <h2>Componentes — visão geral</h2>
          <Tbl
            head={["Bloco", "Conteúdo"]}
            rows={[
              ["Salário-base + adicionais (bruto)", "Salário, insalubridade, periculosidade, noturno, gratificações"],
              ["Retenções do empregado", "INSS empregado (tabela), IRPF (tabela), descontos legais"],
              ["Encargos patronais", "INSS 20% (zero CEBAS), SAT/RAT (zero CEBAS), Sistema S (zero CEBAS), FGTS 8% (sempre)"],
              ["Provisões mensais", "Férias + 1/3, 13º, FGTS sobre eles, INSS sobre eles (zero CEBAS)"],
              ["Taxa de gestão", "Mesmo conceito do RPA"],
            ]}
          />

          <h2>Salário-base + adicionais</h2>
          <Tbl
            head={["Adicional", "Norma", "Quanto"]}
            rows={[
              ["Insalubridade", "CLT art. 192 + NR-15", "10%, 20% ou 40% sobre salário-mínimo (com debate jurisprudencial sobre base)"],
              ["Periculosidade", "CLT art. 193", "30% sobre salário-base"],
              ["Adicional noturno", "CLT art. 73", "Mínimo 20% sobre hora diurna"],
              ["Gratificação por função", "Estatutário/contratual", "Variável"],
            ]}
          />

          <h2>Retenções do empregado (descontos)</h2>
          <Tbl
            head={["Retenção", "Norma", "Como calcula"]}
            rows={[
              ["INSS empregado (tabela progressiva)", "Lei 8.212/91 art. 28 + Portaria MTPS anual", "Sobre valor_base; 4 faixas com alíquota efetiva progressiva"],
              ["IRPF mensal", "Lei 7.713/88 + RIR/2018", "5 faixas, dedução de dependentes e INSS"],
              ["Vale-transporte", "Lei 7.418/85", "Limite legal de 6% sobre salário"],
              ["Pensão alimentícia", "Lei 5.478/68 + Código Civil", "Conforme decisão judicial"],
            ]}
          />

          <h2>Encargos patronais</h2>
          <Tbl
            head={["Encargo", "Sem CEBAS", "Com CEBAS"]}
            rows={[
              ["Cota patronal INSS 20%", "Devida", "✅ Imune (LC 187/2021)"],
              ["SAT/RAT (1-3% × FAP)", "Devida", "✅ Imune"],
              ["Sistema S (~5,8%)", "Devida", "✅ Imune"],
              ["FGTS 8%", "Devido", "❌ Continua devido (não há imunidade)"],
            ]}
          />

          <Callout kind="warn" label="FGTS é direito do trabalhador">
            <p>
              FGTS não é tributo — é direito do trabalhador. Por isso, <strong>nem o CEBAS,
              nem a imunidade do art. 150 VI 'c'</strong> liberam a OSC do recolhimento.
            </p>
            <p>
              <strong>Multa rescisória</strong> de 40% sobre o saldo do FGTS na rescisão sem
              justa causa também é devida (Lei 8.036/90 art. 18, §1º).
            </p>
          </Callout>

          <h2>Provisões mensais (regime de competência — NBC TG 25)</h2>
          <Tbl
            head={["Provisão", "Norma", "Cálculo"]}
            rows={[
              ["Férias + 1/3 (1/12 ao mês)", "CLT arts. 129+ + CF art. 7º, XVII", "Salário + 1/3 ÷ 12 ao mês"],
              ["13º salário (1/12 ao mês)", "Lei 4.090/1962", "Salário ÷ 12 ao mês"],
              ["FGTS sobre férias e 13º", "Lei 8.036/90", "8% sobre as provisões"],
              ["INSS sobre férias e 13º (zero se CEBAS)", "Lei 8.212/91", "Cota patronal sobre as provisões"],
            ]}
          />

          <h2>Exemplo numérico — enfermeira CLT com CEBAS</h2>
          <Callout kind="ex" label="Cenário: salário R$ 5.000, sem dependentes, taxa de gestão 10%">
            <Tbl
              head={["Item", "Valor"]}
              rows={[
                ["Salário-base", "R$ 5.000,00"],
                ["Adicional de insalubridade 20% sobre piso", "R$ ~XXX (varia conforme NR-15)"],
                ["Valor bruto", "R$ 5.XXX"],
                ["(-) INSS empregado (tabela)", "R$ (XXX)"],
                ["(-) IRPF", "R$ (XXX)"],
                ["= Líquido empregado", "R$ ~3.XXX"],
                ["", ""],
                ["Encargos do empregador", ""],
                ["Cota patronal INSS 20%", "R$ 0,00 (imune CEBAS)"],
                ["SAT/RAT", "R$ 0,00 (imune)"],
                ["Sistema S ~5,8%", "R$ 0,00 (imune)"],
                ["FGTS 8%", "R$ ~410,00 (sempre devido)"],
                ["", ""],
                ["Provisões mensais (1/12)", ""],
                ["Férias + 1/3", "R$ ~XXX"],
                ["13º salário", "R$ ~XXX"],
                ["FGTS sobre férias e 13º", "R$ ~XXX"],
                ["", ""],
                ["Taxa de gestão 10%", "R$ ~5XX"],
              ]}
            />
            <p>
              Em OSC <strong>sem CEBAS</strong>, somariam-se ~29% sobre o bruto em INSS+SAT+Sistema S
              (~R$ 1.450 adicionais). Essa diferença é o que justifica a manutenção do CEBAS.
            </p>
          </Callout>

          <h2>Provisões fora da tela</h2>
          <Callout kind="info" label="Importante na operação BPO">
            <p>
              Em muitos sistemas, as provisões mensais não têm tela dedicada — são apuradas via
              backend e refletidas nas <strong>demonstrações contábeis</strong>. A operação BPO
              precisa garantir que <strong>a contabilidade</strong> registre as provisões
              mensalmente (NBC TG 25), mesmo que o frontend não tenha UI específica.
            </p>
          </Callout>

          <h2>Cuidado com rescisão</h2>
          <Callout kind="danger" label="Atenção operacional">
            <p>
              Se o sistema não tem fluxo dedicado de rescisão, esses cálculos costumam ser
              feitos por lançamentos pontuais — <strong>alto risco de erro</strong>. Recomenda-se
              validação manual com calculadora externa (TST, sindicato) até que o sistema tenha
              módulo dedicado.
            </p>
          </Callout>
        </>
      ),
      recap: [
        "Folha CLT = bruto (salário + adicionais) - retenções (INSS, IRPF) - descontos = líquido.",
        "Encargos patronais: cota patronal 20%, SAT/RAT, Sistema S — todos zero se CEBAS. FGTS 8% sempre.",
        "Provisões mensais (NBC TG 25): férias+1/3, 13º, FGTS sobre eles, INSS sobre eles (zero CEBAS).",
        "FGTS é direito, não tributo — não há imunidade.",
        "Multa rescisória 40% sobre FGTS na demissão sem justa causa.",
        "Sem CEBAS, encargos somam ~29% sobre o bruto em CLT.",
      ],
      glossarioLicao: [
        ["Provisão de férias", "Reconhecimento mensal proporcional do direito a férias do empregado."],
        ["Provisão de 13º", "Reconhecimento mensal proporcional do 13º salário."],
        ["NR-15", "Norma Regulamentadora que define atividades insalubres e graus."],
        ["Multa rescisória", "Indenização de 40% sobre o saldo do FGTS na demissão sem justa causa."],
      ],
    },

    {
      id: "m13-l04",
      titulo: "Calendário operacional mensal — disciplina temporal",
      umaLinha:
        "A folha mensal segue um cronograma com prazos rígidos: lançamentos no mês de competência, fechamento em D+1 a D+15, recolhimentos e acessórias até D+20, prestação de contas até fim do mês.",
      porque:
        "Atrasar uma fase bloqueia a próxima — efeito dominó. Conhecer o calendário evita correria de fim de mês e multas por atrasos.",
      fonte: "03-pessoas-rh/folha-encargos/calendario-mensal-folha.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Operar folha de uma OSC-saúde é <strong>disciplina temporal</strong>: cada obrigação
            tem prazo legal, e atrasar uma fase bloqueia a próxima. O fluxo geral organiza-se
            em três grandes blocos.
          </p>

          <h2>Visão de 3 blocos</h2>
          <Tbl
            head={["Antes do fechamento (durante o mês)", "Fechamento (D+1 a D+15 do mês seguinte)", "Após fechamento (D+16 a fim do mês)"]}
            rows={[
              ["Lançamentos contínuos (admissões, desligamentos, escalas, faltas, autorizações por lotação)", "Apuração e fechamento (conferência, lançamentos finais, geração de RPA/holerite, comprovantes, remessa FENABRAN)", "Recolhimento e acessórias (DARF, FGTS Digital, DIRBI, conciliação bancária, prestação de contas)"],
            ]}
          />

          <h2>Calendário-resumo (1 página)</h2>
          <Tbl
            head={["Quando", "Tarefa", "Norma / Sistema"]}
            rows={[
              ["M-30", "Configurar folha do mês M", "Sistema (criar folha)"],
              ["~M-1", "Lançamentos finais do mês M (variáveis, escala)", "Sistema"],
              ["M+1", "Conferência geral, fechamento de lançamentos", "Sistema"],
              ["M+1 a M+5", "Geração de RPA/holerite, remessa FENABRAN", "Sistema"],
              ["M+5 a M+10", "Pagamento bancário e conciliação", "Internet banking + sistema"],
              ["M+10", "Upload comprovantes e finalização", "Sistema"],
              ["M+15", "Fechamento eSocial S-1200, EFD-Reinf, DCTFWeb", "Externo"],
              ["M+15", "DARF de IRRF, INSS empregado retido", "Externo"],
              ["M+20", "FGTS Digital (CLT)", "Lei 8.036/90 (externo)"],
              ["M+20", "DIRBI (mês M-1, segundo mês subsequente)", "IN 2.198/2024 (externo)"],
              ["M+30", "Prestação de contas mensal por contrato", "Lei 13.019/2014 (sistema)"],
            ]}
          />

          <h2>As 7 etapas detalhadas</h2>

          <h3>Etapa 1 — Configuração (antes do início do mês)</h3>
          <ul>
            <li>Criar período da folha (RPA e/ou CLT)</li>
            <li>Configurar flags (vide lição anterior)</li>
            <li>(Opcional) importar de folha anterior</li>
          </ul>

          <h3>Etapa 2 — Lançamentos durante o mês (M-30 até fim do mês)</h3>
          <ul>
            <li>Cadastro de novo prestador (admissão) — gera evento eSocial S-2200 em CLT</li>
            <li>Lançamento de valores (RPA) por prestador</li>
            <li>Lançamento de gratificações/descontos</li>
            <li>Autorização por lotação (anexar PDF do gestor)</li>
            <li>Desligamento de empregado (CLT art. 477 + eSocial S-2299)</li>
            <li>Vale-transporte do mês seguinte (Lei 7.418/85 — antecipado)</li>
          </ul>

          <h3>Etapa 3 — Pré-fechamento (último dia do mês de competência)</h3>
          <ul>
            <li>Conferir todos os prestadores ativos</li>
            <li>Identificar prestadores sem comprovante</li>
            <li>Conferir gratificações/descontos pendentes</li>
          </ul>

          <h3>Etapa 4 — Fechamento (M+1 a M+5)</h3>
          <ul>
            <li>Conferência final de valores</li>
            <li>Geração de RPA/holerite em lote</li>
            <li>Exportação XLS para auditoria interna</li>
            <li>Geração de remessa FENABRAN (padrão CNAB)</li>
            <li>Envio da remessa ao banco (via internet banking)</li>
          </ul>

          <h3>Etapa 5 — Pagamento e comprovação (M+5 a M+10)</h3>
          <ul>
            <li>Pagamento bancário</li>
            <li>Conciliação do retorno bancário</li>
            <li>Upload de comprovantes (por prestador ou consolidado)</li>
            <li>Finalização automática quando todos os comprovantes presentes</li>
          </ul>

          <h3>Etapa 6 — Obrigações acessórias (até M+20)</h3>
          <Tbl
            head={["Obrigação", "Prazo legal"]}
            rows={[
              ["FGTS (CLT)", "Até dia 20 do mês subsequente (FGTS Digital)"],
              ["eSocial — eventos periódicos S-1200", "Conforme manual eSocial (geralmente até dia 15)"],
              ["EFD-Reinf", "Mensal — até dia 15 do MS"],
              ["DCTFWeb", "Mensal — até dia 15 do MS (após eSocial e EFD-Reinf)"],
              ["DARF (INSS, IRRF)", "Geralmente dia 20 ou data específica"],
              ["DIRBI", "Até dia 20 do segundo mês subsequente (IN 2.198/2024)"],
            ]}
          />

          <h3>Etapa 7 — Prestação de contas mensal (M+15 a fim do mês)</h3>
          <ul>
            <li>Demonstrativo da execução por contrato</li>
            <li>Conciliação bancária da conta específica</li>
            <li>Anexação de comprovantes</li>
            <li>Envio para assinatura digital</li>
            <li>Publicação na plataforma de transparência</li>
          </ul>

          <h2>Cuidados de produção</h2>
          <Callout kind="warn" label="Disciplina importa">
            <ol>
              <li><strong>Marcar todos os prazos no calendário</strong> com folga (feriados podem atrapalhar).</li>
              <li><strong>Não atrasar fechamento eSocial</strong>: o atraso bloqueia DCTFWeb, que bloqueia DARF — dominó.</li>
              <li><strong>Conferência tripla</strong>: RH × folha × backend; folha × extrato; demonstrativo × prestação.</li>
              <li><strong>Documentação contemporânea</strong>: subir comprovante imediatamente, não no fim do mês.</li>
              <li><strong>Vale-transporte é antecipado</strong>: o mês M+1 já deve ter sido provido até o final do mês M.</li>
            </ol>
          </Callout>
        </>
      ),
      recap: [
        "Calendário mensal: lançamentos durante o mês, fechamento M+1 a M+15, recolhimentos até M+20, prestação até fim do mês.",
        "FGTS recolhe até dia 20 (Lei 8.036/90, FGTS Digital).",
        "eSocial S-1200, EFD-Reinf, DCTFWeb até dia 15 do MS.",
        "DIRBI até dia 20 do segundo mês subsequente (IN 2.198/2024).",
        "Atrasar uma fase bloqueia a próxima — efeito dominó.",
        "Prestação de contas mensal por contrato fecha o ciclo.",
      ],
      glossarioLicao: [
        ["FENABRAN", "Padrão de remessa bancária CNAB (FEBRABAN)."],
        ["DARF", "Documento de Arrecadação de Receitas Federais — para pagamento de tributos federais."],
        ["Comprovante de pagamento", "Recibo bancário do pagamento ao prestador."],
      ],
    },
  ],
};
