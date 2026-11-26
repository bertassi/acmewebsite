# Acme Web Design

Site institucional estático criado com HTML e CSS puro. O projeto apresenta uma empresa fictícia de web design e serve como exercício prático de páginas estáticas, navegação entre páginas, layout responsivo básico e organização de assets locais.

O projeto não possui backend: os formulários são apenas visuais. Não há testes automatizados nem pipeline de publicação configurado.

Estado atual, próximos passos e pendências: [control/STATUS.md](control/STATUS.md).

## Como Executar

Nenhuma instalação ou etapa de build é necessária.

Abra diretamente:

```text
src/index.html
```

Ou rode um servidor estático servindo a pasta `src/`:

```bash
python -m http.server 8000 --directory src
```

Depois acesse:

```text
http://localhost:8000/
```

## Estrutura

```text
acmewebsite/
|-- src/
|   |-- index.html
|   |-- about.html
|   |-- services.html
|   |-- css/
|   |   `-- style.css
|   `-- img/
|-- control/
|   |-- STATUS.md
|   `-- historico.md
|-- AGENTS.md
|-- CLAUDE.md
|-- LICENSE
`-- README.md
```

## Arquivos Principais

| Arquivo | Função |
| --- | --- |
| `src/index.html` | Página inicial com destaque, newsletter e apresentação de serviços. |
| `src/about.html` | Página institucional “Sobre”. |
| `src/services.html` | Página de serviços e formulário visual de orçamento. |
| `src/css/style.css` | Estilos globais, layout e regras responsivas. |
| `src/img/` | Imagens, ícones e logos usados pelo site. |

## Tecnologias

- HTML;
- CSS;
- media queries;
- imagens locais.

## Funcionalidades

- Navegação entre Home, About e Services.
- Página inicial com seção de destaque.
- Apresentação de HTML5, CSS3 e design gráfico.
- Lista de serviços com preços demonstrativos.
- Formulários visuais para newsletter e orçamento.
- Layout básico adaptado para telas menores.

## Licença

Este projeto está licenciado sob a GNU General Public License v3.0. Consulte `LICENSE`.
