# Registro de testes

Execução automatizada em 28/11/2026, no Windows, com Node.js 22.23.4, Google Chrome e Playwright. Os testes abriram a aplicação compilada por Vite em um servidor local. Cada cenário começou em um novo contexto de navegador.

| ID | Ação | Resultado observado | Status |
| --- | --- | --- | --- |
| T01 | Abrir o catálogo | Botão “Buscar Livros” visível, sem lista nem consulta ao endpoint na abertura. | Passou |
| T02 | Clicar em “Buscar Livros” | O navegador enviou GET ao endpoint e exibiu os dois itens da resposta de teste. | Passou |
| T03 | Inspecionar a lista | Os itens continham exclusivamente os títulos e os anos 1997 e 1998. Nenhuma capa na lista. | Passou |
| T04 | Selecionar o segundo livro | A ficha abriu com o título correspondente. Sem valor de páginas na resposta, o campo foi omitido. | Passou |
| T05 | Abrir o primeiro livro | A ficha mostrou título, ano, URL de capa da resposta, sinopse e 223 páginas. | Passou |
| T06 | Fechar pelo botão e pela tecla Esc | Nas duas operações, a ficha fechou e o foco voltou ao livro na lista. | Passou |
| T07 | Reter a resposta da API | “Buscando livros...” e botão desabilitado enquanto a resposta estava pendente. Ao liberá-la, a lista apareceu. | Passou |
| T08 | Responder à primeira consulta com HTTP 503 | A interface explicou a falha. Um segundo clique carregou a lista com sucesso. | Passou |
| T09 | Repetir a busca com resposta diferente | A lista passou de dois títulos para um, sem manter o item antigo nem duplicar linhas. | Passou |
| T10 | Usar tela de 360 × 780 px | Busca, seleção e fechamento funcionaram. Página e ficha couberam na largura disponível. | Passou |
| Integração | Consultar a PotterAPI pública e selecionar o primeiro livro | Oito títulos na lista. A sinopse correspondeu à resposta e o navegador carregou a imagem da capa. | Passou |

## Defeitos

Nenhum defeito foi observado nos cenários executados. A resposta HTTP 503 do T08 foi provocada pelo teste para validar a recuperação.

Para registrar um defeito durante a revisão da equipe, abra uma Issue com o cenário, os passos para reproduzir, o resultado esperado, o obtido e o status da correção. Ao validar uma correção, vincule o commit ou Pull Request e registre o resultado da nova execução.

## Evidências

Os casos reproduzíveis ficam em [catalogo.spec.js](../tests/catalogo.spec.js) e [potterapi.spec.js](../tests/potterapi.spec.js). O teste de integração produziu as imagens de [listagem](imagens/listagem.png) e [detalhes](imagens/detalhes.png). As responsabilidades de conferência da equipe constam no [quadro do projeto](../README.md#equipe-e-planejamento).
