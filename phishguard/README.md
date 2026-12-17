# PhishGuard AI

Experimento local de triagem de mensagens em português. Complementa o analisador de links do Protege Digital com uma API independente. O site continua funcionando sem a API.

## Rodar com Python 3.12

Na pasta phishguard, em um ambiente virtual ativo, execute

```bash
python -m pip install -r requirements.txt
python -m pytest -q
python -m uvicorn api:app
```

Ou use Docker na mesma pasta

```bash
docker build -t phishguard .
docker run --rm -p 127.0.0.1:8000:8000 phishguard
```

Em http://127.0.0.1:8000/docs abra POST /analisar, escolha **Try it out** e envie um exemplo fictício.

```json
{"mensagem":"Envie sua senha urgente"}
```

Resposta de exemplo

```json
{"triagem":"revisar","termos":["envie","urgente","envie sua"]}
```

## Leia o código nesta ordem

1. Em [api.py](api.py), o FastAPI recebe a mensagem. O Pydantic rejeita texto vazio ou acima de 2.000 caracteres.
2. Em [modelo.py](modelo.py), o TF-IDF transforma palavras e pares de palavras em números. Uma regressão logística aprende pesos a partir de 12 exemplos fictícios na inicialização.
3. A função analisar retorna até três termos que pesaram a favor de revisão. Sem vocabulário conhecido, retorna `inconclusivo`. O resultado `sem_alerta` não garante segurança.
4. Em [test_api.py](test_api.py), o cliente simula requisições sem abrir uma porta. Os testes verificam o comportamento da API, sem medir acurácia.

## Um erro para investigar

Compare a frase acima com “Nunca envie sua senha urgente”. O modelo sinaliza as duas para revisão. A palavra “nunca” não compensa os outros termos. Para investigar, reserve exemplos inéditos com negações, amplie os dados de treino e compare os falsos positivos antes e depois.

Protótipo educativo sem validação em dados reais. Use apenas exemplos fictícios em localhost. Não envie senhas ou mensagens pessoais. A API não acessa links nem chama serviços externos de IA.
