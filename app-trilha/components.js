/* ============================================
   Componentes reutilizáveis da trilha
   ============================================ */

const { useState, useEffect, useMemo, useCallback, useRef } = React;

/* Símbolos com significado fixo em toda a trilha:
   ⚖️  base legal
   📊  demonstração contábil
   👥  pessoas / RH
   📅  prazo
   ⚠️  risco / atenção
   💰  rubrica financeira / valor
   ✅  obrigatório / permitido
   ❌  vedado
   📂  documento
   🏥  unidade de saúde
   🤝  parceria
   🧾  obrigação acessória
*/

function Sym({ kind, children }) {
  const map = {
    legal: "⚖️",
    demo: "📊",
    pessoas: "👥",
    prazo: "📅",
    risco: "⚠️",
    valor: "💰",
    ok: "✅",
    veta: "❌",
    doc: "📂",
    unidade: "🏥",
    parceria: "🤝",
    acessoria: "🧾",
  };
  return <span className="sym" aria-hidden="true">{map[kind] || children}</span>;
}

/* Caixa de destaque (callout) */
function Callout({ kind = "info", label, children }) {
  const labelMap = {
    info: label || "Para saber",
    warn: label || "Atenção",
    danger: label || "Risco",
    success: label || "Boa prática",
    ex: label || "Exemplo",
  };
  return (
    <div className={`callout callout-${kind}`}>
      <span className="callout-label">{labelMap[kind]}</span>
      {children}
    </div>
  );
}

/* Tabela simples — recebe headers e rows como arrays */
function Tbl({ head, rows }) {
  return (
    <table>
      <thead>
        <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* Termo do glossário com tooltip ao passar o mouse */
function Term({ k, children }) {
  const [open, setOpen] = useState(false);
  const def = (typeof GLOSSARIO !== "undefined" && GLOSSARIO[k]) || null;
  if (!def) return <>{children}</>;
  return (
    <span
      className="term"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
    >
      {children}
      {open && <span className="term-tooltip" role="tooltip">{def}</span>}
    </span>
  );
}

/* Bloco "Para lembrar" */
function Recap({ items }) {
  return (
    <div className="recap">
      <div className="recap-label">Para lembrar</div>
      <ul>
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  );
}

/* Glossário no fim da lição */
function GlossarioLicao({ pares }) {
  if (!pares || pares.length === 0) return null;
  return (
    <div className="lesson-glossary">
      <div className="lesson-glossary-label">Glossário desta lição</div>
      <dl>
        {pares.map(([t, d], i) => (
          <React.Fragment key={i}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </React.Fragment>
        ))}
      </dl>
    </div>
  );
}

/* Hook useLocalStorage simples */
function useLocalStorage(key, initial) {
  const [val, setVal] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) {
      return initial;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }, [key, val]);
  return [val, setVal];
}

/* Verifica se ultima_revisao está há mais de 6 meses ou status != vigente */
function precisaRevisar(licao) {
  if (!licao || !licao.ultimaRevisao) return false;
  if (licao.status && licao.status !== "vigente") return true;
  const data = new Date(licao.ultimaRevisao);
  if (isNaN(data)) return false;
  const hoje = new Date();
  const meses = (hoje.getFullYear() - data.getFullYear()) * 12 + (hoje.getMonth() - data.getMonth());
  return meses > 6;
}

/* ============================================
   Sidebar — lista de módulos colapsáveis
   ============================================ */

function Sidebar({ modulos, licaoAtualId, onSelectLicao, concluidas, onResetar }) {
  const [abertos, setAbertos] = useState(() => {
    const inicial = {};
    modulos.forEach((m, i) => { inicial[m.id] = i < 2; });
    return inicial;
  });

  // Garante que o módulo da lição atual fique aberto
  useEffect(() => {
    if (!licaoAtualId) return;
    const mod = modulos.find(m => m.licoes.some(l => l.id === licaoAtualId));
    if (mod && !abertos[mod.id]) {
      setAbertos(prev => ({ ...prev, [mod.id]: true }));
    }
  }, [licaoAtualId]);

  const totalLicoes = modulos.reduce((acc, m) => acc + m.licoes.length, 0);
  const totalConcluidas = modulos.reduce(
    (acc, m) => acc + m.licoes.filter(l => concluidas[l.id]).length, 0
  );
  const pct = totalLicoes ? Math.round(100 * totalConcluidas / totalLicoes) : 0;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Trilha OSC-Saúde</h1>
        <p className="sidebar-subtitle">
          Consultoria contábil e RH para Organizações da Sociedade Civil que gerenciam saúde municipal
        </p>
        <div className="sidebar-progress">Progresso geral</div>
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: pct + "%" }} />
        </div>
        <div className="progress-counter">{totalConcluidas} de {totalLicoes} lições concluídas</div>
      </div>

      <nav className="sidebar-nav">
        {modulos.map(mod => {
          const licoesConcluidas = mod.licoes.filter(l => concluidas[l.id]).length;
          const pctMod = mod.licoes.length ? 100 * licoesConcluidas / mod.licoes.length : 0;
          const aberto = abertos[mod.id];
          return (
            <div className="module-block" key={mod.id}>
              <button
                className="module-header"
                onClick={() => setAbertos(p => ({ ...p, [mod.id]: !p[mod.id] }))}
              >
                <span className="module-icon" aria-hidden="true">{mod.icone}</span>
                <span className="module-number">M{String(mod.numero).padStart(2, "0")}</span>
                <span className="module-title">{mod.titulo}</span>
                <span className={`module-chevron ${aberto ? "open" : ""}`}>▶</span>
              </button>
              <div className="module-progress-mini">
                <div className="module-progress-mini-fill" style={{ width: pctMod + "%" }} />
              </div>
              {aberto && (
                <ul className="lesson-list">
                  {mod.licoes.map(licao => (
                    <li className="lesson-item" key={licao.id}>
                      <button
                        className={`lesson-link ${licao.id === licaoAtualId ? "active" : ""}`}
                        onClick={() => onSelectLicao(licao.id)}
                      >
                        <span className={`lesson-mark ${concluidas[licao.id] ? "done" : ""}`}>
                          {concluidas[licao.id] ? "✓" : "○"}
                        </span>
                        <span>{licao.titulo}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        Progresso salvo neste navegador (localStorage).
        <button onClick={onResetar}>Reiniciar progresso</button>
      </div>
    </aside>
  );
}

/* ============================================
   Visualização de uma lição
   ============================================ */

function LessonView({ licao, modulo, indice, total, concluida, onToggleConcluida, onAnt, onProx }) {
  if (!licao) return null;
  const mostrarAlerta = precisaRevisar(licao);
  return (
    <article>
      <div className="crumb">
        Módulo {modulo.numero} · {modulo.titulo} · Lição {indice + 1} de {total}
      </div>
      <h1 className="lesson-title">{licao.titulo}</h1>
      {licao.umaLinha && (
        <div className="lesson-onelap">
          <span className="lesson-onelap-label">Em uma frase</span>
          {licao.umaLinha}
        </div>
      )}
      {licao.porque && (
        <div className="lesson-why">
          <span className="lesson-why-label">Por que isso importa</span>
          {licao.porque}
        </div>
      )}

      <div className="lesson-body">
        {licao.render()}
      </div>

      {licao.recap && <Recap items={licao.recap} />}

      <GlossarioLicao pares={licao.glossarioLicao} />

      {mostrarAlerta && (
        <div className="lesson-stale-warn">
          <span aria-hidden="true">⚠️</span>
          <span>
            Verificar atualização — a peça-fonte tem revisão de <strong>{licao.ultimaRevisao}</strong>
            {licao.status && licao.status !== "vigente" ? <> e status <strong>{licao.status}</strong></> : null}.
            Confirmar antes de citar como base.
          </span>
        </div>
      )}

      <div className="lesson-source">
        Fonte: {Array.isArray(licao.fonte)
          ? licao.fonte.join(" · ")
          : licao.fonte}
      </div>

      <div className="lesson-actions">
        <label className="done-toggle">
          <input
            type="checkbox"
            checked={!!concluida}
            onChange={(e) => onToggleConcluida(e.target.checked)}
          />
          Concluí esta lição
        </label>
        <div className="nav-buttons">
          <button className="nav-btn" onClick={onAnt} disabled={!onAnt}>← Anterior</button>
          <button className="nav-btn nav-btn-primary" onClick={onProx} disabled={!onProx}>
            Próxima lição →
          </button>
        </div>
      </div>
    </article>
  );
}

/* ============================================
   Tela de boas-vindas
   ============================================ */

function Welcome({ totalModulos, totalLicoes, onComecar, onContinuar, temProgresso }) {
  return (
    <div className="welcome">
      <h1>Trilha guiada — Consultoria contábil e RH para OSCs de saúde</h1>
      <p className="welcome-sub">
        Uma trilha do zero para entender como funciona o trabalho de consultoria contábil e de RH
        em Organizações da Sociedade Civil (OSCs) que administram serviços de saúde para municípios brasileiros.
      </p>

      <div className="welcome-card">
        <h2>O que você vai aprender</h2>
        <p>
          Em <strong>{totalModulos} módulos</strong> e <strong>{totalLicoes} lições</strong>, você vai do conceito básico
          de "o que é uma OSC" até temas avançados como prestação de contas no MROSC, certificação CEBAS, regimes
          de contratação (CLT, RPA, PJ, voluntariado), normas técnicas de contabilidade do terceiro setor (ITG 2002),
          obrigações acessórias (eSocial, EFD-Reinf, DCTFWeb) e demonstrações contábeis específicas.
        </p>
        <p>
          A linguagem é simples — pensada para quem nunca ouviu falar do assunto. Mas o conteúdo é fiel: cada lição
          mostra o arquivo da base de conhecimento de onde foi extraída.
        </p>
      </div>

      <div className="welcome-card">
        <h2>Como navegar</h2>
        <p>
          Use a lateral para escolher um módulo. As lições são ordenadas — começar pela primeira do Módulo 1 dá o
          melhor caminho. Marque cada lição como concluída ao terminar; o progresso fica salvo no seu navegador.
        </p>
        <p>
          Termos técnicos sublinhados (com linha tracejada) mostram a definição ao passar o mouse.
        </p>
      </div>

      <button className="welcome-cta" onClick={temProgresso ? onContinuar : onComecar}>
        {temProgresso ? "Continuar de onde parei" : "Começar pelo Módulo 1"}
      </button>
    </div>
  );
}
