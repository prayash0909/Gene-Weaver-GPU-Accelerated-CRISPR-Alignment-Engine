# GeneWeaver API Documentation

GeneWeaver provides a REST API built with FastAPI for CRISPR DNA sequence alignment and candidate ranking.

## Base URL

`http://127.0.0.1:8000`

## Start the Backend

Run this command from the project root:

```powershell
python -m uvicorn web.backend.main:app --reload
```

Interactive API documentation:

`http://127.0.0.1:8000/docs`

## API Endpoints

### 1. GET /

Checks whether the GeneWeaver API is running.

**Response:**

```json
{
  "message": "GeneWeaver API is running",
  "status": "online"
}
```

### 2. GET /health

Checks the API health status.

**Response:**

```json
{
  "status": "healthy"
}
```

### 3. POST /api/analyze

Analyzes a target DNA sequence against sequences in an uploaded FASTA file.

**Request Content Type:** `multipart/form-data`

**Form Fields:**

| Field           | Type    | Required | Default | Description                              |
| --------------- | ------- | -------- | ------- | ---------------------------------------- |
| target_sequence | string  | Yes      | None    | Target DNA sequence                      |
| fasta_file      | file    | Yes      | None    | FASTA genome file                        |
| max_mismatches  | integer | No       | 2       | Maximum allowed mismatches (0–10)        |
| use_gpu         | boolean | No       | false   | Requests GPU acceleration when available |

**Accepted FASTA extensions:**

- `.fasta`
- `.fa`
- `.fna`

**Maximum file size:** 10 MB.

**Example using curl:**

```bash
curl -X POST "http://127.0.0.1:8000/api/analyze" \
  -F "target_sequence=ATGCGTACGTAGCTAGCTAG" \
  -F "max_mismatches=2" \
  -F "use_gpu=false" \
  -F "fasta_file=@data/samples/sample_genome.fasta"
```

The response contains the analysis result returned by the GeneWeaver pipeline, including processed records and candidate matches.

## Error Responses

| Status Code | Description                                                 |
| ----------- | ----------------------------------------------------------- |
| 400         | Invalid FASTA extension, invalid input, or empty FASTA file |
| 413         | Uploaded FASTA file exceeds 10 MB                           |
| 500         | Unexpected error during DNA analysis                        |

**Example validation response:**

```json
{
  "detail": "Please upload a valid FASTA file."
}
```

## CORS Configuration

The backend allows requests from the local React development server:

`http://localhost:5173`

## Notes

- The API uses the existing GeneWeaver analysis pipeline.
- Uploaded FASTA files are stored temporarily during analysis.
- Temporary files are cleaned up after processing.
- GPU execution depends on compatible hardware and CUDA availability.
- CPU fallback is supported by the alignment pipeline.
