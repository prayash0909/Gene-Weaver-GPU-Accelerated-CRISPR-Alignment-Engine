import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
  Navigate,
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Analysis from "./pages/Analysis";
import History from "./pages/History";
import Documentation from "./pages/Documentation";
import "./App.css";

function AppLayout() {
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", path: "/", icon: "▦" },
    { name: "New Analysis", path: "/analysis", icon: "＋" },
    { name: "Analysis History", path: "/history", icon: "◷" },
    { name: "Documentation", path: "/documentation", icon: "▤" },
  ];

  const activePage =
    navigation.find((item) => item.path === location.pathname)?.name ??
    "Dashboard";

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">G</div>
          <div>
            <h1>GeneWeaver</h1>
            <p>GENOMICS PLATFORM</p>
          </div>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-card">
            <span className="status-dot" />
            <div>
              <strong>System operational</strong>
              <small>GeneWeaver API</small>
            </div>
          </div>
          <p>GENEWEAVER v1.0.0</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / </span>
            <strong>{activePage}</strong>
          </div>
          <div className="status">
            <span className="status-dot" />
            API Connected
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/history" element={<History />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer>
          <span>GeneWeaver · CRISPR Alignment Engine</span>
          <span>Python · FastAPI · React</span>
        </footer>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
