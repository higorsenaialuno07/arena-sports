
'use strict';

// ==========================================
// ARENA SPORTS — APPLICATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // ======================================
    // ELEMENTOS DO DOM
    // ======================================

    const newsGrid = document.querySelector('#newsGrid');
    const searchInput = document.querySelector('#searchInput');
    const sortSelect = document.querySelector('#sortSelect');
    const filterButtons = document.querySelectorAll('.filter-button');
    const categoryCards = document.querySelectorAll('.category-card');
    const newsCount = document.querySelector('#newsCount');
    const emptyMessage = document.querySelector('#emptyMessage');

    const newsletterForm = document.querySelector('#newsletterForm');
    const emailInput = document.querySelector('#emailInput');
    const formFeedback = document.querySelector('#formFeedback');

    const menuButton = document.querySelector('.header__menu-button');
    const navigation = document.querySelector('#navigation');

    // ======================================
    // ESTADO DA APLICAÇÃO
    // ======================================

    let activeCategory = 'Todos';
    let searchTerm = '';

    const newsCards = Array.from(
        newsGrid.querySelectorAll('.news-card')
    );

    // ======================================
    // NORMALIZAÇÃO DE TEXTO
    // ======================================

    function normalizeText(text) {
        return text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    // ======================================
    // FILTROS E PESQUISA
    // ======================================

    function filterNews() {

        const normalizedSearch = normalizeText(searchTerm);

        const filteredNews = newsCards.filter(card => {

            const category = card.dataset.category;

            const title = card.querySelector('h3').textContent;

            const description = card.querySelector('p').textContent;

            const date = card.querySelector('.news-card__date').textContent;

            const matchesCategory =
                activeCategory === 'Todos' ||
                category === activeCategory;

            const searchableContent = normalizeText(
                `${title} ${description} ${category} ${date}`
            );

            const matchesSearch =
                searchableContent.includes(normalizedSearch);

            return matchesCategory && matchesSearch;

        });

        sortNews(filteredNews);

        updateNewsCount(filteredNews.length);

        updateEmptyMessage(filteredNews.length);

    }

    // ======================================
    // ORDENAÇÃO
    // ======================================

    function sortNews(news) {

        const sortMode = sortSelect.value;

        const sortedNews = [...news];

        if (sortMode === 'recent') {

            sortedNews.sort((a, b) => {
                return new Date(b.dataset.date) - new Date(a.dataset.date);
            });

        } else if (sortMode === 'oldest') {

            sortedNews.sort((a, b) => {
                return new Date(a.dataset.date) - new Date(b.dataset.date);
            });

        } else if (sortMode === 'title') {

            sortedNews.sort((a, b) => {

                const titleA = normalizeText(
                    a.querySelector('h3').textContent
                );

                const titleB = normalizeText(
                    b.querySelector('h3').textContent
                );

                return titleA.localeCompare(titleB, 'pt-BR');

            });

        }

        const fragment = document.createDocumentFragment();

        sortedNews.forEach(card => {
            fragment.appendChild(card);
        });

        newsGrid.replaceChildren(fragment);

    }

    // ======================================
    // CONTADOR DE RESULTADOS
    // ======================================

    function updateNewsCount(total) {

        const label = total === 1 ? 'notícia' : 'notícias';

        newsCount.textContent = `${total} ${label}`;

    }

    // ======================================
    // MENSAGEM DE RESULTADO VAZIO
    // ======================================

    function updateEmptyMessage(total) {

        const hasResults = total > 0;

        emptyMessage.hidden = hasResults;

        newsGrid.hidden = !hasResults;

    }

    // ======================================
    // ATUALIZAÇÃO DOS FILTROS
    // ======================================

    function updateActiveFilters(category) {

        filterButtons.forEach(button => {

            const isActive = button.dataset.filter === category;

            button.classList.toggle(
                'filter-button--active',
                isActive
            );

            button.setAttribute(
                'aria-pressed',
                String(isActive)
            );

        });

        categoryCards.forEach(card => {

            const isActive = card.dataset.category === category;

            card.classList.toggle(
                'category-card--active',
                isActive
            );

            card.setAttribute(
                'aria-pressed',
                String(isActive)
            );

        });

    }

    function selectCategory(category) {

        activeCategory = category;

        updateActiveFilters(category);

        filterNews();

    }

    // ======================================
    // EVENTOS DOS FILTROS
    // ======================================

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            selectCategory(button.dataset.filter);

        });

    });

    // ======================================
    // EVENTOS DAS CATEGORIAS
    // ======================================

    categoryCards.forEach(card => {

        card.setAttribute('aria-pressed', 'false');

        card.addEventListener('click', () => {

            selectCategory(card.dataset.category);

            document.querySelector('#noticias').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        });

    });

    // ======================================
    // EVENTO DE PESQUISA
    // ======================================

    searchInput.addEventListener('input', event => {

        searchTerm = event.target.value;

        filterNews();

    });

    // ======================================
    // EVENTO DE ORDENAÇÃO
    // ======================================

    sortSelect.addEventListener('change', () => {

        filterNews();

    });

    // ======================================
    // MENU RESPONSIVO
    // ======================================

    function closeMenu() {

        navigation.classList.remove('navigation--open');

        menuButton.setAttribute('aria-expanded', 'false');

        menuButton.setAttribute('aria-label', 'Abrir menu');

    }

    menuButton.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('navigation--open');

        menuButton.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Fechar menu' : 'Abrir menu'
        );

    });

    navigation.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', closeMenu);

    });

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape') {

            closeMenu();

        }

    });

    document.addEventListener('click', event => {

        const clickedInsideMenu =
            navigation.contains(event.target) ||
            menuButton.contains(event.target);

        if (!clickedInsideMenu) {

            closeMenu();

        }

    });

    // ======================================
    // NEWSLETTER
    // ======================================

    function showFeedback(message, type) {

        formFeedback.textContent = message;

        formFeedback.classList.remove(
            'newsletter__feedback--success',
            'newsletter__feedback--error'
        );

        formFeedback.classList.add(
            `newsletter__feedback--${type}`
        );

    }

    function validateEmail(email) {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);

    }

    newsletterForm.addEventListener('submit', event => {

        event.preventDefault();

        const email = emailInput.value.trim();

        if (!email) {

            showFeedback(
                'Por favor, informe seu endereço de e-mail.',
                'error'
            );

            emailInput.focus();

            return;

        }

        if (!validateEmail(email)) {

            showFeedback(
                'Informe um endereço de e-mail válido.',
                'error'
            );

            emailInput.focus();

            return;

        }

        showFeedback(
            'Cadastro demonstrativo validado com sucesso!',
            'success'
        );

        newsletterForm.reset();

    });

    // ======================================
    // ESTADO INICIAL
    // ======================================

    filterNews();

});

    // ======================================
    // TABELA DO BRASILEIRÃO 2026
    // ======================================

    const standingsContainer = document.querySelector('#standingsContainer');

    async function loadStandings() {

        if (!standingsContainer) return;

        const apiUrl = 'https://api-futebol.com.br';
        const apiToken = 'test_111c9c75859d52d3fc8ef9314caaea'; // Substitua pela sua chave

        try {

            const response = await fetch(apiUrl, {
                headers: {
                    Authorization: `Bearer ${apiToken}`
                }
            });

            if (!response.ok) {
                throw new Error(`Erro HTTP: ${response.status}`);
            }

            const data = await response.json();

            renderStandings(data);

        } catch (error) {

            standingsContainer.innerHTML =
                '<p class="standings__error">Não foi possível carregar a classificação no momento.</p>';

            console.error('Erro ao buscar Brasileirão:', error);

        }

    }

    function renderStandings(teams) {

        const rows = teams.map(item => `
            <tr>
                <td>${item.posicao}º</td>
                <td class="standings__team">
                    <img src="${item.time.escudo}" alt="${item.time.nome_popular}" width="24" height="24" loading="lazy">
                    <span>${item.time.nome_popular}</span>
                </td>
                <td><strong>${item.pontos}</strong></td>
                <td>${item.jogos}</td>
                <td>${item.vitorias}</td>
                <td>${item.saldo_gols}</td>
            </tr>
        `).join('');

        standingsContainer.innerHTML = `
            <table class="standings__table">
                <thead>
                    <tr>
                        <th>Pos</th>
                        <th>Clube</th>
                        <th>P</th>
                        <th>J</th>
                        <th>V</th>
                        <th>SG</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>
        `;

    }

    loadStandings();
