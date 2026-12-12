function History() {
  return (
    <section className="panel history-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h3>Analysis History</h3>
        </div>
        <span className="step-label">HISTORY</span>
      </div>

      <div className="empty-state">
        <div className="empty-icon">◷</div>
        <h3>No analysis history yet</h3>
        <p>Your previous genome analysis records will appear here.</p>
      </div>
    </section>
  );
}

export default History;
