# GeneWeaver: GPU-Accelerated CRISPR Alignment Engine

## Introduction

GeneWeaver is a bioinformatics and high-performance computing project designed to identify potential CRISPR off-target DNA sequences through efficient genome sequence alignment.

CRISPR gene-editing technology allows scientists to target specific regions of DNA. However, similar DNA sequences elsewhere in the genome may also be unintentionally targeted. These are known as off-target sites.

GeneWeaver compares a target DNA sequence against genome sequences, detects approximate matches, identifies PAM sequences, and ranks potential candidate sites.

The project combines optimized CPU processing, optional NVIDIA CUDA acceleration, parallel computing, and a web-based interface.

## Project Objectives

- Identify potential CRISPR off-target DNA sequences.
- Perform exact and approximate DNA sequence matching.
- Detect mismatches using Hamming Distance.
- Identify SpCas9 PAM patterns.
- Improve CPU performance using Numba optimization.
- Support parallel genome scanning using Dask.
- Provide optional NVIDIA CUDA-based alignment.
- Rank potential candidates based on mismatches and PAM presence.
- Provide a web interface for genome analysis and report export.

## Key Features

### DNA Analysis Engine

- **FASTA Parsing:** Reads genome sequences using BioPython.
- **DNA Validation:** Supports IUPAC nucleotide symbols.
- **Sequence Chunking:** Divides large sequences into manageable overlapping sections.
- **CPU Alignment:** Performs DNA sequence matching.
- **Approximate Matching:** Uses Hamming Distance to identify sequences with mismatches.
- **Numba Optimization:** Accelerates CPU matching using compiled code and early-exit logic.
- **CUDA Support:** Provides an optional NVIDIA CUDA-based implementation.
- **CPU Fallback:** Uses CPU processing when CUDA is unavailable.
- **Parallel Processing:** Uses Dask for parallel genome scanning.
- **PAM Detection:** Identifies SpCas9 NGG and reverse-strand CCN patterns.
- **Candidate Ranking:** Ranks potential candidates using mismatch count and PAM presence.

### Web Application

- **React Frontend:** Provides an interactive analysis dashboard.
- **FastAPI Backend:** Connects the web interface to the Python analysis engine.
- **FASTA Upload:** Accepts `.fasta`, `.fa`, and `.fna` files.
- **Analysis Configuration:** Allows users to enter a target sequence, configure maximum mismatches, and request GPU processing.
- **Analysis Results:** Displays genome records, total bases, candidate counts, and ranked candidates.
- **Analysis History:** Saves successful analysis records in browser localStorage.
- **History Management:** Supports individual record deletion and clearing all history.
- **CSV Export:** Downloads analysis summaries and candidate details as CSV reports.
- **Documentation Page:** Provides information about the application and its features.

## How GeneWeaver Works

1. **Input:** Upload a genome FASTA file and enter a target DNA sequence.
2. **Parsing:** Read and validate genome sequences using BioPython.
3. **Processing:** Divide large sequences into manageable chunks where needed.
4. **Alignment:** Compare target DNA sequences against genome sequences.
5. **Mismatch Detection:** Identify approximate matches using Hamming Distance.
6. **PAM Detection:** Check potential candidates for relevant PAM sequences.
7. **Candidate Ranking:** Rank candidates based on mismatch count and PAM presence.
8. **Results:** Display analysis statistics and ranked candidates.
9. **History and Export:** Save analysis metadata in browser storage and export results as CSV.

## Technology Stack

| Technology   | Purpose                                   |
| ------------ | ----------------------------------------- |
| Python 3.11  | Core programming language                 |
| BioPython    | FASTA parsing and DNA sequence processing |
| NumPy        | Numerical operations                      |
| Numba        | CPU and CUDA acceleration support         |
| Dask         | Parallel genome scanning                  |
| FastAPI      | Backend API                               |
| React        | Frontend user interface                   |
| TypeScript   | Frontend programming language             |
| Vite         | Frontend development and build tooling    |
| HTML and CSS | Web interface structure and styling       |
| localStorage | Browser-based analysis history            |
| Pytest       | Automated testing                         |

## Project Structure

```text
GeneWeaver/
│
├── benchmarks/
│   ├── benchmark_approximate_matching.py
│   ├── benchmark_cpu_aligner.py
│   ├── benchmark_gpu_aligner.py
│   ├── benchmark_memory.py
│   ├── benchmark_parallel_scheduler.py
│   └── benchmark_pipeline.py
│
├── data/
│   └── samples/
│       └── sample_genome.fasta
│
├── docs/
│   ├── api.md
│   └── performance_report.md
│
├── src/
│   └── geneweaver/
│       ├── __init__.py
│       ├── cpu_aligner.py
│       ├── gpu_aligner.py
│       ├── pam.py
│       ├── parser.py
│       ├── pipeline.py
│       ├── scheduler.py
│       └── scoring.py
│
├── tests/
│   ├── test_api.py
│   ├── test_cpu_aligner.py
│   ├── test_gpu_aligner.py
│   ├── test_pam.py
│   ├── test_parser.py
│   ├── test_pipeline.py
│   ├── test_scheduler.py
│   └── test_scoring.py
│
├── web/
│   ├── backend/
│   │   └── main.py
│   │
│   └── frontend/
│       ├── src/
│       │   ├── pages/
│       │   │   ├── Analysis.tsx
│       │   │   ├── Dashboard.tsx
│       │   │   ├── Documentation.tsx
│       │   │   └── History.tsx
│       │   ├── App.tsx
│       │   ├── App.css
│       │   ├── index.css
│       │   └── main.tsx
│       ├── index.html
│       └── package.json
│
├── run_pipeline.py
├── requirements.txt
├── pytest.ini
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/prayash0909/Gene-Weaver-GPU-Accelerated-CRISPR-Alignment-Engine.git
```

### 2. Navigate to the Project

```bash
cd Gene-Weaver-GPU-Accelerated-CRISPR-Alignment-Engine
```

### 3. Create a Python Virtual Environment

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 4. Install Python Dependencies

```bash
python -m pip install -r requirements.txt
```

### 5. Install Frontend Dependencies

```bash
cd web/frontend
npm install
```

## Running the Web Application

GeneWeaver uses separate backend and frontend development servers.

### Start the Backend

From the project root, activate the virtual environment and run:

```bash
python -m uvicorn web.backend.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

Health check:

`http://127.0.0.1:8000/health`

### Start the Frontend

Open another terminal:

```bash
cd web/frontend
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Documentation

The FastAPI backend provides the following endpoints:

| Method | Endpoint       | Purpose                  |
| ------ | -------------- | ------------------------ |
| GET    | `/`            | Backend welcome endpoint |
| GET    | `/health`      | Backend health check     |
| POST   | `/api/analyze` | Run genome analysis      |

The analysis endpoint accepts multipart form data containing:

- `target_sequence`: Target DNA sequence.
- `fasta_file`: Uploaded genome FASTA file.
- `max_mismatches`: Maximum allowed mismatches (0–10, default 2).
- `use_gpu`: GPU processing preference (default false).

Accepted FASTA extensions are `.fasta`, `.fa`, and `.fna`. The maximum upload size is 10 MB.

For complete request details, examples, and error responses, see [API Documentation](docs/api.md).

## Running the Python Pipeline

Run the standalone analysis pipeline:

```bash
python run_pipeline.py
```

Run the pipeline benchmark:

```bash
python benchmarks/benchmark_pipeline.py
```

## Analysis History and CSV Export

### Analysis History

Successful analyses are automatically saved in browser localStorage.

The History page provides:

- Previous analysis records.
- Target DNA sequences.
- Analysis date and time.
- FASTA filenames.
- Genome records and total bases.
- Candidate counts and backend information.
- Candidate details.
- Individual record deletion.
- Clear all history functionality.

History is browser-specific and is not shared automatically across different devices or browsers.

### CSV Export

The Analysis page provides a CSV export feature.

The downloaded report contains:

- Analysis date.
- FASTA filename.
- Target DNA sequence.
- Maximum mismatches.
- Genome records and total bases.
- Candidate count.
- Requested and actual backend.
- Candidate rank.
- Record ID and matched sequence.
- Position and mismatch count.
- PAM detection and strand information.

CSV reports can be opened using spreadsheet applications such as Microsoft Excel.

## Performance Benchmarks

GeneWeaver was evaluated using local synthetic DNA datasets. The following results were measured during Day 18 performance testing.

| Benchmark                   | Dataset / Measurement      |                             Result |
| --------------------------- | -------------------------- | ---------------------------------: |
| CPU exact alignment         | 2 million bases            |           236,554,816 bases/second |
| Approximate matching        | 250,000 bases              |                      3.38x speedup |
| Dask parallel scheduler     | 2 million bases, 8 records |                      0.77x speedup |
| Python vs Numba CPU scoring | 8 records, 160,320 bases   |                      7.53x speedup |
| End-to-end pipeline         | 8 records, 160,368 bases   |            0.009752 seconds median |
| Memory benchmark            | 4 million bases, 8 records | 9.23 MB peak Python-tracked memory |

### Additional Benchmark Details

- **Exact matching:** Median execution time of 0.008455 seconds.
- **Approximate matching:** Optimized execution took 0.165769 seconds compared with 0.559967 seconds for the baseline.
- **Dask scheduler:** Sequential execution took 0.015519 seconds, while parallel execution took 0.020116 seconds. Scheduling overhead made Dask slower for this particular workload.
- **Numba CPU scoring:** Execution took 0.012290 seconds compared with 0.092516 seconds for the Python scoring implementation.
- **Pipeline:** Seven benchmark runs produced a median execution time of 0.009752 seconds and detected 16 candidates.
- **Memory:** The 4-million-base test had a peak Python-tracked memory allocation of 9.23 MB.

These measurements represent specific local test workloads, not guaranteed performance for all genome sizes or hardware configurations. The memory benchmark uses Python allocation tracking and does not represent total process memory usage.

For methodology and detailed measurements, see [Performance Report](docs/performance_report.md).

## Testing and Validation

GeneWeaver uses Pytest to validate its major components, including:

- FASTA parsing and DNA validation.
- CPU-based sequence alignment.
- Approximate DNA matching.
- PAM detection.
- Candidate scoring and ranking.
- Parallel genome scanning.
- End-to-end pipeline execution.
- API endpoints and error handling.
- CPU fallback behavior.

**Latest verified test result: 109 tests passed.**

Run the test suite using:

```bash
python -m pytest -q
```

Frontend production build verification:

```bash
cd web/frontend
npm run build
```

The frontend production build was previously verified successfully.

## Hardware and CUDA Support

GeneWeaver includes an optional NVIDIA CUDA-based alignment implementation using Numba.

Local development and testing were performed on a system with Intel Iris Xe Graphics. Since an NVIDIA CUDA-compatible GPU was unavailable, actual CUDA execution could not be validated locally.

The CPU implementation and fallback functionality were used for local execution and testing.

The Python-versus-Numba benchmark measures CPU scoring performance, not actual GPU acceleration.

## Current Project Status

The project includes:

- DNA sequence parsing and validation.
- Exact and approximate sequence matching.
- Numba-optimized CPU processing.
- Optional CUDA implementation with CPU fallback.
- Dask-based parallel processing.
- PAM detection and candidate ranking.
- FastAPI backend integration.
- React and TypeScript web interface.
- Browser-based analysis history.
- CSV report export.
- API documentation.
- Performance and memory benchmarks.
- Automated backend testing.

## Future Scope

- Validate CUDA execution on NVIDIA GPU hardware.
- Improve scalability for larger genome datasets.
- Explore more advanced DNA alignment algorithms.
- Enhance candidate analysis and reporting.
- Improve persistent storage using a database.
- Deploy the web application for wider access.

## Internship Information

**Organization:** Infotact Solutions

**Role:** Python Development Intern

**Project:** GeneWeaver - GPU-Accelerated CRISPR Alignment Engine

**Project Duration:** 10 November 2026 - 10 December 2026

**Developer:** Prayash Kumar Sabar
