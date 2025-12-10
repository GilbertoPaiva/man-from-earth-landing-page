# Landing Page - O Homem da Terra (The Man from Earth)

Landing page desenvolvida para o filme "O Homem da Terra", uma obra de ficção científica que questiona história, ciência e fé através de uma narrativa envolvente.

![The Man from Earth](https://via.placeholder.com/800x400/1a1a2e/ffffff?text=O+Homem+da+Terra+-+Landing+Page)

## 📋 Sobre o Projeto

Este projeto foi criado como exercício de desenvolvimento web, aplicando conceitos modernos de HTML5, CSS3 (SASS), JavaScript e automação com Gulp. A landing page apresenta:

- Design responsivo e moderno
- Sistema de abas interativas
- FAQ com accordion
- Galeria de imagens
- Animações suaves
- Estrutura semântica

## 🎬 Sobre o Filme

"O Homem da Terra" (2007) é um filme de ficção científica que conta a história de John Oldman, um professor universitário que revela ser um homem das cavernas de 14.000 anos. O filme é conhecido por seu roteiro inteligente e debates filosóficos profundos.

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **SASS/SCSS** - Pré-processador CSS com variáveis e mixins
- **JavaScript ES5+** - Interatividade e manipulação do DOM
- **Gulp** - Automação de tarefas
  - Compilação de SASS
  - Minificação de JavaScript
  - Otimização de imagens

## 📁 Estrutura do Projeto

```
landing-page-homem-da-terra/
├── src/
│   ├── images/           # Imagens do projeto
│   │   ├── logo/
│   │   ├── personagens/
│   │   ├── cenas/
│   │   └── icones/
│   ├── scripts/
│   │   └── main.js       # JavaScript principal
│   └── styles/
│       ├── main.scss     # Arquivo SCSS principal
│       ├── _variaveis.scss
│       ├── _header.scss
│       ├── _hero.scss
│       ├── _synopsis.scss
│       ├── _characters.scss
│       ├── _gallery.scss
│       ├── _trailer.scss
│       ├── _awards.scss
│       ├── _where-to-watch.scss
│       ├── _faq.scss
│       └── _footer.scss
├── dist/                 # Arquivos compilados (gerados pelo Gulp)
├── assets/
│   └── fonts/
├── index.html
├── gulpfile.js
├── package.json
└── README.md
```

## 🛠️ Instalação e Uso

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/GilbertoPaiva/landing-page-homem-da-terra.git
cd landing-page-homem-da-terra
```

2. Instale as dependências:
```bash
npm install
```

### Comandos Disponíveis

- **Desenvolvimento** (watch mode):
```bash
npm run dev
```
Inicia o Gulp em modo watch, recompilando automaticamente quando houver alterações nos arquivos SCSS e JS.

- **Build de Produção**:
```bash
npm run build
```
Compila e otimiza todos os arquivos para produção.

## 🎨 Funcionalidades

### 1. Header Dinâmico
- Header que se oculta ao rolar para baixo na seção hero
- Reaparece ao rolar para outras seções

### 2. Sistema de Abas (Personagens)
- Navegação entre diferentes personagens do filme
- Animações suaves de transição

### 3. FAQ Interativo
- Accordion com perguntas frequentes
- Animação de abertura/fechamento

### 4. Galeria de Imagens
- Grid responsivo com efeito hover
- Adaptação automática para diferentes tamanhos de tela

### 5. Scroll Suave
- Links de âncora com scroll suave
- Melhor experiência de navegação

## 📱 Responsividade

O projeto é totalmente responsivo, com breakpoints para:

- **Mobile**: até 768px
- **Tablet**: até 1024px
- **Desktop**: acima de 1024px

## 🖼️ Imagens Placeholder

Atualmente o projeto utiliza imagens placeholder via `via.placeholder.com`. Para substituir por imagens reais:

1. Adicione as imagens em `src/images/` nas respectivas pastas
2. Mantenha as proporções indicadas no arquivo `src/images/README.md`
3. Atualize os caminhos no `index.html`
4. Execute `npm run build` para processar as imagens

## 🌐 Deploy

O projeto pode ser hospedado em qualquer uma destas plataformas:

### Netlify
1. Crie uma conta no [Netlify](https://www.netlify.com/)
2. Execute `npm run build` localmente
3. Arraste a pasta do projeto para o Netlify Drop
4. Ou conecte seu repositório GitHub para deploy automático

### GitHub Pages
1. Execute `npm run build`
2. Faça commit da pasta `dist/`
3. Configure GitHub Pages para usar a branch main ou gh-pages

### Vercel
1. Instale o Vercel CLI: `npm i -g vercel`
2. Execute `vercel` na pasta do projeto
3. Siga as instruções

### Cloudflare Pages
1. Conecte seu repositório no Cloudflare Pages
2. Configure o build command: `npm run build`
3. Configure o output directory: `.`

## 🎯 Boas Práticas Aplicadas

- ✅ Código semântico e acessível
- ✅ Nomenclatura BEM para classes CSS
- ✅ Organização modular de estilos (SCSS partials)
- ✅ JavaScript vanilla sem dependências externas
- ✅ Otimização de imagens
- ✅ Minificação de CSS e JS
- ✅ Responsividade mobile-first
- ✅ Uso de variáveis CSS/SCSS
- ✅ Comentários descritivos no código

## 📝 Checklist de Desenvolvimento

- [x] Estrutura HTML semântica
- [x] Sistema de estilos modular (SCSS)
- [x] Responsividade completa
- [x] Interatividade com JavaScript
- [x] Automação com Gulp
- [x] Imagens placeholder com proporções corretas
- [x] Documentação completa
- [ ] Deploy em produção
- [ ] Substituição de imagens reais

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto é licenciado sob a licença ISC - veja o arquivo LICENSE para detalhes.

## 👤 Autor

**Gilberto Paiva**

- GitHub: [@GilbertoPaiva](https://github.com/GilbertoPaiva)

## 🙏 Agradecimentos

- Inspiração no design de plataformas de streaming modernas
- Filme "The Man from Earth" (2007) por Jerome Bixby
- Comunidade de desenvolvedores web

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!

## 📚 Recursos Adicionais

- [Documentação SASS](https://sass-lang.com/documentation)
- [Gulp.js](https://gulpjs.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Can I Use](https://caniuse.com/) - Compatibilidade de navegadores
