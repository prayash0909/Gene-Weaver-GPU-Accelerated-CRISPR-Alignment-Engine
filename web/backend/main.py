
import sys
import tempfile
from pathlib import Path

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

# Locate the existing GeneWeaver source directory.
PROJECT_ROOT = Path(__file__).resolve().parents[2]
SRC_PATH = PROJECT_ROOT / "src"

sys.path.insert(0, str(SRC_PATH))

from geneweaver.pipeline import run_pipeline

app = FastAPI(
    title="GeneWeaver API",
    description="CRISPR DNA alignment and candidate ranking API",
    version="1.0.0",
)

# Allow the React frontend to communicate with this backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "GeneWeaver API is running",
        "status": "online",
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/api/analyze")
async def analyze_sequence(
    target_sequence: str = Form(...),
    max_mismatches: int = Form(2),
    use_gpu: bool = Form(False),
    fasta_file: UploadFile = File(...),
):
    # Validate uploaded file type.
    if not fasta_file.filename or Path(fasta_file.filename).suffix.lower() not in {
        ".fasta", ".fa", ".fna"
    }:
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid FASTA file.",
        )

    if not 0 <= max_mismatches <= 10:
        raise HTTPException(
            status_code=400,
            detail="Maximum mismatches must be between 0 and 10.",
        )

    content = await fasta_file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Uploaded FASTA file is empty.",
        )

    if len(content) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="FASTA file must be smaller than 10 MB.",
        )

    # Store the upload temporarily and run the existing engine.
    try:
        with tempfile.TemporaryDirectory() as temp_dir:
            fasta_path = Path(temp_dir) / "uploaded_genome.fasta"
            fasta_path.write_bytes(content)

            result = run_pipeline(
                fasta_path=fasta_path,
                target_sequence=target_sequence,
                max_mismatches=max_mismatches,
                use_gpu=use_gpu,
            )

        return result

    except (ValueError, TypeError) as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred during DNA analysis.",
        )
