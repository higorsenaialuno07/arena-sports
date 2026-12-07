
---
name: arena-sports-frontend
description: Desenvolver e manter interfaces profissionais para um portal esportivo, com foco em notícias, futebol, outras modalidades, acessibilidade WCAG, responsividade e arquitetura escalável usando HTML5, SCSS e JavaScript ES6+.
---

# Arena Sports — Front-end Guidelines

## 1. Identidade visual

O Arena Sports é um portal de notícias esportivas.

A interface deve transmitir:
- Energia e dinamismo.
- Credibilidade jornalística.
- Competitividade.
- Modernidade.
- Clareza na apresentação das notícias.

### Paleta de cores

- Primary: #D71920
- Primary Dark: #A80F17
- Secondary: #101820
- Background: #F4F6F8
- Surface: #FFFFFF
- Text: #18212B
- Muted: #687481
- Border: #E2E7EC
- Success: #15803D

Não utilizar cores aleatórias fora da identidade visual.

## 2. Tipografia

- Fonte principal: Inter.
- Títulos: pesos 700 e 800.
- Textos: pesos 400 e 500.
- Informações secundárias: tamanho entre 12px e 14px.
- Títulos de notícias devem ter hierarquia visual clara.

## 3. HTML5 e acessibilidade

- Utilizar elementos semânticos: header, nav, main, section, article, aside e footer.
- Todos os controles devem possuir nomes acessíveis.
- Imagens devem possuir atributo alt adequado.
- Formulários devem possuir labels.
- Utilizar aria-live para mensagens dinâmicas.
- Garantir navegação por teclado.
- Utilizar :focus-visible.
- Manter contraste adequado entre texto e fundo.
- Não utilizar elementos interativos aninhados.

## 4. Organização SCSS

- Utilizar Sass com @use.
- Manter variáveis em _variables.scss.
- Utilizar metodologia BEM.
- Separar os estilos por componentes.
- Utilizar Grid e Flexbox.
- Evitar seletores excessivamente específicos.
- Evitar !important.
- Utilizar breakpoints consistentes.

## 5. JavaScript

- Utilizar JavaScript puro ES6+.
- Preferir const e let.
- Evitar variáveis globais desnecessárias.
- Utilizar addEventListener.
- Implementar filtros combináveis.
- Implementar pesquisa sem diferenciar maiúsculas e minúsculas.
- Implementar ordenação.
- Validar formulários.
- Atualizar resultados dinamicamente.
- Informar mudanças com aria-live.
- Tratar possíveis erros de execução.

## 6. Responsividade

Breakpoints:
- Mobile: até 600px.
- Tablet: até 900px.
- Desktop: acima de 900px.

A interface deve funcionar em celulares, tablets e computadores.

## 7. Componentes

Utilizar componentes visuais consistentes:
- Header.
- Navigation.
- Hero.
- News cards.
- Category filters.
- Search bar.
- Newsletter.
- Footer.

## 8. Regras de qualidade

- Não entregar código incompleto.
- Não utilizar pseudocódigo.
- Não omitir implementações.
- Não utilizar dados inventados como resultados esportivos ao vivo.
- Diferenciar notícias demonstrativas de informações verificadas.
- Preservar acessibilidade e responsividade em todas as alterações.
