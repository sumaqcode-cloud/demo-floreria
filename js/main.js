/**
 * Main JS - 18 Florería Template
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadConfig();
    initMobileMenu();
    updateFooterYear();
    initWhatsAppLinks();
    initSocialLinks();
}

function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.getAttribute('data-config');
        if (config[key]) el.textContent = config[key];
    });

    document.querySelectorAll('[data-phone-link]').forEach(el => {
        el.href = `tel:${config.phone}`;
    });

    const scheduleList = document.getElementById('schedule-list');
    if (scheduleList && config.schedule) {
        scheduleList.innerHTML = config.schedule.map(item => `
            <li><span>${item[0]}</span><span>${item[1]}</span></li>
        `).join('');
    }

    const mapWrap = document.getElementById('map-wrap');
    if (mapWrap && config.mapEmbedUrl) {
        mapWrap.innerHTML = `<iframe src="${config.mapEmbedUrl}" title="Ubicación de ${config.businessName}" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    }
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    const links = document.querySelectorAll('.main-nav a');

    if (!toggle || !nav) return;

    const closeMenu = () => {
        nav.classList.remove('active');
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('active');
        document.body.classList.toggle('menu-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });
}

function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-whatsapp]:not(.btn-buy-ws)').forEach(el => {
        const type = el.getAttribute('data-whatsapp');
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const message = config.messages[type] || config.messages.general;
            const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener');
        });
    });
}

function initSocialLinks() {
    const config = window.siteConfig;
    if (!config || !config.social) return;

    document.querySelectorAll('[data-social]').forEach(el => {
        const key = el.getAttribute('data-social');
        if (config.social[key]) el.href = config.social[key];
    });
}
