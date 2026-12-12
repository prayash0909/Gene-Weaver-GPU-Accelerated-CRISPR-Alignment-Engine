function Documentation() {
  return (
    <section className="panel documentation-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">GENEWEAVER GUIDE</p>
          <h3>Documentation</h3>
        </div>
        <span className="step-label">GUIDE</span>
      </div>

      <div className="documentation-content">
        <article>
          <h4>1. Genome FASTA File</h4>
          <p>
            Upload a DNA genome file in FASTA format. Supported extensions are
            .fasta, .fa and .fna.
          </p>
        </article>

        <article>
          <h4>2. Target DNA Sequence</h4>
          <p>
            Enter the DNA sequence you want to search for. GeneWeaver supports
            IUPAC DNA nucleotide symbols.
          </p>
        </article>

        <article>
          <h4>3. Maximum Mismatches</h4>
          <p>
            Select the maximum number of mismatches allowed when comparing the
            target sequence with genome sequences.
          </p>
        </article>

        <article>
          <h4>4. GPU Processing</h4>
          <p>
            You can request GPU processing. If CUDA is unavailable, GeneWeaver
            automatically falls back to CPU processing.
          </p>
        </article>

        <article>
          <h4>5. Candidate Ranking</h4>
          <p>
            Matching candidates are ranked using PAM detection and mismatch
            count to help identify promising CRISPR target sites.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Documentation;
