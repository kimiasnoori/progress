import { useEffect, useState } from "react";
import { SF, WHITE } from "./components/shared";
import Login from "./screens/Login";
import ScreenHome from "./screens/Home";
import ScreenCreate from "./screens/Create";
import ScreenDetail from "./screens/Detail";
import ScreenSettings from "./screens/Settings";
import { Project, Session } from "./lib/types";
import { getSession, setSession, clearSession, getProjects, saveProjects } from "./lib/storage";

type Screen = "home" | "create" | "detail";

export default function App() {
  const [session, setSessionState] = useState<Session | null>(null);
  const [checkedSession, setCheckedSession] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [screen, setScreen] = useState<Screen>("home");
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("home");

  // Restore session on mount
  useEffect(() => {
    const s = getSession();
    if (s) {
      setSessionState(s);
      setProjects(getProjects(s.phone));
    }
    setCheckedSession(true);
  }, []);

  function handleLogin(phone: string) {
    const s: Session = { phone, loggedInAtISO: new Date().toISOString() };
    setSession(s);
    setSessionState(s);
    setProjects(getProjects(phone));
    setScreen("home");
    setActiveTab("home");
  }

  function handleLogout() {
    clearSession();
    setSessionState(null);
    setProjects([]);
    setScreen("home");
    setActiveTab("home");
    setActiveProject(null);
  }

  function persist(next: Project[]) {
    setProjects(next);
    if (session) saveProjects(session.phone, next);
  }

  function handleCreateProject(project: Project) {
    persist([project, ...projects]);
    setScreen("home");
  }

  function handleUpdateProject(updated: Project) {
    persist(projects.map((p) => (p.id === updated.id ? updated : p)));
  }

  function handleDeleteProject(id: string) {
    persist(projects.filter((p) => p.id !== id));
    setScreen("home");
    setActiveProject(null);
  }

  const project = projects.find((p) => p.id === activeProject) ?? null;

  let body: React.ReactNode = null;

  if (!checkedSession) {
    body = <div style={{ height: "100%", background: WHITE }} />;
  } else if (!session) {
    body = <Login onLogin={handleLogin} />;
  } else if (screen === "create") {
    body = <ScreenCreate onBack={() => setScreen("home")} onCreate={handleCreateProject} />;
  } else if (screen === "detail" && project) {
    body = (
      <ScreenDetail
        project={project}
        onBack={() => {
          setScreen("home");
          setActiveProject(null);
        }}
        onUpdate={handleUpdateProject}
        onDelete={() => handleDeleteProject(project.id)}
      />
    );
  } else if (activeTab === "settings") {
    body = (
      <ScreenSettings
        phone={session.phone}
        projectCount={projects.length}
        activeTab={activeTab}
        setTab={setActiveTab}
        onLogout={handleLogout}
      />
    );
  } else {
    body = (
      <ScreenHome
        projects={projects}
        onNew={() => setScreen("create")}
        onProject={(id) => {
          setActiveProject(id);
          setScreen("detail");
        }}
        activeTab={activeTab}
        setTab={setActiveTab}
      />
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen" style={{ background: "#E2E8F0", fontFamily: SF }}>
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: "393px",
          height: "852px",
          maxWidth: "100vw",
          maxHeight: "100vh",
          background: WHITE,
          borderRadius: "55px",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.1), 0 32px 80px rgba(0,0,0,0.2), inset 0 0 0 1px rgba(255,255,255,0.1)",
        }}
      >
        {body}
      </div>
    </div>
  );
}
