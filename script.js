const enableNewYearTheme = null;
const enableHalloweenTheme = null;
const enableFoundationTheme = null;

function getActiveSeasonalTheme(date) {
    const d = date || new Date();
    const month = d.getMonth() + 1;
    const day = d.getDate();

    if ((month === 12 && day >= 2) || (month === 1 && day < 15)) return 'snow';
    if ((month === 10 && day >= 2) || (month === 11 && day < 2)) return 'halloween';
    if (month === 3 && day >= 25 && day <= 27) return 'foundation';
    return null;
}

function isThemeEnabled(theme) {
    const forced = {
        snow: enableNewYearTheme,
        halloween: enableHalloweenTheme,
        foundation: enableFoundationTheme
    };
    if (forced[theme] === true) return true;
    if (forced[theme] === false) return false;
    return getActiveSeasonalTheme() === theme;
}

function findThemeStylesheet(themeName) {
    const fragment = '/themes/' + themeName + '.css';
    const links = document.querySelectorAll('link[rel="stylesheet"]');
    for (let i = 0; i < links.length; i++) {
        if (links[i].href && links[i].href.indexOf(fragment) !== -1) return links[i];
    }
    return null;
}

function findThemeScript(themeName) {
    const fragment = '/themes/' + themeName + '.js';
    const scripts = document.querySelectorAll('script[src]');
    for (let i = 0; i < scripts.length; i++) {
        if (scripts[i].src && scripts[i].src.indexOf(fragment) !== -1) return scripts[i];
    }
    return null;
}

function applySeasonalTheme(themeName, active) {
    const existingCss = findThemeStylesheet(themeName);
    const existingJs = findThemeScript(themeName);
    const hasJs = themeName === 'snow' || themeName === 'foundation';

    if (active) {
        if (!existingCss) {
            const css = document.createElement('link');
            css.rel = 'stylesheet';
            css.href = 'themes/' + themeName + '.css';
            document.head.appendChild(css);
        }
        if (hasJs && !existingJs) {
            const js = document.createElement('script');
            js.src = 'themes/' + themeName + '.js';
            document.body.appendChild(js);
        }
        if (themeName === 'halloween') {
            const menuEmoji = document.querySelector('.sidebar-menu .menu-emoji');
            if (menuEmoji) menuEmoji.textContent = '🎃';
        }
    } else {
        if (existingCss) existingCss.remove();
        if (existingJs) existingJs.remove();
        if (themeName === 'snow') {
            const el = document.getElementById('snow');
            if (el) el.remove();
        }
        if (themeName === 'foundation') {
            const el = document.getElementById('confetti');
            if (el) el.remove();
        }
        if (themeName === 'halloween') {
            const menuEmoji = document.querySelector('.sidebar-menu .menu-emoji');
            if (menuEmoji) menuEmoji.textContent = '👋';
        }
    }
}

function applySeasonalThemes() {
    applySeasonalTheme('snow', isThemeEnabled('snow'));
    applySeasonalTheme('halloween', isThemeEnabled('halloween'));
    applySeasonalTheme('foundation', isThemeEnabled('foundation'));
    if (pages.welcome && pages.welcome.classList.contains('active')) {
        updateWelcomePage();
    }
}

function storageGet(key) {
    try {
        return localStorage.getItem(key);
    } catch (_) {
        return null;
    }
}

function storageSet(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (_) {}
}

function detectLang() {
    const saved = storageGet('lang');
    if (saved === 'en' || saved === 'ru') return saved;
    const nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    if (nav.indexOf('ru') === 0) return 'ru';
    return 'en';
}

function detectTheme() {
    const saved = storageGet('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    return 'dark';
}

const products = [
    {
        key: 'panchaTool',
        name: 'pancha tool',
        url: 'https://github.com/notLurkink/Pancha-tool',
        gitlabUrl: 'https://gitlab.com/lurkink/pancha-tool',
        avatar: 'productsicons/panchatoolavatar.webp',
        screenshots: ['info/panchatool.webp'],
        badge: 'python',
        directDownload: 'files/panchatool.zip'
    },
    {
        key: 'panchaToolSapphire',
        name: 'pancha tool sapphire',
        url: 'https://github.com/notLurkink/Pancha-Tool-sapphire',
        gitlabUrl: 'https://gitlab.com/lurkink/pancha-tool-sapphire',
        avatar: 'productsicons/panchatoolsapphireavatar.webp',
        screenshots: ['info/panchatoolsapphire.webp'],
        badge: 'python',
        directDownload: 'files/Pancha_tool_sapphire.zip'
    },
    {
        key: 'panchaTool2',
        name: 'pancha tool 2',
        url: 'https://github.com/notLurkink/panchatool2',
        gitlabUrl: 'https://gitlab.com/lurkink/pancha-tool-2',
        avatar: 'productsicons/panchatool2avatar.webp',
        screenshots: ['info/panchatool2.webp'],
        badge: 'c++',
        directDownload: 'files/panchatool2.exe'
    },
    {
        key: 'panchaTool25',
        name: 'pancha tool 2.5',
        url: 'https://github.com/notLurkink/Pancha-tool-2.5',
        gitlabUrl: 'https://gitlab.com/lurkink/pancha-tool-2.5',
        avatar: 'productsicons/panchatool25avatar.webp',
        screenshots: ['info/panchatool2.5.webp'],
        badge: 'python',
        directDownload: 'files/panchatool25.zip'
    },
    {
        key: 'panchaTool3',
        name: 'pancha tool 3',
        url: 'https://github.com/notLurkink/panchaTool3',
        gitlabUrl: 'https://gitlab.com/lurkink/pancha-tool-3',
        avatar: 'productsicons/panchatool3avatar.webp',
        screenshots: ['info/panchatool3.webp'],
        badge: 'python',
        directDownload: 'files/panchatool3.zip'
    },
    {
        key: 'panchaTool3Plus',
        name: 'pancha tool 3+',
        url: '#',
        gitlabUrl: '#',
        avatar: 'productsicons/panchatool3plusavatar.webp',
        screenshots: ['othericons/notfound.webp'],
        badge: 'c++',
        soon: true
    },
    {
        key: 'panchaLauncher',
        name: 'pancha launcher',
        url: 'https://github.com/notLurkink/panchaLauncher',
        gitlabUrl: 'https://gitlab.com/lurkink/pancha-launcher',
        avatar: 'productsicons/panchalauncheravatar.webp',
        screenshots: ['info/panchalauncher.webp'],
        badge: 'c#',
        directDownload: 'files/Plauncher.zip'
    },
    {
        key: 'kabanlo',
        name: 'kabanlo',
        url: 'https://github.com/notLurkink/kabanlo',
        gitlabUrl: 'https://gitlab.com/lurkink/kabanlo',
        avatar: 'productsicons/kabanloavatar.webp',
        screenshots: ['info/kabanlo.webp'],
        badge: 'python',
        directDownload: 'files/kabanlo.zip'
    }
];

let currentLang = detectLang();
let currentProductIndex = 0;
let currentPageId = null;

const productList = document.getElementById('productList');
const topbarTitle = document.getElementById('topbarTitle');
const detailBackText = document.getElementById('detailBackText');

const pages = {
    welcome: document.getElementById('page-welcome'),
    products: document.getElementById('page-products'),
    contact: document.getElementById('page-contact'),
    changelog: document.getElementById('page-changelog'),
    about: document.getElementById('page-about'),
    productDetail: document.getElementById('page-product-detail')
};

function getProductComment(p) {
    const t = translations[currentLang];
    if (t.productComments && t.productComments[p.key] !== undefined) return t.productComments[p.key];
    return '';
}

function getProductReleaseDate(p) {
    const t = translations[currentLang];
    if (t.productReleaseDates && t.productReleaseDates[p.key] !== undefined) {
        return `${t.releaseDate} ${t.productReleaseDates[p.key]}`;
    }
    return '';
}

function getDirectDownloadUrl(p) {
    return p.directDownload || null;
}

function getBadgeIcon(badge) {
    const icons = {
        python: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.11-3.402 3.348-3.402h5.765s3.235.052 3.235-3.127V3.243S18.307 0 11.914 0zM8.72 1.868a1.053 1.053 0 1 1 0 2.106 1.053 1.053 0 0 1 0-2.106z"/><path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.11 3.402-3.348 3.402H9.454s-3.235-.052-3.235 3.127v5.29S5.693 24 12.086 24zm3.194-1.868a1.053 1.053 0 1 1 0-2.106 1.053 1.053 0 0 1 0 2.106z"/></svg>`,
        'c++': `<span class="badge-lang">C<sup>++</sup></span>`,
        'c#': `<span class="badge-lang">C<sup>#</sup></span>`
    };
    return icons[badge] || null;
}

const ICON_GITHUB = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`;

const ICON_GITLAB = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.955 13.587l-1.342-4.135-2.664-8.189a.455.455 0 0 0-.867 0L16.418 9.45H7.582L4.918 1.263a.455.455 0 0 0-.867 0L1.387 9.452.045 13.587a.924.924 0 0 0 .331 1.023L12 23.054l11.624-8.443a.92.92 0 0 0 .331-1.024"/></svg>`;

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2200);
}

function renderProducts() {
    productList.innerHTML = '';
    const t = translations[currentLang];

    products.forEach((p, index) => {
        const item = document.createElement('div');
        item.className = 'product-item';

        const hasGithub = p.url && p.url !== '#';
        const hasGitlab = p.gitlabUrl && p.gitlabUrl !== '#';
        let actionHTML = '';

        if (p.soon) {
            actionHTML = `
                <span class="btn-action btn-icon disabled" aria-label="${t.github}" title="${t.github}">${ICON_GITHUB}</span>
                <span class="btn-action btn-icon disabled" aria-label="${t.gitlab}" title="${t.gitlab}">${ICON_GITLAB}</span>
            `;
        } else {
            actionHTML = `
                ${hasGithub
                    ? `<a href="${p.url}" target="_blank" rel="noopener" class="btn-action btn-icon" aria-label="${t.github}" title="${t.github}">${ICON_GITHUB}</a>`
                    : `<span class="btn-action btn-icon disabled" aria-label="${t.github}" title="${t.github}">${ICON_GITHUB}</span>`}
                ${hasGitlab
                    ? `<a href="${p.gitlabUrl}" target="_blank" rel="noopener" class="btn-action btn-icon" aria-label="${t.gitlab}" title="${t.gitlab}">${ICON_GITLAB}</a>`
                    : `<span class="btn-action btn-icon disabled" aria-label="${t.gitlab}" title="${t.gitlab}">${ICON_GITLAB}</span>`}
            `;
        }

        let commentHTML = getProductComment(p);
        if (p.key === 'kabanlo' && commentHTML && commentHTML.length > 75) {
            let truncated = commentHTML.slice(0, 75);
            const lastSpace = truncated.lastIndexOf(' ');
            if (lastSpace > 0) {
                truncated = truncated.slice(0, lastSpace);
            }
            commentHTML = `${truncated}<a href="#" class="kabanlo-expand" data-index="${index}">...</a>`;
        }

        item.innerHTML = `
            <div class="product-avatar">
                <img src="${p.avatar}" alt="${p.name}" data-retries="0">
                <div class="avatar-placeholder" style="display:none;">P</div>
            </div>
            <div class="product-info">
                <div class="product-header">
                    <span class="product-name" data-index="${index}">${p.name}</span>
                </div>
                <div class="product-description">${commentHTML}</div>
            </div>
            <div class="product-action">${actionHTML}</div>
        `;

        const avatarImg = item.querySelector('.product-avatar img');
        if (avatarImg) {
            avatarImg.onerror = function () {
                let retries = parseInt(this.dataset.retries || '0', 10);
                if (retries < 3) {
                    this.dataset.retries = retries + 1;
                    setTimeout(() => {
                        this.src = p.avatar + '?retry=' + retries;
                    }, 1000);
                } else {
                    this.style.display = 'none';
                    if (this.nextElementSibling) {
                        this.nextElementSibling.style.display = 'flex';
                    }
                }
            };
        }

        item.querySelector('.product-name').addEventListener('click', () => showProductDetail(index));
        item.querySelector('.product-avatar').addEventListener('click', () => showProductDetail(index));

        const expandBtn = item.querySelector('.kabanlo-expand');
        if (expandBtn) {
            expandBtn.addEventListener('click', (e) => {
                e.preventDefault();
                showProductDetail(index, false, true);
            });
        }

        productList.appendChild(item);
    });
}

function getGreetingKey() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'greetingMorning';
    if (hour >= 12 && hour < 18) return 'greetingAfternoon';
    if (hour >= 18 && hour < 23) return 'greetingEvening';
    return 'greetingNight';
}

function updateWelcomePage() {
    const t = translations[currentLang];
    const greetEl = document.getElementById('welcomeGreeting');
    if (!greetEl) return;

    const emoji = isThemeEnabled('halloween') ? '🎃' : '👋';
    greetEl.textContent = `${t[getGreetingKey()]} ${emoji}`;
}

function updateTopbar(pageId) {
    const t = translations[currentLang];
    if (pageId === 'productDetail') {
        document.body.classList.add('product-detail-active');
        if (detailBackText) detailBackText.textContent = t.backToStore;
    } else {
        document.body.classList.remove('product-detail-active');
        if (topbarTitle) topbarTitle.textContent = t[pageId] || '';
    }
}

function sortChangelogLogs() {
    const order = {
        'added': 1, 'добавлено': 1,
        'fixed': 2, 'исправлено': 2,
        'reworked': 3, 'changed': 3, 'переработано': 3, 'переработан': 3, 'изменено': 3,
        'improved': 4, 'улучшено': 4,
        'removed': 5, 'удалено': 5
    };

    document.querySelectorAll('.log-list').forEach(list => {
        const items = Array.from(list.querySelectorAll('li'));
        items.sort((a, b) => {
            const pa = a.dataset.pin === 'top' ? 0 : 1;
            const pb = b.dataset.pin === 'top' ? 0 : 1;
            if (pa !== pb) return pa - pb;

            const getOrder = (el) => {
                const text = el.textContent.trim().toLowerCase();
                const firstWord = text.split(/[\s-]/)[0];
                return order[firstWord] || 99;
            };
            return getOrder(a) - getOrder(b);
        });
        items.forEach(li => list.appendChild(li));
    });
}

function applyLanguage(lang) {
    currentLang = lang;
    storageSet('lang', lang);
    document.documentElement.lang = lang;
    const t = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] === undefined) return;
        if (key === 'welcomeYears') {
            el.innerHTML = t[key];
        } else if (el.children.length === 0) {
            el.textContent = t[key];
        } else {
            const target = el.querySelector('span');
            if (target) target.textContent = t[key];
        }
    });

    document.querySelectorAll('.changelog-item').forEach(item => {
        const log = item.querySelector('.changelog-log');
        const btn = item.querySelector('.changelog-toggle-btn');
        if (log && btn) {
            const isOpen = log.classList.contains('open');
            const label = isOpen ? t.close : t.info;
            const textSpan = btn.querySelector('.halloween-btn-text');
            if (textSpan) textSpan.textContent = label;
            else btn.textContent = label;
        }
    });

    renderProducts();
    updateWelcomePage();
    updateTopbar(currentPageId);
    sortChangelogLogs();

    if (pages.productDetail && pages.productDetail.classList.contains('active')) {
        showProductDetail(currentProductIndex, true);
    }
}

function showPage(pageId) {
    if (!pages[pageId]) return;

    if (currentPageId === pageId) return;

    currentPageId = pageId;

    Object.values(pages).forEach(p => {
        if (p) p.classList.remove('active');
    });
    pages[pageId].classList.add('active');

    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageId) item.classList.add('active');
    });

    document.querySelectorAll('.bottom-nav .bottom-nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageId) item.classList.add('active');
    });

    if (pageId === 'changelog') {
        document.querySelectorAll('.changelog-log').forEach(l => {
            l.classList.remove('open');
        });
        document.querySelectorAll('.changelog-item').forEach(item => {
            item.classList.remove('is-open');
            const btn = item.querySelector('.changelog-toggle-btn');
            if (btn) {
                const textSpan = btn.querySelector('.halloween-btn-text');
                if (textSpan) textSpan.textContent = translations[currentLang].info;
                else btn.textContent = translations[currentLang].info;
            }
        });
        document.querySelectorAll('.log-list-wrap').forEach(l => {
            l.classList.remove('open');
        });
        document.querySelectorAll('.changelog-date-header').forEach(h => {
            h.classList.remove('active');
        });
        sortChangelogLogs();
    }

    if (pageId === 'welcome') updateWelcomePage();

    updateTopbar(pageId);
    storageSet('currentPage', pageId);

    window.scrollTo(0, 0);
}

function showProductDetail(index, silent, scrollToDesc = false) {
    const p = products[index];
    if (!p) return;

    const t = translations[currentLang];
    currentProductIndex = index;
    currentPageId = 'productDetail';

    const avatarEl = document.getElementById('detailAvatar');
    if (!avatarEl) return;
    avatarEl.innerHTML = '';

    const img = document.createElement('img');
    img.src = p.avatar;
    img.alt = p.name;
    img.onerror = function () {
        this.style.display = 'none';
        avatarEl.textContent = 'P';
    };
    avatarEl.appendChild(img);

    const badgeEl = document.getElementById('detailBadge');
    if (badgeEl) {
        const icon = getBadgeIcon(p.badge);
        badgeEl.innerHTML = icon || (p.badge || 'tool');
    }

    const nameEl = document.getElementById('detailName');
    if (nameEl) {
        nameEl.textContent = p.name;
    }

    const dateEl = document.getElementById('detailReleaseDate');
    if (dateEl) {
        const dateText = getProductReleaseDate(p);
        if (dateText) {
            dateEl.textContent = dateText;
            dateEl.style.display = '';
        } else {
            dateEl.textContent = '';
            dateEl.style.display = 'none';
        }
    }

    const descEl = document.getElementById('detailFullDesc');
    if (descEl) descEl.textContent = getProductComment(p);

    const statusEl = document.getElementById('detailStatus');
    if (statusEl) {
        if (p.status) {
            statusEl.textContent = t[p.status] || p.status;
            statusEl.className = 'detail-status ' + p.status;
            statusEl.style.display = '';
        } else {
            statusEl.style.display = 'none';
        }
    }

    const hasGithub = !!(p.url && p.url !== '#' && !p.soon);
    const hasGitlab = !!(p.gitlabUrl && p.gitlabUrl !== '#' && !p.soon);
    const hasDirectUrl = !!(getDirectDownloadUrl(p) && !p.soon);

    const githubBtn = document.getElementById('detailGithubBtn');
    if (githubBtn) {
        githubBtn.innerHTML = ICON_GITHUB;
        githubBtn.setAttribute('aria-label', t.github);
        githubBtn.title = t.github;
        if (hasGithub) {
            githubBtn.href = p.url;
            githubBtn.classList.remove('disabled');
            githubBtn.removeAttribute('aria-disabled');
        } else {
            githubBtn.href = '#';
            githubBtn.classList.add('disabled');
            githubBtn.setAttribute('aria-disabled', 'true');
        }
        githubBtn.style.display = '';
    }

    const gitlabBtn = document.getElementById('detailGitlabBtn');
    if (gitlabBtn) {
        gitlabBtn.innerHTML = ICON_GITLAB;
        gitlabBtn.setAttribute('aria-label', t.gitlab);
        gitlabBtn.title = t.gitlab;
        if (hasGitlab) {
            gitlabBtn.href = p.gitlabUrl;
            gitlabBtn.classList.remove('disabled');
            gitlabBtn.removeAttribute('aria-disabled');
        } else {
            gitlabBtn.href = '#';
            gitlabBtn.classList.add('disabled');
            gitlabBtn.setAttribute('aria-disabled', 'true');
        }
        gitlabBtn.style.display = '';
    }

    const downloadBtn = document.getElementById('detailDownloadBtn');
    if (downloadBtn) {
        downloadBtn.style.display = '';
        if (hasDirectUrl) {
            downloadBtn.classList.remove('disabled');
            downloadBtn.removeAttribute('aria-disabled');
            downloadBtn.dataset.url = getDirectDownloadUrl(p);
        } else {
            downloadBtn.classList.add('disabled');
            downloadBtn.setAttribute('aria-disabled', 'true');
            delete downloadBtn.dataset.url;
        }
    }

    const actionsBlock = document.getElementById('detailActionsBlock');
    if (actionsBlock) {
        actionsBlock.style.display = (hasGithub || hasGitlab || hasDirectUrl || p.soon) ? '' : 'none';
    }

    const screenshotsBlock = document.getElementById('detailScreenshotsBlock');
    const screenshotsEl = document.getElementById('detailScreenshots');
    if (screenshotsEl) {
        screenshotsEl.innerHTML = '';

        const hasScreenshots = p.screenshots && p.screenshots.length;
        const isDark = !document.body.classList.contains('light');
        const notfoundSrc = isDark ? 'othericons/notfoundB.webp' : 'othericons/notfoundW.webp';

        if (hasScreenshots) {
            p.screenshots.forEach(src => {
                const wrapper = document.createElement('div');
                wrapper.className = 'screenshot-wrapper';

                const shot = document.createElement('img');
                let actualSrc = src.includes('notfound') ? notfoundSrc : src;

                shot.src = actualSrc;
                shot.alt = p.name;
                shot.className = 'detail-screenshot';
                shot.dataset.realSrc = actualSrc;

                const isNotFound = actualSrc.includes('notfound');

                if (isNotFound) {
                    wrapper.classList.add('no-zoom');
                    wrapper.style.cursor = 'default';
                } else {
                    wrapper.addEventListener('click', () => {
                        if (shot.dataset.isMissing === '1') return;
                        window.openLightbox(shot.dataset.realSrc, p.name);
                    });
                }

                shot.onerror = function () {
                    if (this.dataset.isMissing === '1') return;
                    this.dataset.isMissing = '1';
                    this.src = 'info/missing.webp';
                    wrapper.classList.add('missing');
                };

                wrapper.appendChild(shot);
                screenshotsEl.appendChild(wrapper);
            });
        } else {
            const wrapper = document.createElement('div');
            wrapper.className = 'screenshot-wrapper missing no-zoom';
            wrapper.style.cursor = 'default';

            const shot = document.createElement('img');
            shot.src = notfoundSrc;
            shot.alt = p.name;
            shot.className = 'detail-screenshot';
            shot.dataset.realSrc = notfoundSrc;
            shot.dataset.isMissing = '1';

            wrapper.appendChild(shot);
            screenshotsEl.appendChild(wrapper);
        }

        if (screenshotsBlock) screenshotsBlock.style.display = '';
    }

    if (!silent) {
        Object.values(pages).forEach(pg => {
            if (pg) pg.classList.remove('active');
        });
        if (pages.productDetail) pages.productDetail.classList.add('active');

        document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === 'products') item.classList.add('active');
        });

        document.querySelectorAll('.bottom-nav .bottom-nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === 'products') item.classList.add('active');
        });

        document.body.classList.add('product-detail-active');
        if (detailBackText) detailBackText.textContent = t.backToStore;

        window.scrollTo(0, 0);
    }

    storageSet('currentPage', 'productDetail');
    storageSet('currentProduct', String(index));

    if (scrollToDesc) {
        setTimeout(() => {
            const fullDescEl = document.getElementById('detailFullDesc');
            if (fullDescEl) {
                fullDescEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 150);
    }
}

document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
    item.addEventListener('click', function () {
        const pageId = this.dataset.page;
        if (pageId) showPage(pageId);
    });
});

document.querySelectorAll('.bottom-nav .bottom-nav-item').forEach(item => {
    item.addEventListener('click', function () {
        const pageId = this.dataset.page;
        if (pageId) showPage(pageId);
    });
});

document.querySelectorAll('.contact-copy').forEach(el => {
    el.addEventListener('click', function () {
        const text = this.dataset.copy;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            showToast(translations[currentLang].successfullyCopied);
        }).catch(() => {});
    });
});

document.querySelectorAll('.changelog-card').forEach(card => {
    const item = card.closest('.changelog-item');
    if (!item) return;
    const log = item.querySelector('.changelog-log');
    const btn = item.querySelector('.changelog-toggle-btn');
    if (!log || !btn) return;

    const textSpan = btn.querySelector('.halloween-btn-text');

    function setLabel(label) {
        if (textSpan) textSpan.textContent = label;
        else btn.textContent = label;
    }

    setLabel(translations[currentLang].info);

    const toggle = function (e) {
        if (e) e.stopPropagation();
        const isOpening = !log.classList.contains('open');

        document.querySelectorAll('.changelog-item').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('is-open');
                const otherLog = otherItem.querySelector('.changelog-log');
                if (otherLog) otherLog.classList.remove('open');

                otherItem.querySelectorAll('.log-list-wrap').forEach(wrap => {
                    wrap.classList.remove('open');
                    if (wrap.previousElementSibling) {
                        wrap.previousElementSibling.classList.remove('active');
                    }
                });

                const otherBtn = otherItem.querySelector('.changelog-toggle-btn');
                if (otherBtn) {
                    const otherTextSpan = otherBtn.querySelector('.halloween-btn-text');
                    if (otherTextSpan) otherTextSpan.textContent = translations[currentLang].info;
                    else otherBtn.textContent = translations[currentLang].info;
                }
            }
        });

        log.classList.toggle('open', isOpening);
        item.classList.toggle('is-open', isOpening);
        setLabel(isOpening ? translations[currentLang].close : translations[currentLang].info);

        if (!isOpening) {
            item.querySelectorAll('.log-list-wrap').forEach(wrap => {
                wrap.classList.remove('open');
                if (wrap.previousElementSibling) {
                    wrap.previousElementSibling.classList.remove('active');
                }
            });
        }
    };

    const header = card.querySelector('.product-header');
    if (header) header.addEventListener('click', toggle);
    if (btn) btn.addEventListener('click', toggle);
});

document.querySelectorAll('.changelog-date-header').forEach(header => {
    header.addEventListener('click', function () {
        const currentWrap = this.nextElementSibling;
        if (!currentWrap) return;

        const isCurrentlyOpen = currentWrap.classList.contains('open');
        const logInner = this.closest('.changelog-log-inner');

        if (logInner) {
            logInner.querySelectorAll('.log-list-wrap').forEach(wrap => {
                wrap.classList.remove('open');
                if (wrap.previousElementSibling) {
                    wrap.previousElementSibling.classList.remove('active');
                }
            });
        }

        if (!isCurrentlyOpen) {
            currentWrap.classList.add('open');
            this.classList.add('active');
        }
    });
});

const welcomeStoreBtn = document.getElementById('welcomeStoreBtn');
if (welcomeStoreBtn) welcomeStoreBtn.addEventListener('click', () => showPage('products'));

const detailBackBtn = document.getElementById('detailBackBtn');
if (detailBackBtn) detailBackBtn.addEventListener('click', () => showPage('products'));

function sanitizeFilename(name) {
    if (!name) return null;
    let s = String(name)
        .replace(/[/\\]/g, '_')
        .replace(/[\x00-\x1f\x7f]/g, '');
    s = s.trim();
    if (!s || s === '.' || s === '..') return null;
    return s;
}

function getFilenameFromPath(path) {
    if (!path) return null;
    try {
        const urlObj = new URL(path, window.location.href);
        const raw = (urlObj.pathname.split('/').pop() || '').trim();
        if (!raw) return null;
        let decoded = raw;
        try { decoded = decodeURIComponent(raw); } catch (_) { decoded = raw; }
        if (/\.[a-z0-9]{1,8}$/i.test(decoded)) {
            return sanitizeFilename(decoded);
        }
        return null;
    } catch (_) {
        return null;
    }
}

function getFilenameFromContentDisposition(header) {
    if (!header) return null;
    const m = String(header).match(/filename\*?=(?:UTF-8''|")?([^";]+)/i);
    if (!m || !m[1]) return null;
    let name = m[1].trim().replace(/^"|"$/g, '');
    try { name = decodeURIComponent(name); } catch (_) {}
    return sanitizeFilename(name);
}

function getFileExtension(path) {
    if (!path) return 'bin';
    const m = String(path).match(/\.([a-z0-9]{1,8})(?:[?#].*)?$/i);
    return m ? m[1].toLowerCase() : 'bin';
}

function buildFallbackFilename() {
    const p = products[currentProductIndex];
    const ext = getFileExtension(p && p.directDownload);
    const base = p && p.name
        ? p.name.replace(/[^a-z0-9]+/gi, '_').replace(/^_+|_+$/g, '')
        : 'download';
    return `${base || 'download'}.${ext}`;
}

const detailDownloadBtn = document.getElementById('detailDownloadBtn');
if (detailDownloadBtn) {
    detailDownloadBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const url = detailDownloadBtn.dataset.url;
        if (!url) return;

        const originalText = detailDownloadBtn.textContent;
        detailDownloadBtn.disabled = true;
        detailDownloadBtn.textContent = '...';

        let filename = getFilenameFromPath(url);

        try {
            const response = await fetch(url, { mode: 'cors' });
            if (!response.ok) throw new Error('Network error');

            if (!filename) {
                filename = getFilenameFromContentDisposition(
                    response.headers.get('Content-Disposition') || ''
                );
            }
            if (!filename) {
                filename = buildFallbackFilename();
            }

            const blob = await response.blob();
            const blobUrl = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = blobUrl;
            a.download = filename;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);

            setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        } catch (err) {
            if (!filename) {
                filename = buildFallbackFilename();
            }
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } finally {
            setTimeout(() => {
                detailDownloadBtn.disabled = false;
                detailDownloadBtn.textContent = originalText;
            }, 500);
        }
    });
}

const themeToggle = document.getElementById('themeToggle');

function setThemeIcon(isLight) {
    if (!themeToggle) return;
    while (themeToggle.firstChild) themeToggle.removeChild(themeToggle.firstChild);

    const svgNS = 'http://www.w3.org/2000/svg';

    if (isLight) {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
        themeToggle.appendChild(path);
    } else {
        const circle = document.createElementNS(svgNS, 'circle');
        circle.setAttribute('cx', '12');
        circle.setAttribute('cy', '12');
        circle.setAttribute('r', '4');
        themeToggle.appendChild(circle);

        const lines = [
            ['12', '2', '12', '4'],
            ['12', '20', '12', '22'],
            ['4.93', '4.93', '6.34', '6.34'],
            ['17.66', '17.66', '19.07', '19.07'],
            ['2', '12', '4', '12'],
            ['20', '12', '22', '12'],
            ['4.93', '19.07', '6.34', '17.66'],
            ['17.66', '6.34', '19.07', '4.93']
        ];

        lines.forEach(c => {
            const line = document.createElementNS(svgNS, 'line');
            line.setAttribute('x1', c[0]);
            line.setAttribute('y1', c[1]);
            line.setAttribute('x2', c[2]);
            line.setAttribute('y2', c[3]);
            themeToggle.appendChild(line);
        });
    }
}

function applyTheme(theme, save = true) {
    if (theme === 'light') {
        document.body.classList.add('light');
        setThemeIcon(true);
    } else {
        document.body.classList.remove('light');
        setThemeIcon(false);
    }
    if (save) storageSet('theme', theme);

    const isDark = theme !== 'light';
    const notfoundSrc = isDark ? 'othericons/notfoundB.webp' : 'othericons/notfoundW.webp';

    document.querySelectorAll('.detail-screenshot').forEach(img => {
        if (img.dataset.realSrc && img.dataset.realSrc.includes('notfound')) {
            img.src = notfoundSrc;
            img.dataset.realSrc = notfoundSrc;
        }
    });
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLight = document.body.classList.contains('light');
        applyTheme(isLight ? 'dark' : 'light');
    });
}

const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'ru' : 'en'));
}

applyTheme(detectTheme(), false);
applyLanguage(currentLang);

setInterval(() => {
    if (pages.welcome && pages.welcome.classList.contains('active')) updateWelcomePage();
}, 60000);

setInterval(() => {
    applySeasonalThemes();
}, 300000);

const hashPage = window.location.hash.slice(1);
const savedPage = hashPage || storageGet('currentPage');
const validPages = Object.keys(pages);

if (hashPage) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
}

if (savedPage === 'productDetail') {
    const savedProduct = parseInt(storageGet('currentProduct') || '0', 10);
    showProductDetail(savedProduct);
} else {
    const initialPage = savedPage && validPages.includes(savedPage) ? savedPage : 'welcome';
    showPage(initialPage);
}

applySeasonalThemes();

document.body.classList.add('ready');