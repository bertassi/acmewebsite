# Acme Web Design

Um site institucional de exemplo para uma empresa fictícia de web design. O projeto demonstra como estruturar e estilizar um site responsivo simples e serve como ponto de partida para estudos e novos projetos.

As páginas estão em inglês. A empresa, os serviços e os preços são fictícios; os formulários apenas simulam uma interação.

## O que há no site

| Página | Conteúdo |
| --- | --- |
| [Home](src/index.html) | Apresentação da empresa e de suas áreas de atuação. |
| [About](src/about.html) | Descrição da empresa e de sua proposta de trabalho. |
| [Services](src/services.html) | Exemplos de serviços e preços, com formulário de orçamento. |

As três páginas incluem um formulário de newsletter. O layout se adapta a diferentes tamanhos de tela e oferece recursos básicos de acessibilidade, como navegação por teclado, link para pular ao conteúdo e identificação dos campos.

## Tecnologias

O site usa recursos disponíveis no navegador, sem frameworks, dependências ou etapa de compilação:

| Camada | Responsabilidade | Arquivos |
| --- | --- | --- |
| HTML | Conteúdo, estrutura, links e formulários. | [Páginas em `src/`](src/) |
| CSS | Cores, tipografia, espaçamento e layout responsivo. | [style.css](src/css/style.css) |
| JavaScript | Simulação do envio dos formulários. | [demo.js](src/js/demo.js) |

Os comentários no código explicam as principais seções e escolhas. A separação entre as camadas facilita experimentar alterações na apresentação sem misturar estilos à estrutura das páginas.

## Como executar

Baixe ou clone o repositório e abra [src/index.html](src/index.html) no navegador. Nenhuma instalação de dependências é necessária.

Se preferir um servidor local e tiver o Python 3 instalado, abra um terminal na raiz do projeto e execute:

```sh
python -m http.server 8000 --directory src
```

Acesse [http://localhost:8000/](http://localhost:8000/). Para encerrar o servidor, pressione `Ctrl+C` no terminal. Em outro servidor estático, configure `src/` como diretório público.

## Como funcionam os formulários

Os formulários de newsletter e orçamento são demonstrações, sem backend ou integração com serviços externos. O navegador valida os campos e o JavaScript mostra uma confirmação simulada. **Nenhuma informação é enviada ou armazenada.**

Os e-mails devem ter uma parte antes do `@` e um domínio com ponto, como `nome@exemplo.com`. Essa validação confere o formato, mas não verifica se o endereço existe. Sem JavaScript, os botões permanecem desabilitados.

## Como estudar e adaptar

1. Comece por [src/index.html](src/index.html) para conhecer a estrutura da página e sua ligação com o CSS e o JavaScript.
2. Experimente mudar cores, espaçamentos ou o layout em [style.css](src/css/style.css) e observe o resultado em diferentes larguras de tela.
3. Compare as páginas para entender como compartilham navegação, rodapé e estilos.
4. Para criar seu próprio site, substitua os dados fictícios. Se precisar de formulários reais, implemente uma solução de envio apropriada e valide os dados no servidor.

## Como contribuir

1. Abrir [src/index.html](src/index.html) no navegador, sem instalar nada.
2. Conferir cada página alterada em celular, tablet e desktop.
3. Validar o HTML no [validador do W3C](https://validator.w3.org/) e o CSS no [validador de CSS](https://jigsaw.w3.org/css-validator/).
4. Manter os recursos de acessibilidade: navegação por teclado, link para pular ao conteúdo e campos identificados.
5. Enviar a mudança com uma imagem do antes e do depois.

## Documentação

Em [docs/](docs/), o [guia de SEO](docs/SEO.md) apresenta os recursos existentes, diagramas verticais e orientações para adaptar o conteúdo e publicar um site.

## Estrutura do projeto

```text
acmewebsite/
├── src/
│   ├── index.html       Página inicial
│   ├── about.html       Sobre a empresa fictícia
│   ├── services.html    Serviços e formulário de orçamento
│   ├── css/style.css    Estilos e regras responsivas
│   ├── js/demo.js       Simulação dos formulários
│   └── img/             Imagens e ícones locais
├── docs/                Documentação complementar
├── control/             Estado e histórico do projeto
├── AGENTS.md            Instruções para agentes
├── CLAUDE.md            Referência às instruções para agentes
├── LICENSE              Texto da licença
└── README.md            Apresentação e instruções
```

## Estado e licença

O estado e as verificações pendentes estão em [control/STATUS.md](control/STATUS.md). O código é distribuído sob a GNU General Public License v3.0; consulte [LICENSE](LICENSE) antes de reutilizá-lo.
