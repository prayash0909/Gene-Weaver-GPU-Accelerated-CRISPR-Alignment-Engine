import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <section className="welcome">
        <p className="eyebrow">GENOMICS ANALYSIS PLATFORM</p>
        <h2>Explore your genome with precision.</h2>
        <p>
          Analyze DNA sequences, identify CRISPR target sites and rank potential
          candidates using the GeneWeaver engine.
        </p>
      </section>

      <section className="dashboard-overview">
        <div className="panel overview-card">
          <span className="overview-icon">⌬</span>
          <p>Analysis Engine</p>
          <h3>CRISPR Alignment</h3>
          <small>DNA sequence matching and ranking</small>
        </div>

        <div className="panel overview-card">
          <span className="overview-icon">◎</span>
          <p>Sequence Support</p>
          <h3>15 IUPAC Bases</h3>
          <small>Standard and ambiguous DNA symbols</small>
        </div>

        <div className="panel overview-card">
          <span className="overview-icon">↗</span>
          <p>Processing</p>
          <h3>CPU + CUDA</h3>
          <small>Automatic CPU fallback when CUDA is unavailable</small>
        </div>
      </section>

      <section className="panel quick-analysis">
        <div>
          <p className="eyebrow">GET STARTED</p>
          <h3>Ready to analyze a genome?</h3>
          <p>
            Upload a FASTA file, configure your target sequence and discover
            ranked CRISPR candidates.
          </p>
        </div>

        <button
          className="analyze-button"
          onClick={() => navigate("/analysis")}
        >
          Start New Analysis →
        </button>
      </section>

      <section className="panel platform-info">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">PLATFORM OVERVIEW</p>
            <h3>GeneWeaver capabilities</h3>
          </div>
          <span className="step-label">ENGINE v1.0.0</span>
        </div>

        <div className="capability-grid">
          <article>
            <h4>Sequence Alignment</h4>
            <p>Find exact and approximate DNA sequence matches.</p>
          </article>

          <article>
            <h4>PAM Detection</h4>
            <p>Identify SpCas9 NGG and CCN PAM sequences.</p>
          </article>

          <article>
            <h4>Candidate Ranking</h4>
            <p>Rank candidates using PAM detection and mismatch count.</p>
          </article>

          <article>
            <h4>Accelerated Processing</h4>
            <p>Use Numba CPU acceleration, Dask and optional CUDA support.</p>
          </article>
        </div>
      </section>
    </>
  );
}

export default Dashboard;
