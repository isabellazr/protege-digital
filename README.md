# Protege Digital

Projeto acadêmico introdutório de segurança da informação. O site reúne orientações sobre golpes virtuais, um quiz e um analisador educativo de links.

## Objetivos e impacto social

Mensagens fraudulentas, falsas promoções e pedidos de pagamento podem chegar por e-mail, redes sociais e aplicativos de mensagens. O projeto ajuda pessoas com diferentes níveis de familiaridade com tecnologia a reconhecer sinais de fraude e a praticar a verificação por canais oficiais antes de clicar, pagar ou fornecer dados. Esse é o impacto esperado do projeto. A redução de golpes ainda não foi medida.

## Tecnologias e arquivos

| Arquivo | Tecnologia | Função |
| --- | --- | --- |
| `index.html` | HTML | Estrutura do site, conteúdo educativo, formulário e quiz |
| `css/style.css` | CSS | Tema escuro, layout responsivo e foco visível para navegação pelo teclado |
| `js/script.js` | JavaScript | Quiz, interpretação local de URLs e exibição do resultado |

## Como executar no Windows

1. Extraia o ZIP e mantenha as pastas `css` e `js` ao lado do `index.html`.
2. Abra `index.html` com um duplo clique no Explorador de Arquivos. O navegador exibirá o site.
3. Para estudar ou editar, abra a pasta extraída no VS Code em **Arquivo → Abrir Pasta**. Salve as mudanças e recarregue a página.

O site funciona localmente, sem servidor, Node.js, npm ou dependências externas.

## Exemplos para testar

Cole os valores no formulário e pressione **Analisar link** ou **Enter**. Os endereços abaixo são apenas entradas de demonstração.

| Entrada | Resultado esperado |
| --- | --- |
| Campo vazio | Pedido para colar um endereço |
| `example.com` | Pedido para informar um endereço completo |
| `https:///example.com` | Endereço inválido |
| `https://example.com` | Host `example.com` e nenhum sinal das regras básicas |
| `http://example.com` | Alerta sobre HTTP |
| `https://example.com@example.org` | Host `example.org` e alerta sobre o caractere `@` |
| `https://192.0.2.10` | Alerta sobre IP |
| `https://café.example` | Alerta sobre caracteres internacionais |
| `ftp://example.com` | Pedido para usar HTTP ou HTTPS |

No quiz, escolha uma resposta incorreta e confira a explicação. Avance até a terceira pergunta e use **Recomeçar quiz** para voltar à primeira.

## Limitações e privacidade

O analisador interpreta somente o texto digitado. Ele não abre o endereço, não faz requisições, não segue redirecionamentos e não armazena o link. Também não verifica conteúdo, reputação do site ou validade do certificado. Um site fraudulento pode usar HTTPS e passar pelas regras, e sites legítimos podem apresentar sinais. Confirme mensagens inesperadas por um canal oficial conhecido.

## Entenda as alterações passo a passo

1. **Comece pelo HTML.** Localize `form-link`, `entrada-link` e `resultado-link`. Esses identificadores permitem que o JavaScript encontre o formulário, leia o campo e mostre o resultado. O evento do formulário atende tanto ao clique quanto à tecla Enter.
2. **Implemente o primeiro comportamento no JavaScript.** Encontre o manipulador de `submit`. `evento.preventDefault()` evita o envio convencional do formulário. Para praticar em uma cópia, comece exibindo uma mensagem fixa com `textContent` e teste o botão.
3. **Valide a entrada.** Em `analisarLink`, `trim()` remove espaços nas pontas e a função recusa entradas vazias ou sem HTTP/HTTPS explícito. `new URL(texto)` interpreta o endereço localmente. O bloco `catch` devolve uma mensagem quando o navegador não consegue interpretar o texto.
4. **Acrescente um sinal de cada vez.** Comece por `url.protocol` e compare os exemplos HTTP e HTTPS. Depois confira `url.hostname` com o exemplo do `@`. Leia as regras de IP e domínio internacional e teste cada uma usando a tabela.
5. **Mostre os resultados como texto.** O navegador recebe elementos criados com `createElement`. O host é inserido com `textContent`, sem virar HTML ou link clicável. Ao editar o campo, o resultado anterior é limpo.
6. **Ajuste o visual.** Em `:root` no CSS, altere `--verde` para experimentar a cor de destaque. Salve, recarregue e navegue com Tab para observar o contorno de foco. O quiz manteve suas três perguntas e recebeu um ajuste na mensagem de erro.

## Roteiro para a apresentação

1. Explique como mensagens inesperadas podem induzir alguém a clicar sem conferir o endereço.
2. Cole `https://example.com@example.org` e mostre onde o navegador identifica o host de destino.
3. Cole `https://example.com` e explique que a ausência de alertas significa apenas que as regras básicas não encontraram aqueles sinais.
4. Termine com uma pergunta do quiz e mostre como procurar um canal oficial por conta própria.

## Publicação futura no GitHub

1. Depois de aprovar a versão, crie um repositório chamado `protege-digital` ou abra o repositório correto se ele já existir. Escolha a visibilidade antes de confirmar.
2. No GitHub, use **Add file → Upload files**. Envie o conteúdo extraído mantendo `index.html` e `README.md` na raiz e as pastas `css` e `js` com seus arquivos. Em um repositório vazio, use o atalho para enviar arquivos existentes.
3. Revise a lista e confirme o commit com uma mensagem como `Adiciona analisador educativo de links`. Se já houver código no repositório, envie em uma nova branch e compare as versões em um pull request antes de integrar.
4. Para disponibilizar o site, use **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, a branch que contém a versão aprovada e a opção **/(root)**. Salve e abra o endereço exibido em **Pages** quando a implantação terminar.
5. Abra o site publicado e confira a navegação, os exemplos de teste e o quiz.

[Envio de arquivos no GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Configuração do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Autoria

Isabella Zeferino Rodrigues · Projeto acadêmico de conscientização em segurança da informação.
