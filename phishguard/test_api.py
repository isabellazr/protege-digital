import pytest
from fastapi.testclient import TestClient

from api import app

cliente = TestClient(app)


@pytest.mark.parametrize("texto,esperado", [
    ("Envie sua senha urgente", "revisar"),
    ("Reunião da equipe amanhã", "sem_alerta"),
    ("xyzzy", "inconclusivo"),
])
def test_triagem(texto, esperado):
    resposta = cliente.post("/analisar", json={"mensagem": texto})
    assert resposta.status_code == 200
    resultado = resposta.json()
    assert resultado["triagem"] == esperado
    if esperado == "revisar":
        assert 1 <= len(resultado["termos"]) <= 3
        assert all(t in texto.lower() for t in resultado["termos"])


@pytest.mark.parametrize("texto", ["   ", "a" * 2001, None])
def test_entrada_invalida(texto):
    assert cliente.post("/analisar", json={"mensagem": texto}).status_code == 422
