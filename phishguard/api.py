from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict, Field

from modelo import analisar

app = FastAPI(title="PhishGuard AI", description="Experimento educativo. Use dados fictícios.")


class Entrada(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    mensagem: str = Field(min_length=1, max_length=2000)


@app.post("/analisar")
def classificar(entrada: Entrada):
    return analisar(entrada.mensagem)
