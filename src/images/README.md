# Imagens Placeholder

Este diretório contém as imagens placeholder do projeto.

## Estrutura de Pastas

- **logo/** - Logotipos e marcas
- **personagens/** - Imagens dos personagens do filme
- **cenas/** - Cenas do filme
- **icones/** - Ícones diversos

## Proporções das Imagens

### Logo
- Logo principal: 200x60px
- Logo hero: 400x120px

### Personagens
- Cards de personagens: 400x500px (proporção 4:5)

### Cenas
- Galeria de cenas: 400x250px (proporção 16:10)

### Poster
- Poster do filme: 500x700px (proporção ~5:7)

### Background Hero
- Background hero: 1920x1080px (proporção 16:9)

### Trailer
- Video placeholder: 800x450px (proporção 16:9)

### Ícones
- Ícones de prêmios: 80x80px (quadrado)

### Plataformas
- Logos plataformas: 200x100px (proporção 2:1)

## Substituindo as Imagens

Para substituir as imagens placeholder por imagens reais:

1. Adicione as imagens nas respectivas pastas mantendo as proporções indicadas
2. Atualize os caminhos no arquivo `index.html` de `https://via.placeholder.com/...` para `./dist/images/...`
3. Execute `npm run build` para processar as imagens com o gulp-imagemin

Exemplo:
```html
<!-- Antes -->
<img src="https://via.placeholder.com/400x500/444444/ffffff?text=John+Oldman" alt="John Oldman">

<!-- Depois -->
<img src="./dist/images/personagens/john-oldman.jpg" alt="John Oldman">
```
