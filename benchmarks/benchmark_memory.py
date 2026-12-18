import random
import sys
import time
import tracemalloc
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT_ROOT / "src"))

from geneweaver.pipeline import run_pipeline


TARGET = "ATGCGTACGTAGCTAGCTAG"
RECORD_COUNT = 8
RECORD_SIZE = 500_000
MAX_MISMATCHES = 2
RANDOM_SEED = 42


def create_large_fasta(path):
    """Create a reproducible large synthetic FASTA dataset."""

    rng = random.Random(RANDOM_SEED)
    bases = "ACGT"

    with path.open("w", encoding="ascii") as fasta:
        for index in range(RECORD_COUNT):
            genome = list(
                "".join(rng.choices(bases, k=RECORD_SIZE))
            )

            # Insert one exact match with an NGG PAM.
            position = 100_000
            genome[position:position + len(TARGET) + 3] = (
                TARGET + "AGG"
            )

            # Insert one approximate match with one mismatch.
            approximate_position = 350_000
            mismatch_index = 7
            replacement = (
                "A" if TARGET[mismatch_index] != "A" else "C"
            )
            approximate_target = (
                TARGET[:mismatch_index]
                + replacement
                + TARGET[mismatch_index + 1:]
            )

            genome[
                approximate_position:
                approximate_position + len(TARGET) + 3
            ] = approximate_target + "AGG"

            fasta.write(f">large_genome_{index + 1:03d}\n")
            fasta.write("".join(genome) + "\n")


def main():
    total_bases = RECORD_COUNT * RECORD_SIZE

    with __import__("tempfile").TemporaryDirectory() as temp_dir:
        fasta_path = Path(temp_dir) / "large_genome.fasta"

        print("Creating large FASTA dataset...")
        create_large_fasta(fasta_path)

        print(f"Records: {RECORD_COUNT}")
        print(f"Total bases: {total_bases:,}")

        # Warm up before measuring memory and execution time.
        run_pipeline(
            fasta_path,
            TARGET,
            max_mismatches=MAX_MISMATCHES,
            use_gpu=False,
        )

        tracemalloc.start()
        start = time.perf_counter()

        report = run_pipeline(
            fasta_path,
            TARGET,
            max_mismatches=MAX_MISMATCHES,
            use_gpu=False,
        )

        execution_time = time.perf_counter() - start
        current_memory, peak_memory = tracemalloc.get_traced_memory()
        tracemalloc.stop()

        print("\n===== GeneWeaver Large FASTA Memory Benchmark =====")
        print(f"Genome records       : {report['genome_records']}")
        print(f"Total genome bases   : {report['total_bases']:,}")
        print(f"Dataset size         : {fasta_path.stat().st_size / (1024 * 1024):.2f} MB")
        print(f"Execution backend    : {report['actual_backend']}")
        print(f"Candidates found     : {report['candidates_found']}")
        print(f"Execution time       : {execution_time:.6f} seconds")
        print(f"Current memory       : {current_memory / (1024 * 1024):.2f} MB")
        print(f"Peak memory          : {peak_memory / (1024 * 1024):.2f} MB")

        assert report["total_bases"] == total_bases
        assert report["actual_backend"] == "CPU"
        assert report["candidates_found"] >= RECORD_COUNT * 2

        print("\nMemory benchmark verification: PASSED")


if __name__ == "__main__":
    import tempfile
    main()
