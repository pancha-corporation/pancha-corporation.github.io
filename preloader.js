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

const preloaderEl = document.getElementById('preloader');
const preloadedImages = [];

if (preloaderEl) {
    document.body.style.overflow = 'hidden';
    let loadedCount = 0;
    const uniqueImages = [...new Set(preloaderImages)];

    if (uniqueImages.length === 0) {
        hidePreloader();
    } else {
        uniqueImages.forEach(src => {
            const img = new Image();
            img.src = src;
            preloadedImages.push(img);
            
            if (img.decode) {
                img.decode().catch(() => {});
            }

            img.onload = img.onerror = () => {
                loadedCount++;
                if (loadedCount === uniqueImages.length) {
                    hidePreloader();
                }
            };
        });
    }

    function hidePreloader() {
        setTimeout(() => {
            preloaderEl.style.opacity = '0';
            document.body.style.overflow = '';
            setTimeout(() => {
                preloaderEl.style.display = 'none';
            }, 120);
        }, 400);
    }
}