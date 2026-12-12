# Acme Web Design

Um site institucional de exemplo para uma empresa fictícia de web design. O projeto foi criado para demonstrar como estruturar e estilizar um site responsivo simples e para servir de ponto de partida para estudos e novos projetos.

As páginas e os textos estão em inglês. A empresa, os serviços e os preços são fictícios. Os formulários simulam uma interação: **nenhuma informação é enviada ou armazenada**.

## O que você encontrará

- **Home:** apresentação da empresa e de suas áreas de atuação.
- **About:** descrição da empresa e de sua proposta de trabalho.
- **Services:** exemplos de serviços e preços, com um formulário de orçamento.
- **Newsletter:** formulário de inscrição presente nas três páginas.
- **Layout responsivo:** organização adaptada a telas menores e maiores.
- **Acessibilidade básica:** navegação por teclado, link para pular ao conteúdo, identificação dos campos e mensagens de retorno acessíveis.

## Veja o site

As imagens mostram a página inicial em diferentes tamanhos de tela.

**Computador**

![Página inicial da Acme Web Design em uma tela de computador](src/img/screenshots/desktop.png)

**Celular**

<img src="src/img/screenshots/celular.png" alt="Página inicial da Acme Web Design em uma tela de celular" width="300">

## Tecnologias e organização

O projeto usa tecnologias disponíveis no navegador, sem frameworks, dependências ou etapa de compilação:

| Camada | Responsabilidade | Onde encontrar |
| --- | --- | --- |
| HTML | Conteúdo, estrutura, links e campos dos formulários | `src/*.html` |
| CSS | Cores, tipografia, espaçamento e layout responsivo | `src/css/style.css` |
| JavaScript | Simulação do envio dos formulários | `src/js/demo.js` |

Os arquivos têm comentários que explicam as principais seções e escolhas. A separação entre as camadas facilita experimentar alterações no visual sem misturar estilos à estrutura das páginas.

## Como executar

Não é necessário instalar dependências. Baixe ou clone o repositório e abra o arquivo `src/index.html` em seu navegador. Use o menu para navegar entre as páginas.

Se preferir servir o site localmente e tiver o Python 3 instalado, abra um terminal na raiz do projeto e execute:

```sh
python -m http.server 8000 --directory src
```

Acesse [http://localhost:8000/](http://localhost:8000/). Para encerrar o servidor, pressione `Ctrl+C` no terminal.

## Como funcionam os formulários

Os formulários são uma demonstração, sem backend ou integração com serviços externos. Ao preencher os campos e clicar no botão, o navegador valida as informações e o JavaScript mostra uma mensagem simulada de sucesso. Use dados de exemplo, como `nome@exemplo.com`.

Os campos de e-mail exigem uma parte antes do `@` e um domínio com pelo menos um ponto. A validação confere o formato, mas não verifica se o endereço existe. Sem JavaScript, os botões permanecem desabilitados e a simulação não funciona.

## Como usar como exemplo

1. Comece por `src/index.html` para conhecer a estrutura de uma página e sua ligação com o CSS e o JavaScript.
2. Experimente mudar cores, espaçamentos ou o layout em `src/css/style.css` e observe o resultado em diferentes larguras de tela.
3. Compare as três páginas para entender como compartilham a navegação, o rodapé e os estilos.
4. Para criar seu próprio site, substitua textos, imagens, nome e preços pelos seus. Se precisar de formulários reais, será necessário implementar e validar uma solução de envio apropriada.

Cada página possui um título e uma descrição próprios, que também podem servir de exemplo para adaptar o conteúdo a mecanismos de busca. Se publicar seu site, revise esses textos e configure os recursos adequados ao endereço escolhido.

## Estrutura de arquivos

```text
acmewebsite/
├── src/
│   ├── index.html       Página inicial
│   ├── about.html       Sobre a empresa fictícia
│   ├── services.html    Serviços e formulário de orçamento
│   ├── css/style.css    Estilos e regras responsivas
│   ├── js/demo.js       Simulação dos formulários
│   └── img/             Imagens e ícones locais
├── control/             Estado e histórico do projeto
├── AGENTS.md            Instruções para agentes
├── CLAUDE.md            Referência às instruções para agentes
├── LICENSE              Texto da licença
└── README.md            Apresentação e instruções
```

O estado e as verificações pendentes estão em [control/STATUS.md](control/STATUS.md).

## Licença

O código é distribuído sob a GNU General Public License v3.0. Consulte [LICENSE](LICENSE) para conhecer os termos antes de reutilizá-lo.
