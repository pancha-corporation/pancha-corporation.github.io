(function () {
    const preloaderImages = [
        'productsicons/panchatoolavatar.webp',
        'productsicons/panchatool2avatar.webp',
        'productsicons/panchatool25avatar.webp',
        'productsicons/panchatool3avatar.webp',
        'productsicons/panchatoolsapphireavatar.webp',
        'productsicons/panchalauncheravatar.webp',
        'productsicons/kabanloavatar.webp',
        'productsicons/panchatool3plusavatar.webp',
        'othericons/notfoundB.webp',
        'othericons/notfoundW.webp',
        'info/panchatool.webp',
        'info/panchatoolsapphire.webp',
        'info/panchatool2.webp',
        'info/panchatool2.5.webp',
        'info/panchatool3.webp',
        'info/panchalauncher.webp',
        'info/kabanlo.webp'
    ];

    const MIN_SHOW_MS = 300;
    const SKIP_SHOW_MS = 4000;

    const preloaderEl = document.getElementById('preloader');
    if (!preloaderEl) return;

    const startTime = performance.now();
    const preloadedImages = [];
    let isPreloaderHidden = false;
    let showSkipTimer = null;

    document.body.classList.add('no-scroll');

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'preloader-skip-btn';
    skipBtn.style.display = 'none';

    let savedLang = null;
    try {
        savedLang = localStorage.getItem('lang');
    } catch (_) {}

    const navLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    const preloaderLang = (savedLang === 'en' || savedLang === 'ru')
        ? savedLang
        : (navLang.indexOf('ru') === 0 ? 'ru' : 'en');
    skipBtn.textContent = preloaderLang === 'ru' ? 'Пропустить' : 'Skip';
    document.documentElement.lang = preloaderLang;

    preloaderEl.appendChild(skipBtn);

    const forceHidePreloader = () => {
        if (isPreloaderHidden) return;
        isPreloaderHidden = true;

        if (showSkipTimer) {
            clearTimeout(showSkipTimer);
            showSkipTimer = null;
        }

        skipBtn.style.pointerEvents = 'none';
        skipBtn.style.opacity = '0';

        const elapsed = performance.now() - startTime;
        const delay = Math.max(0, MIN_SHOW_MS - elapsed);

        setTimeout(() => {
            preloaderEl.style.opacity = '0';
            document.body.classList.remove('no-scroll');
            setTimeout(() => {
                preloaderEl.style.display = 'none';
                preloadedImages.length = 0;
            }, 120);
        }, delay);
    };

    let skipHandled = false;
    const handleSkip = (e) => {
        if (skipHandled) return;
        skipHandled = true;
        if (e) e.preventDefault();
        forceHidePreloader();
    };
    skipBtn.addEventListener('click', handleSkip);
    skipBtn.addEventListener('touchstart', handleSkip, { passive: false });

    showSkipTimer = setTimeout(() => {
        if (!isPreloaderHidden) {
            skipBtn.style.display = 'block';
            skipBtn.style.opacity = '1';
        }
    }, SKIP_SHOW_MS);

    const uniqueImages = [...new Set(preloaderImages)];
    if (uniqueImages.length === 0) {
        forceHidePreloader();
        return;
    }

    let loadedCount = 0;
    uniqueImages.forEach(src => {
        const img = new Image();
        img.src = src;
        preloadedImages.push(img);
        if (img.decode) img.decode().catch(() => {});
        img.onload = img.onerror = () => {
            loadedCount++;
            if (loadedCount === uniqueImages.length) forceHidePreloader();
        };
    });
})();