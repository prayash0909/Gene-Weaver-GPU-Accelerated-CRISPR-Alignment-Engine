import pytest
from fastapi.testclient import TestClient

from web.backend import main as api


client = TestClient(api.app)


def test_home_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "online"


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_invalid_file_extension():
    response = client.post(
        "/api/analyze",
        data={"target_sequence": "ATGC", "max_mismatches": 2},
        files={"fasta_file": ("genome.txt", b">gene\nATGC", "text/plain")},
    )
    assert response.status_code == 400
    assert response.json()["detail"] == "Please upload a valid FASTA file."


def test_invalid_mismatch_value():
    response = client.post(
        "/api/analyze",
        data={"target_sequence": "ATGC", "max_mismatches": 11},
        files={"fasta_file": ("genome.fasta", b">gene\nATGC", "text/plain")},
    )
    assert response.status_code == 400
    assert "between 0 and 10" in response.json()["detail"]


def test_empty_fasta_file():
    response = client.post(
        "/api/analyze",
        data={"target_sequence": "ATGC"},
        files={"fasta_file": ("genome.fasta", b"", "text/plain")},
    )
    assert response.status_code == 400
    assert response.json()["detail"] == "Uploaded FASTA file is empty."


def test_file_size_limit():
    large_content = b"A" * (10 * 1024 * 1024 + 1)

    response = client.post(
        "/api/analyze",
        data={"target_sequence": "ATGC"},
        files={"fasta_file": ("genome.fasta", large_content, "text/plain")},
    )
    assert response.status_code == 413
    assert "smaller than 10 MB" in response.json()["detail"]


def test_successful_analysis(monkeypatch):
    expected_result = {"records_processed": 1, "candidates": []}

    def mock_pipeline(**kwargs):
        return expected_result

    monkeypatch.setattr(api, "run_pipeline", mock_pipeline)

    response = client.post(
        "/api/analyze",
        data={
            "target_sequence": "ATGC",
            "max_mismatches": 2,
            "use_gpu": "false",
        },
        files={"fasta_file": ("genome.fasta", b">gene\nATGC", "text/plain")},
    )

    assert response.status_code == 200
    assert response.json() == expected_result


def test_pipeline_value_error(monkeypatch):
    def mock_pipeline(**kwargs):
        raise ValueError("Invalid DNA sequence")

    monkeypatch.setattr(api, "run_pipeline", mock_pipeline)

    response = client.post(
        "/api/analyze",
        data={"target_sequence": "ATGC"},
        files={"fasta_file": ("genome.fasta", b">gene\nATGC", "text/plain")},
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Invalid DNA sequence"


def test_unexpected_pipeline_error(monkeypatch):
    def mock_pipeline(**kwargs):
        raise RuntimeError("Internal test error")

    monkeypatch.setattr(api, "run_pipeline", mock_pipeline)

    response = client.post(
        "/api/analyze",
        data={"target_sequence": "ATGC"},
        files={"fasta_file": ("genome.fasta", b">gene\nATGC", "text/plain")},
    )

    assert response.status_code == 500
    assert response.json()["detail"] == (
        "An unexpected error occurred during DNA analysis."
    )
