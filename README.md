# GeneWeaver: GPU-Accelerated CRISPR Alignment Engine

## Introduction

GeneWeaver is a Python-based Bioinformatics and High-Performance Computing project designed to identify potential CRISPR off-target DNA sequences through efficient genome sequence alignment.

CRISPR gene-editing technology allows scientists to target specific regions of DNA. However, similar DNA sequences elsewhere in the genome may also be unintentionally targeted. These are known as off-target sites.

GeneWeaver addresses this challenge by comparing a target DNA sequence against genome sequences, detecting approximate matches, identifying PAM sequences, and ranking potential candidate sites.

The project combines optimized CPU processing, optional GPU acceleration, and parallel computing to make DNA sequence analysis more efficient.

## Project Objective

The primary objectives of GeneWeaver are:

- Identify potential CRISPR off-target DNA sequences.
- Perform exact and approximate DNA sequence matching.
- Detect mismatches between target and genome sequences.
- Identify SpCas9 PAM patterns to support candidate detection.
- Improve matching performance using Numba optimization.
- Support parallel genome scanning using Dask.
- Provide an optional NVIDIA CUDA-based alignment implementation.
- Rank potential candidates based on mismatches and PAM presence.

## Key Features

- **FASTA Parsing:** Reads genome sequences from FASTA files using BioPython.
- **DNA Validation:** Validates DNA sequences using supported IUPAC nucleotide symbols.
- **Sequence Chunking:** Divides large DNA sequences into smaller overlapping sections.
- **CPU Alignment:** Provides a CPU-based DNA sequence matching implementation.
- **Approximate Matching:** Uses Hamming Distance to identify sequences with mismatches.
- **Numba Optimization:** Accelerates approximate matching using compiled CPU code and early-exit logic.
- **CUDA Support:** Provides an optional NVIDIA CUDA-based alignment implementation.
- **CPU Fallback:** Uses CPU processing when CUDA is unavailable.
- **Parallel Processing:** Uses Dask for parallel genome scanning.
- **PAM Detection:** Identifies SpCas9 PAM patterns, including NGG and reverse-strand CCN patterns.
- **Candidate Ranking:** Ranks potential CRISPR candidates using mismatch count and PAM presence.
- **End-to-End Pipeline:** Integrates the major components into a single analysis workflow.
- **Automated Testing:** Uses Pytest to verify functionality and reliability.

## How GeneWeaver Works

The project follows this workflow:

1. **Input:** Load genome sequences from a FASTA file.
2. **Parsing:** Read and validate DNA sequences using BioPython.
3. **Processing:** Divide large sequences into manageable chunks where needed.
4. **Alignment:** Compare the target DNA sequence with genome sequences.
5. **Mismatch Detection:** Identify approximate matches using Hamming Distance.
6. **PAM Detection:** Check potential candidates for relevant PAM sequences.
7. **Candidate Ranking:** Rank candidates based on mismatch count and PAM presence.
8. **Output:** Generate a report containing the identified candidate sequences and their details.

## Technology Stack

| Technology  | Purpose                                   |
| ----------- | ----------------------------------------- |
| Python 3.11 | Core programming language                 |
| BioPython   | FASTA parsing and DNA sequence processing |
| NumPy       | Numerical operations                      |
| Numba       | CPU and CUDA acceleration support         |
| Dask        | Parallel genome scanning                  |
| Textual     | Terminal user interface toolkit           |
| Pytest      | Automated testing                         |

## Project Structure

```text
GeneWeaver/
│
├── benchmarks/
│   ├── benchmark_cpu_aligner.py
│   ├── benchmark_gpu_aligner.py
│   ├── benchmark_approximate_matching.py
│   ├── benchmark_parallel_scheduler.py
│   └── benchmark_pipeline.py
│
├── data/
│   ├── input/
│   └── samples/
│       └── sample_genome.fasta
│
├── src/
│   └── geneweaver/
│       ├── parser.py
│       ├── cpu_aligner.py
│       ├── gpu_aligner.py
│       ├── pam.py
│       ├── scoring.py
│       ├── scheduler.py
│       └── pipeline.py
│
├── tests/
│
├── run_pipeline.py
├── requirements.txt
├── pytest.ini
└── README.md
```

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/prayash0909/Gene-Weaver-GPU-Accelerated-CRISPR-Alignment-Engine.git
```

Navigate to the project directory:

```bash
cd Gene-Weaver-GPU-Accelerated-CRISPR-Alignment-Engine
```

Create and activate a virtual environment:

```bash
python -m venv .venv
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

## Running the Project

Run the end-to-end analysis pipeline:

```bash
python run_pipeline.py
```

Run the automated test suite:

```bash
python -m pytest -q
```

Run the pipeline benchmark:

```bash
python benchmarks/benchmark_pipeline.py
```

## Benchmark Results

The project was evaluated using a local synthetic DNA dataset.

| Metric              |  Result |
| ------------------- | ------: |
| Genome Records      |       8 |
| Total DNA Bases     | 160,368 |
| Benchmark Runs      |       7 |
| Candidates Detected |      16 |
| Result Verification |  Passed |

The benchmark uses repeated executions and reports the median execution time. Actual performance may vary depending on hardware and system load.

## Hardware and CUDA Support

GeneWeaver includes an optional NVIDIA CUDA-based alignment implementation using Numba.

Local development and testing were performed on a system with Intel Iris Xe Graphics. Since an NVIDIA CUDA-compatible GPU was unavailable, CUDA execution could not be validated locally.

The CPU implementation and fallback functionality were used for local execution and testing.

## Testing and Validation

The project uses Pytest for automated testing of its major components, including:

- FASTA parsing and DNA validation
- CPU-based sequence alignment
- Approximate DNA matching
- PAM detection
- Candidate scoring and ranking
- Parallel genome scanning
- End-to-end pipeline execution
- CPU fallback behavior

**Latest verified test result: 83 tests passed.**

## Current Project Status

The core GeneWeaver pipeline has been implemented and tested. Major components include DNA sequence parsing, approximate alignment, Numba optimization, PAM detection, candidate ranking, Dask-based parallel processing, and optional CUDA support with CPU fallback.

Further improvements can include validation on NVIDIA GPU hardware, larger real-world genome datasets, and additional performance optimization.

## Future Scope

- Validate CUDA execution on NVIDIA GPU hardware.
- Improve scalability for larger genome datasets.
- Explore more advanced DNA alignment algorithms.
- Enhance candidate analysis and reporting.
- Develop a more interactive user interface.

## Internship Information

**Organization:** Infotact Solutions

**Role:** Python Development Intern

**Project:** GeneWeaver - GPU-Accelerated CRISPR Alignment Engine

**Project Duration:** 10 November 2026 - 10 December 2026

**Developer:** Prayash Kumar Sabar
