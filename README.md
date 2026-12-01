# Catálogo Harry Potter

Aplicação de revisão da disciplina de Coding. O leitor consulta os livros da PotterAPI em português, escolhe um título pelo ano de publicação e abre sua ficha com capa e sinopse.

## Como executar

Instale o Git, o Node.js 22.12 ou superior e o npm. Em um terminal, execute:

```sh
git clone https://github.com/Divasdoti/coding-potter-books.git
cd coding-potter-books
npm ci
npm run dev
```

Abra o endereço local que o Vite informar no terminal. Para conferir a versão de produção, execute `npm run build` e depois `npm run preview`. A consulta e as capas precisam de conexão com a internet.

## Como usar

1. Clique em **Buscar Livros**. Durante a consulta, o botão fica desabilitado e o catálogo exibe “Buscando livros...”.
2. Escolha um livro pelo título e pelo ano. A ficha apresenta capa, sinopse, ano de publicação e quantidade de páginas, quando disponível.
3. Use **Fechar** ou a tecla **Esc** para voltar ao título selecionado na lista. Para atualizar o acervo ou tentar novamente após uma falha, clique em **Buscar Livros**.

## Tecnologias e dados

React 19 controla os dados, o carregamento, a mensagem de erro e a seleção do livro. O Vite 7 prepara a aplicação para desenvolvimento e produção. O CSS adapta a lista e a ficha ao celular. Os testes de interface usam Playwright.

A busca faz um GET ao endpoint em português e usa o JSON da resposta. O ano vem de `releaseDate` (por exemplo, `Jun 26, 1997` resulta em `1997`). A ficha usa o endereço da capa fornecido em `cover`. [Documentação da PotterAPI](https://github.com/fedeperin/potterapi) · [Endpoint de livros em português](https://potterapi-fedeperin.vercel.app/pt/books)

## Equipe e planejamento

O quadro registra responsabilidades para acompanhamento pela equipe. Os commits, o Pull Request e o relatório de testes registram o trabalho executado no repositório.

| Integrante | Matrícula | Papel | Tarefa sob sua responsabilidade |
| --- | --- | --- | --- |
| Adrianne Vitória Araújo de Lima | 01888546 | Scrum Master | Acompanhar o quadro, a integração e a entrega. |
| Dimitrys Belarmino de Souza | 01357199 | Desenvolvedor | Acompanhar a integração com a API, a listagem e a ficha do livro. |
| Carlos Eduardo de Vasconcelos Luis | 01904246 | Testador | Validar a abertura, busca, listagem, seleção e conteúdo da ficha (T01–T05). |
| Maria Eduarda Oliveira de Souza | 01889250 | Documentador | Conferir as instruções de instalação, execução e consulta à API. |
| Gabrielle Sophia Felix Nunes de Souza | 01888389 | Testador | Validar fechamento, carregamento, recuperação e uso em celular (T06–T10). |
| Júlia Coimbra Ricca | 01881648 | Documentador | Conferir o registro dos resultados e as capturas de tela. |
| Davi Pinheiro de Carvalho Pereira | 01890677 | Desenvolvedor |

A composição informada pela equipe tem um desenvolvedor. O enunciado solicita pelo menos dois.

## Desenvolvimento com Git

A `main` é a branch de entrega. A equipe e o planejamento foram registrados no primeiro commit. A branch `feature/catalogo` reúne commits separados para a integração, a interface, os testes e a documentação. O Pull Request integra o histórico à `main` com um commit de merge. [Pull Requests do projeto](https://github.com/Divasdoti/coding-potter-books/pulls?q=is%3Apr)

## Testes realizados

Os dez cenários obrigatórios passaram no Chrome, com a versão de produção servida pelo Vite. A suíte usa respostas controladas para repetir situações como lentidão e falha HTTP. Um 11º teste consultou a API pública, exibiu os oito livros retornados e confirmou o carregamento da capa do primeiro. [Cenários, resultados e registro de defeitos](docs/testes.md)

Para reproduzir os dez cenários:

```sh
npx playwright install chromium
npm run build
npm test
```

Para incluir o teste com a API real, defina `TESTAR_API_REAL=1` no ambiente antes de executar `npm test`. No PowerShell, use `$env:TESTAR_API_REAL='1'`. Para usar o Google Chrome instalado, defina também `$env:PLAYWRIGHT_CHANNEL='chrome'`.

## Capturas de tela

![Listagem com os títulos e os anos dos oito livros retornados pela API](docs/imagens/listagem.png)

![Ficha de Harry Potter e a Pedra Filosofal com capa, ano, páginas e sinopse](docs/imagens/detalhes.png)
