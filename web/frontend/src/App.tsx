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

const navigation = [
  { name: "Overview", path: "/", number: "01" },
  { name: "New Analysis", path: "/analysis", number: "02" },
  { name: "Analysis History", path: "/history", number: "03" },
  { name: "Documentation", path: "/documentation", number: "04" },
];

function AppLayout() {
  const location = useLocation();

  const activePage =
    navigation.find((item) => item.path === location.pathname)?.name ??
    "Overview";

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <span>G</span>
            <i />
          </div>
          <div className="brand-copy">
            <h1>GeneWeaver</h1>
            <p>CRISPR RESEARCH PLATFORM</p>
          </div>
        </div>

        <div className="sidebar-divider" />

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
              <span className="nav-number">{item.number}</span>
              <span>{item.name}</span>
              <span className="nav-arrow">↗</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-engine">
            <div className="engine-indicator">
              <span className="status-dot" />
              <span>ENGINE STATUS</span>
            </div>
            <strong>System operational</strong>
            <small>GeneWeaver API</small>
          </div>

          <div className="sidebar-version">
            <span>GENEWEAVER</span>
            <span>VERSION 1.0.0</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>WORKSPACE</span>
            <span className="breadcrumb-slash">/</span>
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <div className="status">
              <span className="status-dot" />
              API Connected
            </div>
            <span className="topbar-version">GW / 01</span>
          </div>
        </header>

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/history" element={<History />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        <footer className="app-footer">
          <span>
            GeneWeaver <span className="footer-dot">•</span> CRISPR Alignment
            Engine
          </span>
          <span>BUILT FOR GENOMIC PRECISION</span>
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
