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

## Autoria

Isabella Zeferino Rodrigues · Projeto acadêmico de conscientização em segurança da informação.
