from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

# Exemplos fictícios e rotulados para estudo.
amostras = {
    "revisar": [
        "Urgente envie sua senha agora",
        "Confirme sua senha para evitar bloqueio",
        "Envie o código de verificação agora",
        "Conta bloqueada clique no link urgente",
        "Pague a taxa para liberar seu prêmio",
        "Clique aqui e confirme seus dados bancários",
    ],
    "sem_alerta": [
        "A reunião começa amanhã",
        "Segue o relatório da equipe",
        "Seu pedido chegou",
        "Vamos almoçar hoje",
        "A aula de matemática foi adiada",
        "Nunca compartilhe sua senha",
    ],
}

textos = [frase for grupo in amostras.values() for frase in grupo]
rotulos = [nome for nome, grupo in amostras.items() for _ in grupo]
vetor = TfidfVectorizer(strip_accents="unicode", ngram_range=(1, 2))
modelo = LogisticRegression().fit(vetor.fit_transform(textos), rotulos)


def analisar(mensagem: str) -> dict:
    entrada = vetor.transform([mensagem])
    if entrada.nnz == 0:
        return {"triagem": "inconclusivo", "termos": []}

    # Contribuições para a classe revisar no modelo binário.
    fator = 1 if modelo.classes_[1] == "revisar" else -1
    pesos = fator * modelo.coef_[0] * entrada.toarray()[0]
    nomes = vetor.get_feature_names_out()
    termos = [str(nomes[i]) for i in pesos.argsort()[::-1][:3] if pesos[i] > 0]
    rotulo = modelo.predict(entrada)[0]
    return {"triagem": str(rotulo), "termos": termos}
