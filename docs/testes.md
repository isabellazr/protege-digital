# Verificação funcional

Teste local no Chromium com o conteúdo de index.html, css/style.css e js/script.js do repositório. Para repetir, abra o site e use os casos abaixo.

| Entrada ou ação | Resultado observado |
|---|---|
| `example.com` | Solicitação de endereço completo |
| `http://example.com` | Alerta sobre transporte sem HTTPS |
| `https://example.com` | Nenhum sinal básico e aviso sobre o limite da análise |
| `https://example.com@example.org` | Destino example.org e alerta sobre @ |
| Quiz com respostas B, C e A | Três explicações de acerto |
| Recomeçar | Retorno à pergunta sobre o banco |
| Janela com 390 px de largura | Sem rolagem horizontal no estado verificado |

O teste não mede aprendizagem nem cobre todos os navegadores. Como evolução, sugiro incluir uma pergunta sobre Pix agendado e verificar a navegação com leitor de tela.
