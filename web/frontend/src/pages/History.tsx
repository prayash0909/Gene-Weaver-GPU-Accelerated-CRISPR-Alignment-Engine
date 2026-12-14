import { useEffect, useState } from "react";

const HISTORY_KEY = "geneweaver_analysis_history";

function History() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  function loadHistory() {
    try {
      const savedHistory = JSON.parse(
        localStorage.getItem(HISTORY_KEY) || "[]",
      );

      setHistory(Array.isArray(savedHistory) ? savedHistory : []);
    } catch {
      setHistory([]);
    }
  }

  function deleteEntry(id: string) {
    const updatedHistory = history.filter((item) => item.id !== id);

    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    setHistory(updatedHistory);
  }

  function clearHistory() {
    if (
      !window.confirm("Are you sure you want to delete all analysis history?")
    ) {
      return;
    }

    localStorage.removeItem(HISTORY_KEY);
    setHistory([]);
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleString();
  }

  return (
    <section className="workspace">
      <div className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">ANALYSIS RECORDS</p>
            <h3>Analysis History</h3>
            <p className="field-hint">
              View your previously completed GeneWeaver analyses.
            </p>
          </div>

          {history.length > 0 && (
            <button className="analyze-button" onClick={clearHistory}>
              Clear All History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">⌬</div>
            <h3>No analysis history yet</h3>
            <p>Your successful DNA analyses will appear here automatically.</p>
          </div>
        ) : (
          <>
            <div className="metrics">
              <div className="metric-card">
                <span>Total Analyses</span>
                <strong>{history.length}</strong>
              </div>

              <div className="metric-card">
                <span>Total Candidates</span>
                <strong>
                  {history.reduce(
                    (total, item) => total + (item.candidates_found || 0),
                    0,
                  )}
                </strong>
              </div>
            </div>

            <div className="candidate-list">
              {history.map((item) => (
                <article className="candidate-card" key={item.id}>
                  <div className="candidate-top">
                    <strong>{item.fileName}</strong>

                    <button
                      className="analyze-button"
                      onClick={() => deleteEntry(item.id)}
                    >
                      Delete
                    </button>
                  </div>

                  <p className="field-hint">{formatDate(item.createdAt)}</p>

                  <p className="candidate-record">Target DNA Sequence</p>
                  <code>{item.targetSequence}</code>

                  <div className="candidate-details">
                    <span>Records: {item.genome_records}</span>
                    <span>Bases: {item.total_bases}</span>
                    <span>Candidates: {item.candidates_found}</span>
                    <span>Backend: {item.actual_backend}</span>
                    <span>Max mismatches: {item.maxMismatches}</span>
                  </div>

                  <details>
                    <summary>View detected candidates</summary>

                    {item.candidates?.length > 0 ? (
                      <div className="candidate-list">
                        {item.candidates.map((candidate: any) => (
                          <div
                            className="candidate-card"
                            key={`${candidate.record_id}-${candidate.position}-${candidate.rank}`}
                          >
                            <strong>Rank #{candidate.rank}</strong>
                            <p>{candidate.record_id}</p>
                            <code>{candidate.matched_sequence}</code>
                            <p className="field-hint">
                              Position: {candidate.position} | Mismatches:{" "}
                              {candidate.mismatches}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="field-hint">No candidates found.</p>
                    )}
                  </details>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default History;
