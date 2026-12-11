const perguntas = [
  {
    pergunta: "Uma pessoa que diz ser do banco pede sua senha por mensagem. O que você faz?",
    alternativas: [
      "Envio a senha para resolver rapidamente.",
      "Não envio e entro em contato com o banco por um canal oficial.",
      "Encaminho a mensagem para amigos."
    ],
    correta: 1,
    explicacao: "Nunca compartilhe sua senha. Procure o banco pelo aplicativo, site ou telefone oficial."
  },
  {
    pergunta: "Você recebe um link inesperado prometendo um prêmio. Qual é a atitude mais segura?",
    alternativas: [
      "Clico imediatamente para não perder a oferta.",
      "Compartilho meus dados para confirmar o prêmio.",
      "Desconfio e verifico a informação nos canais oficiais, sem usar o link recebido."
    ],
    correta: 2,
    explicacao: "Ofertas inesperadas podem ser iscas. Verifique por um canal oficial."
  },
  {
    pergunta: "Alguém conhecido pede dinheiro por um número novo. O que fazer?",
    alternativas: [
      "Confirmo a identidade por uma ligação ou outro contato conhecido antes de transferir.",
      "Faço a transferência sem perguntar.",
      "Peço o código que chegou por SMS."
    ],
    correta: 0,
    explicacao: "Confirme o pedido por outro meio antes de enviar dinheiro. Nunca compartilhe códigos."
  }
];

let indice = 0;
const perguntaEl = document.getElementById("pergunta");
const alternativasEl = document.getElementById("alternativas");
const feedbackEl = document.getElementById("feedback");
const proximaBtn = document.getElementById("proxima");

function mostrarPergunta() {
  const atual = perguntas[indice];
  perguntaEl.textContent = atual.pergunta;
  feedbackEl.textContent = "";
  proximaBtn.hidden = true;
  alternativasEl.innerHTML = "";

  atual.alternativas.forEach((texto, i) => {
    const botao = document.createElement("button");
    botao.className = "alternativa";
    botao.textContent = texto;
    botao.addEventListener("click", () => responder(i));
    alternativasEl.appendChild(botao);
  });
}

function responder(escolha) {
  const atual = perguntas[indice];
  const botoes = alternativasEl.querySelectorAll("button");
  botoes.forEach((botao, i) => {
    botao.disabled = true;
    if (i === atual.correta) botao.classList.add("certa");
    if (i === escolha && escolha !== atual.correta) botao.classList.add("errada");
  });

  feedbackEl.textContent = escolha === atual.correta
    ? "Correto! " + atual.explicacao
    : "Não é a opção mais segura. " + atual.explicacao;
  proximaBtn.hidden = false;
  proximaBtn.textContent = indice === perguntas.length - 1 ? "Recomeçar quiz" : "Próxima pergunta";
}

proximaBtn.addEventListener("click", () => {
  indice = (indice + 1) % perguntas.length;
  mostrarPergunta();
});

mostrarPergunta();

// URL interpreta a estrutura do endereço sem abrir a página.
function analisarLink(entrada) {
  const texto = entrada.trim();
  if (!texto) {
    return { titulo: "Cole um endereço para começar." };
  }
  if (!/^https?:\/\//i.test(texto)) {
    return { titulo: "Use um endereço completo com https:// ou http://." };
  }

  // Evita aceitar formatos que URL corrigiria silenciosamente.
  const autoridade = texto.slice(texto.indexOf("//") + 2).split(/[/?#]/)[0];
  if (!autoridade || /[\s\\\u0000-\u001f\u007f]/u.test(texto)) {
    return { titulo: "Endereço inválido. Revise o texto colado." };
  }

  let url;
  try {
    url = new URL(texto);
  } catch {
    return { titulo: "Endereço inválido. Revise o texto colado." };
  }

  const sinais = [];
  if (url.protocol === "http:") {
    sinais.push("O endereço usa HTTP, sem a proteção de transporte do HTTPS.");
  }
  if (autoridade.includes("@")) {
    sinais.push("Há um @ na parte inicial. O texto antes dele pode esconder qual é o host de destino.");
  }
  if (/^\d+(\.\d+){3}$/.test(url.hostname) || url.hostname.startsWith("[")) {
    sinais.push("O endereço usa um IP no lugar de um nome de domínio. Confira se isso é esperado.");
  }
  if (url.hostname.split(".").some(parte => parte.startsWith("xn--"))) {
    sinais.push("O domínio usa caracteres internacionais. Observe se há letras parecidas com as de outro domínio.");
  }

  return {
    titulo: sinais.length ? "Sinais para conferir" : "Nenhum sinal das regras básicas foi encontrado",
    host: url.hostname,
    sinais
  };
}

const formLink = document.getElementById("form-link");
const entradaLink = document.getElementById("entrada-link");
const resultadoLink = document.getElementById("resultado-link");

formLink.addEventListener("submit", evento => {
  evento.preventDefault();
  const resultado = analisarLink(entradaLink.value);
  const titulo = document.createElement("strong");
  titulo.textContent = resultado.titulo;
  resultadoLink.replaceChildren(titulo);
  entradaLink.setAttribute("aria-invalid", String(!resultado.host));

  if (!resultado.host) return;

  const host = document.createElement("p");
  host.textContent = "Host de destino: " + resultado.host;
  resultadoLink.appendChild(host);

  if (resultado.sinais.length) {
    const lista = document.createElement("ul");
    resultado.sinais.forEach(sinal => {
      const item = document.createElement("li");
      item.textContent = sinal;
      lista.appendChild(item);
    });
    resultadoLink.appendChild(lista);
  }

  const orientacao = document.createElement("p");
  orientacao.textContent = "A análise não confirma se o site é seguro. Se a mensagem for inesperada, procure o canal oficial por conta própria.";
  resultadoLink.appendChild(orientacao);
});

entradaLink.addEventListener("input", () => {
  resultadoLink.replaceChildren();
  entradaLink.removeAttribute("aria-invalid");
});

document.getElementById("botao-link").disabled = false;
