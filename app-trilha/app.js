/* ============================================
   App principal — orquestra módulos, sidebar e lição
   ============================================ */

const STORAGE_KEY_DONE = "trilha-osc:lessons-done";
const STORAGE_KEY_LAST = "trilha-osc:last-lesson";

function App() {
  const modulos = MODULOS; // global vindo de manifesto.js
  const todasLicoes = useMemo(
    () => modulos.flatMap(m => m.licoes.map(l => ({ ...l, moduloId: m.id }))),
    [modulos]
  );

  const [concluidas, setConcluidas] = useLocalStorage(STORAGE_KEY_DONE, {});
  const [ultimaId, setUltimaId] = useLocalStorage(STORAGE_KEY_LAST, null);
  const [licaoAtualId, setLicaoAtualId] = useState(null);

  const licaoAtual = useMemo(
    () => todasLicoes.find(l => l.id === licaoAtualId) || null,
    [licaoAtualId, todasLicoes]
  );
  const moduloAtual = useMemo(
    () => modulos.find(m => m.id === (licaoAtual && licaoAtual.moduloId)) || null,
    [licaoAtual, modulos]
  );
  const indiceNoModulo = useMemo(
    () => moduloAtual ? moduloAtual.licoes.findIndex(l => l.id === licaoAtualId) : -1,
    [moduloAtual, licaoAtualId]
  );
  const indiceGeral = useMemo(
    () => todasLicoes.findIndex(l => l.id === licaoAtualId),
    [todasLicoes, licaoAtualId]
  );

  const irPara = useCallback((id) => {
    setLicaoAtualId(id);
    setUltimaId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [setUltimaId]);

  const irAnterior = indiceGeral > 0
    ? () => irPara(todasLicoes[indiceGeral - 1].id)
    : null;
  const irProxima = indiceGeral >= 0 && indiceGeral < todasLicoes.length - 1
    ? () => {
        // marca a atual como concluída ao avançar
        setConcluidas(c => ({ ...c, [licaoAtualId]: true }));
        irPara(todasLicoes[indiceGeral + 1].id);
      }
    : null;

  const toggleConcluida = (val) => {
    setConcluidas(c => {
      const novo = { ...c };
      if (val) novo[licaoAtualId] = true;
      else delete novo[licaoAtualId];
      return novo;
    });
  };

  const resetarProgresso = () => {
    if (window.confirm("Apagar progresso e marcar todas as lições como não concluídas?")) {
      setConcluidas({});
    }
  };

  // Atalhos de teclado
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowLeft" && irAnterior) irAnterior();
      if (e.key === "ArrowRight" && irProxima) irProxima();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [irAnterior, irProxima]);

  const totalLicoes = todasLicoes.length;
  const temProgresso = !!ultimaId && todasLicoes.some(l => l.id === ultimaId);

  return (
    <div className="layout">
      <Sidebar
        modulos={modulos}
        licaoAtualId={licaoAtualId}
        onSelectLicao={irPara}
        concluidas={concluidas}
        onResetar={resetarProgresso}
      />
      <main className="main">
        {!licaoAtual && (
          <Welcome
            totalModulos={modulos.length}
            totalLicoes={totalLicoes}
            temProgresso={temProgresso}
            onComecar={() => irPara(todasLicoes[0].id)}
            onContinuar={() => irPara(ultimaId)}
          />
        )}
        {licaoAtual && (
          <LessonView
            licao={licaoAtual}
            modulo={moduloAtual}
            indice={indiceNoModulo}
            total={moduloAtual.licoes.length}
            concluida={!!concluidas[licaoAtualId]}
            onToggleConcluida={toggleConcluida}
            onAnt={irAnterior}
            onProx={irProxima}
          />
        )}
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
