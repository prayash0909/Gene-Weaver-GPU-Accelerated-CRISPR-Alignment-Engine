import { useState } from "react";

const HISTORY_KEY = "geneweaver_analysis_history";

function Analysis() {
  const [targetSequence, setTargetSequence] = useState("ATGCGTACGTAGCTAGCTAG");
  const [maxMismatches, setMaxMismatches] = useState(2);
  const [useGpu, setUseGpu] = useState(false);
  const [fastaFile, setFastaFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<any>(null);

  function getErrorMessage(detail: any): string {
    if (typeof detail === "string") return detail;

    if (Array.isArray(detail)) {
      return detail.map((item) => item.msg || JSON.stringify(item)).join(", ");
    }

    if (detail && typeof detail === "object") {
      return detail.msg || detail.message || JSON.stringify(detail);
    }

    return "Analysis failed. Please try again.";
  }

  function saveAnalysisToHistory(data: any, sequence: string) {
    const previousHistory = JSON.parse(
      localStorage.getItem(HISTORY_KEY) || "[]",
    );

    const historyEntry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      fileName: fastaFile?.name || "Unknown file",
      targetSequence: sequence,
      maxMismatches,
      genome_records: data.genome_records,
      total_bases: data.total_bases,
      candidates_found: data.candidates_found,
      requested_backend: data.requested_backend,
      actual_backend: data.actual_backend,
      fallback_reason: data.fallback_reason,
      candidates: data.candidates,
    };

    const updatedHistory = [
      historyEntry,
      ...(Array.isArray(previousHistory) ? previousHistory : []),
    ];

    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  }

  function csvValue(value: unknown): string {
    const text = value === null || value === undefined ? "" : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  }

  function handleExportCsv() {
    if (!results) return;

    const candidates = Array.isArray(results.candidates)
      ? results.candidates
      : [];

    const headers = [
      "Analysis Date",
      "FASTA File",
      "Target Sequence",
      "Max Mismatches",
      "Genome Records",
      "Total Bases",
      "Candidates Found",
      "Requested Backend",
      "Actual Backend",
      "Fallback Reason",
      "Candidate Rank",
      "Record ID",
      "Matched Sequence",
      "Position",
      "Mismatches",
      "PAM Found",
      "Strand",
    ];

    const analysisDate = new Date().toISOString();

    const candidateRows =
      candidates.length > 0
        ? candidates.map((candidate: any) => [
            analysisDate,
            fastaFile?.name || "Unknown file",
            targetSequence.replace(/\s/g, "").toUpperCase(),
            maxMismatches,
            results.genome_records,
            results.total_bases,
            results.candidates_found,
            results.requested_backend,
            results.actual_backend,
            results.fallback_reason,
            candidate.rank,
            candidate.record_id,
            candidate.matched_sequence,
            candidate.position,
            candidate.mismatches,
            candidate.pam_found ? "Yes" : "No",
            candidate.pams?.[0]?.strand ?? "N/A",
          ])
        : [
            [
              analysisDate,
              fastaFile?.name || "Unknown file",
              targetSequence.replace(/\s/g, "").toUpperCase(),
              maxMismatches,
              results.genome_records,
              results.total_bases,
              results.candidates_found,
              results.requested_backend,
              results.actual_backend,
              results.fallback_reason,
              "",
              "",
              "",
              "",
              "",
              "",
              "",
            ],
          ];

    const csvContent = [headers, ...candidateRows]
      .map((row) => row.map(csvValue).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `geneweaver_report_${Date.now()}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function handleAnalyze() {
    const sequence = targetSequence.replace(/\s/g, "").toUpperCase();

    if (!fastaFile) {
      setError("Please upload a FASTA file first.");
      return;
    }

    if (!sequence) {
      setError("Please enter a target DNA sequence.");
      return;
    }

    if (!/^[ACGTRYSWKMBDHVN]+$/.test(sequence)) {
      setError("Invalid DNA sequence. Use valid IUPAC DNA characters.");
      return;
    }

    setLoading(true);
    setError("");
    setResults(null);

    const formData = new FormData();
    formData.append("target_sequence", sequence);
    formData.append("max_mismatches", String(maxMismatches));
    formData.append("use_gpu", String(useGpu));
    formData.append("fasta_file", fastaFile);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(getErrorMessage(data.detail));
      }

      setResults(data);

      try {
        saveAnalysisToHistory(data, sequence);
      } catch {
        setError(
          "Analysis completed, but history could not be saved in this browser.",
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not connect to API. Please check your backend.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="workspace">
      <div className="panel input-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">ANALYSIS INPUT</p>
            <h3>Configure your analysis</h3>
          </div>
          <span className="step-label">STEP 01</span>
        </div>

        <label className="field-label" htmlFor="fasta">
          Genome FASTA file
        </label>

        <label className="upload-box" htmlFor="fasta">
          <span className="upload-icon">↑</span>
          <strong>{fastaFile ? fastaFile.name : "Choose a FASTA file"}</strong>
          <span>
            {fastaFile ? "File selected" : "Supported: .fasta, .fa, .fna"}
          </span>

          <input
            id="fasta"
            type="file"
            accept=".fasta,.fa,.fna"
            onChange={(event) => {
              setFastaFile(event.target.files?.[0] ?? null);
              setError("");
            }}
          />
        </label>

        <label className="field-label" htmlFor="target">
          Target DNA sequence
        </label>

        <textarea
          id="target"
          className="sequence-input"
          value={targetSequence}
          onChange={(event) => {
            setTargetSequence(event.target.value);
            setError("");
          }}
          placeholder="Enter DNA sequence (ACGT...)"
          rows={3}
        />

        <p className="field-hint">
          Enter the target sequence without the PAM region.
        </p>

        <div className="settings-row">
          <div className="setting">
            <label className="field-label" htmlFor="mismatches">
              Maximum mismatches
            </label>

            <select
              id="mismatches"
              value={maxMismatches}
              onChange={(event) => setMaxMismatches(Number(event.target.value))}
            >
              {Array.from({ length: 11 }, (_, index) => (
                <option key={index} value={index}>
                  {index}
                </option>
              ))}
            </select>
          </div>

          <label className="gpu-toggle">
            <input
              type="checkbox"
              checked={useGpu}
              onChange={(event) => setUseGpu(event.target.checked)}
            />
            <span>
              <strong>Request GPU</strong>
              <small>CPU fallback if unavailable</small>
            </span>
          </label>
        </div>

        <button
          className="analyze-button"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? "Analyzing genome..." : "Run CRISPR Analysis →"}
        </button>

        {error && <p className="error-message">{error}</p>}
      </div>

      <div className="panel results-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">ANALYSIS OUTPUT</p>
            <h3>Analysis overview</h3>
          </div>
          <span className="step-label">STEP 02</span>
        </div>

        {!results ? (
          <div className="empty-state">
            <div className="empty-icon">⌬</div>
            <h3>Waiting for your genome</h3>
            <p>
              Upload a FASTA file and run the analysis to see alignment results
              here.
            </p>
          </div>
        ) : (
          <>
            <div className="metrics">
              <div className="metric-card">
                <span>Genome records</span>
                <strong>{results.genome_records}</strong>
              </div>

              <div className="metric-card">
                <span>Total bases</span>
                <strong>{results.total_bases.toLocaleString()}</strong>
              </div>

              <div className="metric-card">
                <span>Candidates found</span>
                <strong>{results.candidates_found}</strong>
              </div>
            </div>

            <div className="backend-info">
              <span>Requested: {results.requested_backend}</span>
              <span>Actual: {results.actual_backend}</span>
            </div>

            {results.fallback_reason && (
              <p className="field-hint">{results.fallback_reason}</p>
            )}

            <button
              type="button"
              className="analyze-button"
              onClick={handleExportCsv}
            >
              Download CSV Report ↓
            </button>

            <h4 className="candidate-heading">Ranked candidates</h4>

            {results.candidates.length === 0 ? (
              <p className="field-hint">No matching candidates found.</p>
            ) : (
              <div className="candidate-list">
                {results.candidates.map((candidate: any) => (
                  <article
                    className="candidate-card"
                    key={`${candidate.record_id}-${candidate.position}-${candidate.rank}`}
                  >
                    <div className="candidate-top">
                      <strong>Rank #{candidate.rank}</strong>
                      <span>
                        {candidate.pam_found ? "PAM detected" : "No PAM"}
                      </span>
                    </div>

                    <p className="candidate-record">{candidate.record_id}</p>
                    <code>{candidate.matched_sequence}</code>

                    <div className="candidate-details">
                      <span>Position: {candidate.position}</span>
                      <span>Mismatches: {candidate.mismatches}</span>
                      <span>
                        Strand: {candidate.pams?.[0]?.strand ?? "N/A"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Analysis;
