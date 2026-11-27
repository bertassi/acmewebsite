# Acme Web Design

Este é o site institucional de uma empresa fictícia de web design, feito só com HTML e CSS puro. Serve como exercício de páginas estáticas, navegação entre páginas, layout responsivo básico e organização das imagens e dos estilos locais.

Não há backend. Os formulários de newsletter e de orçamento são apenas visuais: não enviam nada para lugar nenhum. Os preços da página de serviços também são de exemplo.

Estado atual, próximos passos e pendências: [control/STATUS.md](control/STATUS.md).

## Como executar

Você não precisa instalar nada nem rodar build. Abra o arquivo `src/index.html` no navegador.

Se preferir um servidor local, é preciso ter Python 3. Na raiz do projeto, rode:

```bash
python3 -m http.server 8000 --directory src
```

Depois abra `http://localhost:8000/` no navegador. Clique em **Services** no menu: você deve ver a lista de serviços com os preços de exemplo e o formulário de orçamento.

## O que tem no site

- Navegação entre Home, About e Services.
- Página inicial com seção de destaque e formulário de newsletter.
- Apresentação de HTML5, CSS3 e design gráfico.
- Lista de serviços com preços demonstrativos e formulário de orçamento.
- Layout básico adaptado para telas menores, com media queries.

## Estrutura

```text
acmewebsite/
|-- src/
|   |-- index.html      página inicial
|   |-- about.html      página institucional "Sobre"
|   |-- services.html   serviços e formulário visual de orçamento
|   |-- css/
|   |   `-- style.css   estilos globais, layout e regras responsivas
|   `-- img/            imagens, ícones e logos usados pelo site
|-- control/            estado do projeto
|-- AGENTS.md
|-- CLAUDE.md
|-- LICENSE
`-- README.md
```

## Licença

Este projeto usa a GNU General Public License v3.0. Veja o arquivo [LICENSE](LICENSE).
