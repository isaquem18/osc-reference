/* MÓDULO 16 — Governança e operação interna
   Fontes:
   - 03-pessoas-rh/politicas-internas/papeis-governanca-osc.md
   - 03-pessoas-rh/politicas-internas/assinatura-digital-pin.md
   - 03-pessoas-rh/politicas-internas/modelos-contrato-prestador.md */

const MODULO_16 = {
  id: "m16",
  numero: 16,
  icone: "🏛️",
  titulo: "Governança e operação interna",
  licoes: [
    {
      id: "m16-l01",
      titulo: "Papéis e segregação de funções",
      umaLinha:
        "Quem cadastra não aprova; quem aprova não paga; quem paga não concilia. Acesso por mínimo necessário (LGPD). Auditor independente só lê. Trilha de auditoria registra tudo.",
      porque:
        "Sem segregação de funções, qualquer pessoa pode cadastrar prestador fictício, lançar valor e pagar — fraude clássica. A matriz de permissões é a primeira linha de defesa.",
      fonte: "03-pessoas-rh/politicas-internas/papeis-governanca-osc.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A operação de uma OSC envolve <strong>recursos públicos</strong>, decisões sobre
            pagamento a terceiros e assinatura de documentos com efeito jurídico. A boa prática
            (e em vários casos a exigência legal — MROSC, CEBAS, Lei Anticorrupção) é
            <strong> segregação de funções</strong>.
          </p>

          <h2>Os princípios da segregação</h2>
          <Tbl
            head={["Princípio", "Aplicação"]}
            rows={[
              ["Quem cadastra ≠ quem aprova", "Operador cadastra; coordenador aprova lançamento"],
              ["Quem aprova ≠ quem paga", "Aprovação financeira é da diretoria; pagamento é operacional"],
              ["Quem paga ≠ quem concilia", "Conciliação é do contábil/auditor"],
              ["Acesso por mínimo necessário", "LGPD princípio da minimização"],
              ["Trilha de auditoria", "Toda operação relevante registra autor + data"],
            ]}
          />

          <h2>Camadas de papel em uma OSC típica</h2>

          <h3>Papéis estatutários (do Código Civil)</h3>
          <ul>
            <li>Assembleia Geral / Conselho Curador (órgão soberano)</li>
            <li>Conselho de Administração (em OS — Lei 9.637, art. 4º)</li>
            <li>Diretoria executiva</li>
            <li>Conselho Fiscal</li>
          </ul>

          <h3>Papéis operacionais (no sistema)</h3>
          <Tbl
            head={["Papel sugerido", "Permissões em alto nível", "Justificativa"]}
            rows={[
              ["Diretor administrativo-financeiro", "Tudo, exceto auditoria final", "Decisão executiva"],
              ["Coordenador de DP/RH", "Cadastro/edição em prestadores e folha; sem prestação de contas", "Foco operacional"],
              ["Operador BPO (externo)", "Cadastro em folha, prestadores; SEM excluir; prestação de contas: criar/editar (não publicar)", "Operação delegada"],
              ["Contador responsável", "Tudo em folha e prestação; SEM cadastro de usuários", "Responsabilidade técnica"],
              ["Auditor / Conselho fiscal", "APENAS leitura — em todas as features", "Independência"],
              ["Diretoria executiva (assinante)", "Acesso à prestação para assinar (com PIN); leitura nas demais", "Decisão executiva final"],
            ]}
          />

          <h2>Matriz de Rastreabilidade — ações sensíveis</h2>
          <Tbl
            head={["Ação", "Papel sugerido", "Risco se mal segregado"]}
            rows={[
              ["Criar usuário", "Configurador OSC", "Acesso indevido"],
              ["Atribuir permissões", "Configurador OSC", "Esculhambação da matriz"],
              ["Cadastrar contrato", "Gestor OSC", "Pagamentos para contrato fictício"],
              ["Cadastrar prestador", "Operador → Coordenador valida", "Beneficiário fraudulento"],
              ["Lançar valores na folha", "Operador → Coordenador valida", "Pagamento errado"],
              ["Aprovar autorização (lotação)", "Gestor responsável", "Pagamento sem aprovação documental"],
              ["Fechar folha", "Coordenador / Diretor", "Lançamentos posteriores impossíveis"],
              ["Reabrir folha", "APENAS papéis altos", "Manipulação após fechamento"],
              ["Gerar remessa FENABRAN", "Operador (gera) → Diretor (envia ao banco)", "Pagamento desviado"],
              ["Conciliar retorno", "Contador / Auditor", "Falha não detectada"],
              ["Criar prestação de contas", "Coordenador / Contador", "Documento incompleto"],
              ["Enviar para assinatura", "Coordenador", "Documento não revisado"],
              ["Assinar prestação (com PIN)", "Diretor / Assinante autorizado", "Vinculação jurídica indevida"],
              ["Reabrir prestação", "Papel alto", "Adulteração após publicação"],
            ]}
          />

          <h2>Cuidados que valem dinheiro</h2>
          <Callout kind="warn" label="Prática">
            <ol>
              <li><strong>Senioridade ≠ acesso total</strong>. O presidente raramente precisa criar/excluir registros operacionais. Princípio da minimização.</li>
              <li><strong>BPO é operador (LGPD)</strong>. Contrato com cláusulas LGPD obrigatórias.</li>
              <li><strong>Auditor independente</strong> deve ter perfil <strong>só leitura</strong> — para preservar independência.</li>
              <li><strong>Reabrir folha ou prestação</strong> é exceção. Logar e exigir justificativa.</li>
              <li><strong>Revisão semestral</strong> da matriz: pessoas mudam de função; permissões precisam acompanhar.</li>
            </ol>
          </Callout>

          <Callout kind="danger" label="Riscos comuns">
            <ul>
              <li>Matriz herdada do "configurador inicial" sem revisão — todos com permissão excessiva</li>
              <li>Login compartilhado entre operadores — invalida a trilha de auditoria</li>
              <li>Reabertura de folha sem registro de motivo — janela de manipulação</li>
              <li>Auditor com poder de edição — viola independência</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "Segregação: quem cadastra ≠ aprova ≠ paga ≠ concilia.",
        "LGPD princípio da minimização — acesso por mínimo necessário.",
        "Auditor independente: SOMENTE leitura.",
        "Trilha de auditoria: quem fez o quê, quando.",
        "Reabrir folha/prestação é exceção — logar com justificativa.",
        "Revisão semestral da matriz de permissões é boa prática.",
      ],
      glossarioLicao: [
        ["Segregação de funções", "Distribuição de etapas críticas em pessoas distintas para prevenir fraude."],
        ["Trilha de auditoria", "Log de quem fez cada operação relevante, com data e hora."],
        ["Princípio da minimização", "Tratar apenas os dados estritamente necessários (LGPD)."],
        ["Conselho Fiscal", "Órgão estatutário de fiscalização interna da OSC."],
      ],
    },

    {
      id: "m16-l02",
      titulo: "Assinatura digital, certificado e PIN",
      umaLinha:
        "Prestação de contas exige assinatura com efeito jurídico — certificado digital ICP-Brasil A1 + PIN pessoal + segmentação por área no PDF + verificação pública (transparência).",
      porque:
        "Assinatura jurídica é o que dá força à prestação de contas. Certificado vencido, PIN compartilhado ou ausência de segmentação por área comprometem validade.",
      fonte: "03-pessoas-rh/politicas-internas/assinatura-digital-pin.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            A prestação de contas (especialmente sob MROSC ou contrato de gestão) precisa ser
            assinada por dirigentes com <strong>efeito jurídico vinculante</strong>. O fluxo
            típico combina: certificado digital A1, PIN pessoal, segmentação por área no PDF
            e verificação pública.
          </p>

          <h2>Os 3 níveis de assinatura eletrônica (Lei 14.063/2020)</h2>
          <Tbl
            head={["Tipo", "Conteúdo", "Quando exige"]}
            rows={[
              ["Simples", "Identificação por nome + ato (ex.: clique em 'concordo')", "Atos de baixo impacto"],
              ["Avançada", "Vínculo unívoco com signatário + detecção de alteração", "Atos de impacto moderado"],
              ["Qualificada", "Certificado ICP-Brasil", "Atos com presunção legal de autenticidade plena (MP 2.200-2/2001)"],
            ]}
          />
          <Callout kind="info" label="A qualificada vale como manuscrita">
            <p>
              A <strong>assinatura qualificada</strong> é a única com presunção de autenticidade
              equivalente à manuscrita firmada com reconhecimento de firma. As demais têm
              validade, mas precisam de prova adicional em caso de questionamento.
            </p>
          </Callout>

          <h2>Quadro normativo</h2>
          <Tbl
            head={["Norma", "Conteúdo"]}
            rows={[
              ["MP 2.200-2/2001", "Institui ICP-Brasil; assinatura com certificado emitido por AC credenciada tem PRESUNÇÃO DE VERACIDADE"],
              ["Lei 14.063/2020", "Disciplina assinatura eletrônica em atos com ente público"],
              ["Decreto 10.543/2020", "Detalha padrões para Adm. Pública"],
              ["CC art. 219", "Declarações em documento particular escrito assinado presumem-se verdadeiras"],
              ["CPC art. 411", "Validade probatória do documento eletrônico"],
            ]}
          />

          <h2>O fluxo típico de assinatura</h2>
          <ol>
            <li><strong>Cadastro do certificado</strong> — usuário faz upload do certificado A1 (.pfx) com senha</li>
            <li><strong>Cadastro do PIN pessoal</strong> — 4-6 dígitos, com nome completo e CPF; expiração para forçar renovação</li>
            <li><strong>Segmentação por área</strong> — definir quem assina qual parte do PDF (página, coordenadas)</li>
            <li><strong>Envio para assinatura</strong> — sistema notifica os assinantes</li>
            <li><strong>Confirmação com PIN</strong> — backend valida PIN, combina com certificado, gera assinatura sobre a área</li>
            <li><strong>Rejeição com motivo</strong> — alternativa ao "assinar sem ler" (request adjustment)</li>
            <li><strong>Verificação pública</strong> — terceiros (cidadãos, fiscais) podem verificar a assinatura</li>
          </ol>

          <h2>O nível alcançado pelo fluxo OSCpro</h2>
          <Callout kind="success" label="Avançada por padrão; Qualificada com A1 ICP-Brasil">
            <p>
              O fluxo do OSCpro <strong>atinge nível "Avançada"</strong> (Lei 14.063 art. 4º, II)
              por padrão. <strong>Atinge "Qualificada"</strong> quando o certificado carregado é
              <strong> A1 ICP-Brasil válido</strong>. A diferença é importante: prestação de
              contas a ente público pode demandar a forma qualificada.
            </p>
          </Callout>

          <h2>Política recomendada</h2>
          <Callout kind="info" label="Resumo prático">
            <p><strong>Cadastro do certificado:</strong></p>
            <ul>
              <li>Apenas o próprio usuário faz upload (não delegado)</li>
              <li>Senha do A1 não armazenada localmente</li>
              <li>Lembrete 30 dias antes do vencimento (A1 vence em 1 ano)</li>
            </ul>
            <p><strong>PIN pessoal:</strong></p>
            <ul>
              <li>Mínimo 4 dígitos, não-trivial (não usar 0000, 1234, ano de nascimento)</li>
              <li>Trocar a cada N meses (definir política)</li>
              <li><strong>Nunca compartilhar</strong></li>
            </ul>
            <p><strong>Assinatura:</strong></p>
            <ul>
              <li>Conferir conteúdo antes de digitar PIN</li>
              <li>Revisar área atribuída (segmentação)</li>
              <li>Em caso de erro, usar Request Adjustment, não assinar</li>
              <li>Validar verificação pública após assinatura</li>
            </ul>
            <p><strong>Offboarding:</strong></p>
            <ul>
              <li>Desligar usuário primeiro no sistema</li>
              <li>Solicitar revogação de A1 emitido em nome do dirigente</li>
              <li>Auditar últimas operações</li>
            </ul>
          </Callout>

          <h2>Riscos comuns</h2>
          <Callout kind="danger" label="O que invalida a assinatura">
            <ul>
              <li>Certificado expirado assinando documento — assinatura inválida</li>
              <li>PIN compartilhado — quebra do não-repúdio</li>
              <li>Sem segmentação por área — todos os signatários "assinam tudo"</li>
              <li>Verificação pública não habilitada — viola transparência (Lei 13.019/14 art. 65)</li>
              <li>Rejeitar sem motivo claro — fragilidade probatória futura</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "Lei 14.063/2020: assinatura simples, avançada ou qualificada.",
        "Qualificada (ICP-Brasil) tem presunção de autenticidade plena (MP 2.200-2/2001).",
        "Fluxo: certificado A1 + PIN + segmentação por área + verificação pública.",
        "Certificado A1 vence em 1 ano — calendário de renovação é responsabilidade do dirigente.",
        "PIN é equivalente à assinatura manual — nunca compartilhar.",
        "Segmentação por área é juridicamente importante — signatário só responde pelo que assinou.",
      ],
      glossarioLicao: [
        ["ICP-Brasil", "Infraestrutura de Chaves Públicas Brasileira (MP 2.200-2/2001)."],
        ["Certificado A1", "Certificado digital em arquivo .pfx, válido por 1 ano."],
        ["Não-repúdio", "Garantia de que o signatário não pode negar a autoria."],
        ["AC credenciada", "Autoridade Certificadora vinculada à ICP-Brasil."],
      ],
    },

    {
      id: "m16-l03",
      titulo: "Modelos de contrato com prestadores",
      umaLinha:
        "Contratos com RPA, PJ e CLT exigem cláusulas distintas — para PJ, a defensibilidade contra pejotização vem de identificar RT, prestar por equipe e ter estrutura empresarial real.",
      porque:
        "Contrato bem feito é defesa contra descaracterização (PJ → CLT) e contra glosa (cláusulas exigidas pelo MROSC). Modelo desatualizado vira passivo.",
      fonte: "03-pessoas-rh/politicas-internas/modelos-contrato-prestador.md",
      ultimaRevisao: "2026-05-06",
      status: "vigente",
      render: () => (
        <>
          <p>
            Toda contratação (RPA, PJ ou CLT) exige <strong>contrato</strong>. Em uma OSC com
            dezenas a centenas de prestadores, manter contratos manuais é inviável e inseguro.
            A solução padrão é <strong>modelos versionáveis</strong> com geração automática
            por prestador ou em lote por função.
          </p>

          <h2>Cláusulas mínimas — comuns a qualquer regime</h2>
          <Tbl
            head={["Cláusula", "Norma", "Conteúdo essencial"]}
            rows={[
              ["Qualificação das partes", "CC art. 104", "Razão social/nome, CNPJ/CPF, endereço, representante"],
              ["Objeto", "CC art. 421", "Descrição clara do serviço, escopo"],
              ["Prazo e vigência", "CC + CLT art. 443 (CLT)", "Início, fim ou indeterminado, condições de prorrogação"],
              ["Local de prestação", "Operacional", "Endereço da unidade, programa, cidade"],
              ["Remuneração", "CLT/CC", "Valor, forma e periodicidade"],
              ["Reajuste", "CCT (CLT) ou contratual", "Índice (IPCA, IGPM) e periodicidade"],
              ["Obrigações do prestador", "CC + ética profissional", "Horários, atualização, conduta"],
              ["Obrigações da OSC tomadora", "CC", "Pagamento em dia, condições"],
              ["Confidencialidade e LGPD", "LGPD art. 50", "Tratamento de dados pessoais e sigilo profissional"],
              ["Resilição/Rescisão", "CC + CLT", "Hipóteses, prazos, multas"],
              ["Foro", "CPC art. 63", "Comarca para dirimir controvérsias"],
            ]}
          />

          <h2>Cláusulas específicas — RPA (autônomo PF)</h2>
          <Tbl
            head={["Cláusula", "Por quê"]}
            rows={[
              ["Ausência de subordinação habitual, pessoalidade e exclusividade", "Defesa contra descaracterização para CLT"],
              ["Forma de chamamento (escala/plantão)", "Demonstrar autonomia"],
              ["Horários e local — flexibilidade", "Idem"],
              ["Responsabilidade civil profissional", "Médico/enfermeiro responde pelo ato técnico"],
            ]}
          />

          <h2>Cláusulas específicas — PJ</h2>
          <Tbl
            head={["Cláusula", "Por quê"]}
            rows={[
              ["Identificação do RT (responsável técnico) habilitado no conselho", "Exigência legal para serviços de saúde"],
              ["Prestação por equipe da PJ (não exclusivamente o sócio)", "Defesa contra Tema 1118 STF"],
              ["Estrutura empresarial real (sede, equipe, capital)", "Idem"],
              ["Faturamento por nota fiscal de serviço", "Exigência fiscal"],
              ["Retenções aplicáveis (IRRF/PIS/COFINS/CSLL)", "IN RFB 1.234/2012"],
            ]}
          />

          <h2>Cláusulas específicas — CLT</h2>
          <Tbl
            head={["Cláusula", "Por quê"]}
            rows={[
              ["Função e CBO", "CLT + eSocial"],
              ["Jornada (incluindo escala 12x36 com referência a CCT)", "CLT art. 59-A (Reforma)"],
              ["Salário-base e adicionais", "CLT art. 457"],
              ["Período de experiência (até 90 dias)", "CLT art. 445"],
              ["Confidencialidade e propriedade intelectual", "LGPD + CC"],
              ["Disciplina (regulamento interno)", "Boas práticas"],
            ]}
          />

          <h2>Cláusulas exigidas pelo MROSC (quando aplicável)</h2>
          <Tbl
            head={["Cláusula", "Norma"]}
            rows={[
              ["Vínculo a parceria (contrato/termo)", "Lei 13.019/14 art. 42"],
              ["Despesas custeáveis", "Lei 13.019/14 art. 46 + Decreto 11.948/24"],
              ["Vedação a dirigente sem previsão", "Lei 13.019/14 + CEBAS"],
              ["Identificação do programa/lotação", "Operacional MROSC"],
            ]}
          />

          <h2>Boas práticas por regime — em uma frase</h2>

          <h3>RPA (autônomo PF)</h3>
          <ul>
            <li>Caracterizar prestação eventual / por demanda</li>
            <li>Evitar cláusulas que sugiram exclusividade</li>
            <li>Não fixar horário rígido</li>
            <li>Não usar termos como "empregado", "salário", "férias"</li>
            <li>Anexar termo de adesão ao plantão por mês (controle complementar)</li>
          </ul>

          <h3>PJ (saúde)</h3>
          <ul>
            <li>Qualificar a PJ (não apenas o sócio)</li>
            <li>Identificar o Responsável Técnico (RT)</li>
            <li>Mencionar possibilidade de substituição por outro profissional habilitado</li>
            <li>Vincular pagamento à apresentação de NF</li>
            <li>Detalhar retenções aplicáveis</li>
            <li>Cláusula de compliance (anticorrupção, LGPD)</li>
          </ul>

          <h3>CLT</h3>
          <ul>
            <li>Função, CBO, jornada (com referência a CCT)</li>
            <li>Salário-base + adicionais previstos</li>
            <li>Período de experiência (máx 90 dias — CLT art. 445)</li>
            <li>Confidencialidade</li>
            <li>Política interna referenciada</li>
          </ul>

          <Callout kind="danger" label="Riscos do modelo mal feito">
            <ul>
              <li>Modelo desatualizado — referências a normas revogadas</li>
              <li>Cláusula de pejotização disfarçada em PJ — convite para descaracterização</li>
              <li>Geração em lote sem revisão individual — cláusula que não cabe ao prestador específico</li>
              <li>Modelo sem placeholder de data — contrato sem vigência</li>
              <li>Sem versionamento — auditoria não consegue saber qual versão foi assinada</li>
            </ul>
          </Callout>
        </>
      ),
      recap: [
        "Toda contratação exige contrato — RPA, PJ ou CLT.",
        "Cláusulas mínimas comuns: partes, objeto, prazo, local, remuneração, obrigações, LGPD, foro.",
        "RPA: cuidado com sintomas de subordinação habitual.",
        "PJ: identificar RT, prestar por equipe, estrutura empresarial real (defesa contra Tema 1118 STF).",
        "CLT: função, CBO, jornada com CCT, salário, adicionais, experiência (máx 90 dias).",
        "Quando MROSC: vincular à parceria + despesas custeáveis + vedação a dirigente.",
      ],
      glossarioLicao: [
        ["RT (Responsável Técnico)", "Profissional habilitado responsável pela atividade técnica perante o conselho."],
        ["CBO", "Classificação Brasileira de Ocupações — código da função no eSocial."],
        ["Tema 1118 (STF)", "Decisão sobre vinculação trabalhista de PJ formada por profissionais autônomos — análise caso a caso."],
        ["Período de experiência", "Contrato CLT inicial de até 90 dias (CLT art. 445)."],
      ],
    },
  ],
};
