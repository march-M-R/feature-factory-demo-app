import "./App.css";
import MarkdownViewer from "./components/MarkdownViewer";
import CanvasDiff from "./components/CanvasDiff";
import AgentChat from "./components/AgentChat";
import RunInspection from "./components/RunInspection";
import WarningsPanel from "./components/WarningsPanel";

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">SuperPlane Validation Demo Repo</p>
        <h1>Canvas Operations Dashboard</h1>
        <p>
          This existing product repo is used by Build-a-Feature Factory to
          generate working proof-of-concept changes from rough feature requests.
        </p>
      </section>

      <section className="grid">
        <WarningsPanel />
        <MarkdownViewer />
        <CanvasDiff />
        <AgentChat />
        <RunInspection />
      </section>
    </main>
  );
}

export default App;