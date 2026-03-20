(function () {
    const container = document.getElementById('pageStars');
    if (!container) return;
    const starCount = 150;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = star.style.height = (Math.random() * 2 + 1) + 'px';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        container.appendChild(star);
    }
})();

/* i18n - language switcher EN/RU */
const translations = {
    en: {
        'nav.home': 'Home',
        'nav.about': 'About Us',
        'nav.contacts': 'Contact Us',
        'nav.gallery': 'Gallery',
        'lang.short': 'EN',
        'hero.title': 'Welcome to NKB',
        'hero.subtitle': 'by Nkwe',
        'people.title': 'Genius People',
        'people.subtitle': 'Our team is the best in the world',
        'contacts.title': 'Contacts',
        'contacts.subtitle': 'Get in touch with our team',
        'gallery.title': 'Gallery',
        'gallery.subtitle': 'Our best moments',
        'contacts.telegram': 'Telegram',
        'footer.team': 'Team',
        'footer.contacts': 'Contacts',
        'footer.copy': '© 2025 NKB. by Nkwe'
    },
    ru: {
        'nav.home': 'Главная',
        'nav.about': 'О нас',
        'nav.contacts': 'Контакты',
        'nav.gallery': 'Галерея',
        'lang.short': 'RU',
        'hero.title': 'Добро пожаловать в NKB',
        'hero.subtitle': 'by Nkwe',
        'people.title': 'Наша команда',
        'people.subtitle': 'Лучшая команда в мире',
        'contacts.title': 'Контакты',
        'contacts.subtitle': 'Свяжитесь с нашей командой',
        'gallery.title': 'Галерея',
        'gallery.subtitle': 'Наши лучшие моменты',
        'contacts.telegram': 'Telegram',
        'footer.team': 'Команда',
        'footer.contacts': 'Контакты',
        'footer.copy': '© 2025 NKB. by Nkwe'
    }
};

const LANG_KEY = 'nkb-lang';

function getLang() {
    return localStorage.getItem(LANG_KEY) || 'en';
}

function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang === 'ru' ? 'ru' : 'en';
}

function applyTranslations(lang) {
    const t = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });
}

function initLang() {
    const savedLang = getLang();
    setLang(savedLang);
    applyTranslations(savedLang);

    const btn = document.getElementById('langBtn');
    if (btn) {
        btn.addEventListener('click', () => {
            const current = getLang();
            const next = current === 'en' ? 'ru' : 'en';
            setLang(next);
            applyTranslations(next);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initLang();

    // Mobile menu toggle
    const burger = document.getElementById('burgerBtn');
    const nav = document.getElementById('heNav');
    const overlay = document.getElementById('navOverlay');

    let scrollY = 0;

    function toggleMenu() {
        const isOpen = nav.classList.contains('he-nav--open');
    
        nav.classList.toggle('he-nav--open');
        overlay.classList.toggle('he-nav-overlay--active');
        burger.setAttribute('aria-expanded', !isOpen);
    
        if (isOpen) {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        } else {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        }
    }
    
    function closeMenu() {
        nav.classList.remove('he-nav--open');
        overlay.classList.remove('he-nav-overlay--active');
        burger.setAttribute('aria-expanded', 'false');
    
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
    }

    if (burger && nav && overlay) {
        burger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', closeMenu);
        nav.querySelectorAll('.he-nav-link').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }
});
