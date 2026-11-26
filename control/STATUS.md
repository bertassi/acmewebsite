# Status

## Tarefas abertas

| id | título | estado | depende de | indispensável | evidência |
|---|---|---|---|---|---|
| T-1 | Substituir os textos temporários (Lorem ipsum) por conteúdo definitivo | TODO | | | |
| T-2 | Implementar ou remover as ações dos formulários | TODO | | | |
| T-3 | Avaliar a publicação via GitHub Pages | TODO | | | |

## Verificações pendentes

- Testar responsividade em dispositivos móveis — fonte: `README.md` em `2ed35db`, linhas 85–103.
- Validar o HTML e o CSS (a marcação ainda não foi validada) — fonte: `README.md` em `2ed35db`, linhas 85–103.
- Revisar a acessibilidade das imagens (atributos `alt`) e dos formulários — fonte: `README.md` em `2ed35db`, linhas 85–103.

## Débitos técnicos

- Texto visível com erro em `src/services.html`: `Ge a Quote` (título do formulário de orçamento) — fonte: [services.html](../src/services.html).
- Texto visível com erro em `src/services.html`: `Email Adress` (placeholder do campo de e-mail do formulário de orçamento) — fonte: [services.html](../src/services.html).
- Os formulários apontam para `process.php` e `getaquote.php`, que não existem no projeto — fonte: atributos `action` em [src/](../src/) e `README.md` em `2ed35db`.
