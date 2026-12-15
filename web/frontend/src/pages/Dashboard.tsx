import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">
      <section className="welcome">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="hero-live-dot" />
            GENOMICS ANALYSIS PLATFORM
          </div>

          <h2>
            Decode sequences.
            <br />
            <span>Discover precision.</span>
          </h2>

          <p>
            An advanced CRISPR alignment engine designed to analyze DNA
            sequences, identify target sites and rank potential candidates.
          </p>

          <div className="hero-actions">
            <button
              className="analyze-button"
              onClick={() => navigate("/analysis")}
            >
              Start New Analysis <span>↗</span>
            </button>
            <button
              className="secondary-button"
              onClick={() => navigate("/documentation")}
            >
              Explore Documentation
            </button>
          </div>

          <div className="hero-footnote">
            <span>01 / 04</span>
            <span className="hero-footnote-line" />
            <span>PRECISION GENOMICS WORKSPACE</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-topline">
            <span>MOLECULAR STRUCTURE</span>
            <span>GW-01</span>
          </div>

          <div className="dna-scene">
            <div className="dna-glow" />

            <div className="dna-helix">
              {Array.from({ length: 13 }, (_, index) => (
                <div className="dna-pair" key={index}>
                  <span className="dna-node dna-node-left" />
                  <span className="dna-rung" />
                  <span className="dna-node dna-node-right" />
                </div>
              ))}
            </div>

            <div className="dna-label dna-label-top">
              <span>5′</span>
              <span>DNA STRAND</span>
            </div>

            <div className="dna-label dna-label-bottom">
              <span>3′</span>
              <span>BASE PAIR STRUCTURE</span>
            </div>
          </div>

          <div className="visual-legend">
            <span>
              <i className="legend-cyan" /> NUCLEOTIDE A / T
            </span>
            <span>
              <i className="legend-blue" /> NUCLEOTIDE G / C
            </span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ENGINE OVERVIEW</p>
            <h3>Built for genomic precision.</h3>
          </div>
          <span className="section-index">01 — CAPABILITIES</span>
        </div>

        <div className="metrics-grid">
          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-symbol">01</span>
              <span className="metric-tag">DNA</span>
            </div>
            <h4>15</h4>
            <p>IUPAC symbols supported</p>
            <div className="metric-bottom">STANDARD + AMBIGUOUS BASES</div>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-symbol">02</span>
              <span className="metric-tag">PAM</span>
            </div>
            <h4>NGG / CCN</h4>
            <p>SpCas9 PAM recognition</p>
            <div className="metric-bottom">TARGET SITE IDENTIFICATION</div>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-symbol">03</span>
              <span className="metric-tag">MATCH</span>
            </div>
            <h4>Exact + Approx.</h4>
            <p>Sequence matching modes</p>
            <div className="metric-bottom">MISMATCH-AWARE SEARCH</div>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-symbol">04</span>
              <span className="metric-tag">COMPUTE</span>
            </div>
            <h4>CPU + CUDA</h4>
            <p>Accelerated processing support</p>
            <div className="metric-bottom">NUMBA + DASK + OPTIONAL CUDA</div>
          </article>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h3>Explore GeneWeaver.</h3>
          </div>
          <span className="section-index">02 — WORKFLOW</span>
        </div>

        <div className="workflow-grid">
          <article className="workflow-card">
            <div className="workflow-icon">↗</div>
            <span className="workflow-number">01</span>
            <h4>Sequence Analysis</h4>
            <p>
              Submit FASTA sequences, configure matching parameters and identify
              potential CRISPR target sites.
            </p>
            <button onClick={() => navigate("/analysis")}>
              Open Analysis <span>→</span>
            </button>
          </article>

          <article className="workflow-card">
            <div className="workflow-icon">⌁</div>
            <span className="workflow-number">02</span>
            <h4>Candidate History</h4>
            <p>
              Review previously saved analysis results and revisit your
              candidate findings.
            </p>
            <button onClick={() => navigate("/history")}>
              View History <span>→</span>
            </button>
          </article>

          <article className="workflow-card">
            <div className="workflow-icon">⌘</div>
            <span className="workflow-number">03</span>
            <h4>Technical Documentation</h4>
            <p>
              Understand the engine, supported features and how to work with the
              GeneWeaver platform.
            </p>
            <button onClick={() => navigate("/documentation")}>
              Read Documentation <span>→</span>
            </button>
          </article>
        </div>
      </section>

      <section className="closing-banner">
        <div>
          <p className="eyebrow">READY TO BEGIN?</p>
          <h3>Your next discovery starts with a sequence.</h3>
          <p>
            Bring your DNA data into GeneWeaver and explore potential CRISPR
            alignment candidates.
          </p>
        </div>

        <button
          className="analyze-button"
          onClick={() => navigate("/analysis")}
        >
          Launch Workspace <span>↗</span>
        </button>
      </section>
    </div>
  );
}

export default Dashboard;
