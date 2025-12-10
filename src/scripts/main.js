document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('[data-tab-button]');
    const faqQuestions = document.querySelectorAll('[data-faq-question]');
    const heroSection = document.querySelector('.hero');
    const alturaHero = heroSection ? heroSection.clientHeight : 0;

    // Gerenciamento do header no scroll
    window.addEventListener('scroll', function() {
        const posicaoAtual = window.scrollY;

        if (posicaoAtual < alturaHero) {
            ocultaElementosDoHeader();
        } else {
            exibeElementosDoHeader();
        }
    });

    // Sistema de abas para personagens
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].addEventListener('click', function(evento) {
            const abaAlvo = evento.target.dataset.tabButton;
            const aba = document.querySelector(`[data-tab-id=${abaAlvo}]`);
            
            if (aba) {
                escondeTodasAbas();
                aba.classList.add('characters__content--is-active');
                removeBotaoAtivo();
                evento.target.classList.add('characters__tabs__button--is-active');
            }
        });
    }

    // Sistema de accordion para FAQ
    for (let i = 0; i < faqQuestions.length; i++) {
        faqQuestions[i].addEventListener('click', abreOuFechaResposta);
    }

    // Scroll suave para links âncora
    const linksAncora = document.querySelectorAll('a[href^="#"]');
    for (let i = 0; i < linksAncora.length; i++) {
        linksAncora[i].addEventListener('click', function(evento) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '##') {
                evento.preventDefault();
                const destino = document.querySelector(href);
                if (destino) {
                    destino.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }
});

function ocultaElementosDoHeader() {
    const header = document.querySelector('.header');
    if (header) {
        header.classList.add('header--is-hidden');
    }
}

function exibeElementosDoHeader() {
    const header = document.querySelector('.header');
    if (header) {
        header.classList.remove('header--is-hidden');
    }
}

function abreOuFechaResposta(elemento) {
    const classe = 'faq__questions__item--is-open';
    const elementoPai = elemento.target.parentNode;

    if (elementoPai) {
        elementoPai.classList.toggle(classe);
    }
}

function removeBotaoAtivo() {
    const buttons = document.querySelectorAll('[data-tab-button]');

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('characters__tabs__button--is-active');
    }
}

function escondeTodasAbas() {
    const tabsContainer = document.querySelectorAll('[data-tab-id]');

    for (let i = 0; i < tabsContainer.length; i++) {
        tabsContainer[i].classList.remove('characters__content--is-active');
    }
}
