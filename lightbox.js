const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.setAttribute('aria-label', 'Image viewer');
lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close">✕</button>
    <img alt="" draggable="false">
    <div class="lightbox-error" aria-live="polite">Failed to load image</div>
`;
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('img');
const lightboxClose = lightbox.querySelector('.lightbox-close');
const lightboxError = lightbox.querySelector('.lightbox-error');

lightboxImg.style.transformOrigin = 'center center';

const lightboxStyle = document.createElement('style');
lightboxStyle.textContent = '.lightbox-error{display:none;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#fff;font-size:14px;text-align:center;padding:1rem;pointer-events:none}';
document.head.appendChild(lightboxStyle);

let isLightboxZoomed = false;
let isPointerDown = false;
let hasDragged = false;
let dragStartX = 0;
let dragStartY = 0;
let imgTranslateX = 0;
let imgTranslateY = 0;
let startX = 0;
let startY = 0;
let lastX = 0;
let lastY = 0;
let lightboxTimeout = null;
let previouslyFocused = null;
let pendingSrc = null;
let closeTransitionHandler = null;

function updateImgTransform() {
    if (isLightboxZoomed) {
        lightboxImg.style.transform = `translate(${imgTranslateX}px, ${imgTranslateY}px) scale(2)`;
    } else {
        lightboxImg.style.transform = `translate(0px, 0px) scale(1)`;
    }
}

function onPointerDown(e) {
    const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

    lastX = clientX;
    lastY = clientY;
    startX = clientX;
    startY = clientY;

    isPointerDown = true;
    hasDragged = false;

    dragStartX = clientX - imgTranslateX;
    dragStartY = clientY - imgTranslateY;

    if (isLightboxZoomed) {
        lightboxImg.style.transition = 'none';
    }
}

function onPointerMove(e) {
    if (!isPointerDown || !isLightboxZoomed) return;

    const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
    const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

    lastX = clientX;
    lastY = clientY;

    if (Math.abs(clientX - startX) > 5 || Math.abs(clientY - startY) > 5) {
        hasDragged = true;
        imgTranslateX = clientX - dragStartX;
        imgTranslateY = clientY - dragStartY;
        updateImgTransform();

        if (e.cancelable) e.preventDefault();
    }
}

function onPointerUp(e) {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (e.type === 'touchend' && e.changedTouches && e.changedTouches.length > 0) {
        lastX = e.changedTouches[0].clientX;
        lastY = e.changedTouches[0].clientY;
    } else if ((e.type === 'mouseup' || e.type === 'touchcancel') && e.clientX !== undefined) {
        lastX = e.clientX;
        lastY = e.clientY;
    }

    if (isLightboxZoomed) {
        lightboxImg.style.transition = 'transform 0.3s ease';
    }
}

lightboxImg.addEventListener('mousedown', onPointerDown);
lightboxImg.addEventListener('touchstart', onPointerDown, { passive: true });
window.addEventListener('mousemove', onPointerMove, { passive: false });
window.addEventListener('touchmove', onPointerMove, { passive: false });
window.addEventListener('mouseup', onPointerUp);
window.addEventListener('touchend', onPointerUp);
window.addEventListener('touchcancel', onPointerUp);

lightboxImg.addEventListener('click', (e) => {
    if (hasDragged) {
        hasDragged = false;
        return;
    }

    let clickX = lastX;
    let clickY = lastY;

    if (e.clientX !== undefined && e.clientX !== 0) {
        clickX = e.clientX;
        clickY = e.clientY;
    }

    if (!isLightboxZoomed) {
        const rect = lightboxImg.getBoundingClientRect();
        const x = clickX - rect.left;
        const y = clickY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;

        imgTranslateX = cx - x;
        imgTranslateY = cy - y;

        isLightboxZoomed = true;
        lightboxImg.classList.add('zoomed');
        updateImgTransform();
    } else {
        isLightboxZoomed = false;
        imgTranslateX = 0;
        imgTranslateY = 0;
        lightboxImg.classList.remove('zoomed');
        updateImgTransform();
    }
});

lightboxImg.addEventListener('error', () => {
    if (!pendingSrc) return;
    if (lightboxImg.src !== pendingSrc) return;
    lightboxImg.style.display = 'none';
    lightboxError.style.display = 'block';
});

lightboxImg.addEventListener('load', () => {
    if (!pendingSrc) return;
    if (lightboxImg.src !== pendingSrc) return;
    lightboxImg.style.display = '';
    lightboxError.style.display = 'none';
});

function cleanupLightboxSrc() {
    pendingSrc = null;
    lightboxImg.removeAttribute('src');
}

window.openLightbox = function(src, alt) {
    if (lightboxTimeout) {
        clearTimeout(lightboxTimeout);
        lightboxTimeout = null;
    }
    if (closeTransitionHandler) {
        lightbox.removeEventListener('transitionend', closeTransitionHandler);
        closeTransitionHandler = null;
    }

    previouslyFocused = document.activeElement;

    const resolvedSrc = new URL(src, window.location.href).href;
    pendingSrc = resolvedSrc;

    lightboxImg.style.display = '';
    lightboxError.style.display = 'none';
    lightboxImg.alt = alt || '';
    lightboxImg.src = resolvedSrc;

    isLightboxZoomed = false;
    isPointerDown = false;
    hasDragged = false;
    imgTranslateX = 0;
    imgTranslateY = 0;
    lightboxImg.style.transition = 'transform 0.3s ease';
    lightboxImg.style.transform = 'translate(0px, 0px) scale(1)';
    lightboxImg.classList.remove('zoomed');

    lightbox.classList.add('open');
    document.body.classList.add('no-scroll');

    setTimeout(() => lightboxClose.focus(), 0);
};

window.closeLightbox = function() {
    lightbox.classList.remove('open');

    isLightboxZoomed = false;
    isPointerDown = false;
    hasDragged = false;
    imgTranslateX = 0;
    imgTranslateY = 0;
    lightboxImg.style.transform = 'translate(0px, 0px) scale(1)';
    lightboxImg.classList.remove('zoomed');

    document.body.classList.remove('no-scroll');

    if (lightboxTimeout) {
        clearTimeout(lightboxTimeout);
        lightboxTimeout = null;
    }

    if (closeTransitionHandler) {
        lightbox.removeEventListener('transitionend', closeTransitionHandler);
        closeTransitionHandler = null;
    }

    closeTransitionHandler = (e) => {
        if (e.target !== lightbox || e.propertyName !== 'opacity') return;
        if (lightboxTimeout) {
            clearTimeout(lightboxTimeout);
            lightboxTimeout = null;
        }
        lightbox.removeEventListener('transitionend', closeTransitionHandler);
        closeTransitionHandler = null;
        if (!lightbox.classList.contains('open')) cleanupLightboxSrc();
    };

    lightbox.addEventListener('transitionend', closeTransitionHandler);

    lightboxTimeout = setTimeout(() => {
        if (closeTransitionHandler) {
            lightbox.removeEventListener('transitionend', closeTransitionHandler);
            closeTransitionHandler = null;
        }
        if (!lightbox.classList.contains('open')) cleanupLightboxSrc();
        lightboxTimeout = null;
    }, 1000);

    if (previouslyFocused && previouslyFocused.focus) {
        previouslyFocused.focus();
        previouslyFocused = null;
    }
};

lightbox.addEventListener('click', (e) => { if (e.target === lightbox) window.closeLightbox(); });
lightboxClose.addEventListener('click', (e) => { e.stopPropagation(); window.closeLightbox(); });

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;

    if (e.key === 'Escape') {
        window.closeLightbox();
        return;
    }

    if (e.key === 'Tab') {
        const focusable = lightbox.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const arr = Array.from(focusable).filter(el => !el.disabled && el.offsetParent !== null);
        if (arr.length === 0) return;
        const first = arr[0];
        const last = arr[arr.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === first || !lightbox.contains(document.activeElement)) {
                e.preventDefault();
                last.focus();
            }
        } else {
            if (document.activeElement === last || !lightbox.contains(document.activeElement)) {
                e.preventDefault();
                first.focus();
            }
        }
    }
});