'use strict';

(function () {
    const nav = document.querySelector('.site-nav');
    if (!nav || nav.querySelector('.language-switch')) return;

    const script = document.currentScript;
    if (!script) return;

    const scriptUrl = new URL(script.src, window.location.href);
    const siteRoot = new URL('../../', scriptUrl);
    const relativePath = decodeURIComponent(window.location.pathname.replace(siteRoot.pathname, '')).replace(/^\/+/, '');
    const isEnglish = relativePath === 'en' || relativePath.startsWith('en/');

    function englishHash(path) {
        if (path.includes('experience')) return '#experience';
        if (path.includes('news')) return '#news';
        if (path.includes('wiss-2026')) return '#wiss2026';
        if (path.includes('ec2026')) return '#ec2026';
        if (path.includes('ec-special-issue')) return '#ec-special-issue';
        if (path.includes('interaction-2027')) return '#interaction2027';
        if (path.includes('ec2025')) return '#ec2025';
        if (path.includes('bottom-of-the-ninth')) return '#future';
        return '';
    }

    function japanesePath(hash) {
        const routes = {
            '#experience': 'experience.html',
            '#news': 'news.html',
            '#wiss2026': 'events/wiss-2026/',
            '#ec2026': 'events/ec2026/',
            '#ec-special-issue': 'events/ec-special-issue/',
            '#interaction2027': 'events/interaction-2027/',
            '#ec2025': 'events/ec2025/',
            '#future': 'bottom-of-the-ninth.html'
        };
        return routes[hash] || 'index.html';
    }

    const switcher = document.createElement('div');
    switcher.className = 'language-switch';
    switcher.setAttribute('aria-label', isEnglish ? 'Language' : '言語');

    const ja = document.createElement('a');
    ja.textContent = 'JA';
    ja.lang = 'ja';

    const en = document.createElement('a');
    en.textContent = 'EN';
    en.lang = 'en';

    const current = isEnglish ? en : ja;
    current.classList.add('is-current');
    current.setAttribute('aria-current', 'page');
    switcher.append(ja, en);
    nav.appendChild(switcher);

    function updateTargets() {
        ja.href = new URL(isEnglish ? japanesePath(window.location.hash) : relativePath || 'index.html', siteRoot).href;
        en.href = new URL('en/' + englishHash(relativePath), siteRoot).href;
    }

    updateTargets();
    if (isEnglish) window.addEventListener('hashchange', updateTargets);
})();

