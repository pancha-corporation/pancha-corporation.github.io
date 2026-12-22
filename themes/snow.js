(function () {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const CONFIG = {
        density: 1 / 22000,
        minCount: 30,
        maxCount: 90,
        spawnBoost: 1.15,
        sizeMin: 7,
        sizeMax: 14,
        opacityMin: 0.25,
        opacityMax: 0.85,
        durationMin: 7,
        durationMax: 16,
        driftMin: -60,
        driftMax: 60,
        swayMin: 6,
        swayMax: 22,
        swayDurationMin: 2.2,
        swayDurationMax: 4.8,
        rotMin: 10,
        rotMax: 30,
        chars: ['❄\uFE0E', '❅\uFE0E', '❆\uFE0E'],
        resizeDebounce: 250
    };

    function rand(min, max) {
        return Math.random() * (max - min) + min;
    }

    function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function getTargetCount() {
        const area = window.innerWidth * window.innerHeight;
        const raw = Math.round(area * CONFIG.density * CONFIG.spawnBoost);
        return Math.max(CONFIG.minCount, Math.min(CONFIG.maxCount, raw));
    }

    function createFlake() {
        const flake = document.createElement('span');
        flake.className = 'snowflake';

        const inner = document.createElement('span');
        inner.className = 'snowflake-inner';
        inner.textContent = pick(CONFIG.chars);
        flake.appendChild(inner);

        const size = rand(CONFIG.sizeMin, CONFIG.sizeMax);
        const duration = rand(CONFIG.durationMin, CONFIG.durationMax);
        const drift = rand(CONFIG.driftMin, CONFIG.driftMax);
        const swayDuration = rand(CONFIG.swayDurationMin, CONFIG.swayDurationMax);
        const sway = rand(CONFIG.swayMin, CONFIG.swayMax);
        const rotA = -rand(CONFIG.rotMin, CONFIG.rotMax);
        const rotB = rand(CONFIG.rotMin, CONFIG.rotMax);

        flake.style.left = rand(0, 100).toFixed(2) + 'vw';
        flake.style.fontSize = size.toFixed(1) + 'px';
        flake.style.opacity = rand(CONFIG.opacityMin, CONFIG.opacityMax).toFixed(2);
        flake.style.animationDuration = duration.toFixed(2) + 's';
        flake.style.animationDelay = (-rand(0, duration)).toFixed(2) + 's';
        flake.style.setProperty('--drift', drift.toFixed(0) + 'px');

        inner.style.animationDuration = swayDuration.toFixed(2) + 's';
        inner.style.animationDelay = (-rand(0, swayDuration)).toFixed(2) + 's';
        inner.style.setProperty('--sway', sway.toFixed(1) + 'px');
        inner.style.setProperty('--rot-a', rotA.toFixed(0) + 'deg');
        inner.style.setProperty('--rot-b', rotB.toFixed(0) + 'deg');

        return flake;
    }

    function addFlakes(container, n) {
        const frag = document.createDocumentFragment();
        for (let i = 0; i < n; i++) frag.appendChild(createFlake());
        container.appendChild(frag);
    }

    function removeFlakes(container, n) {
        for (let i = 0; i < n; i++) {
            const last = container.lastElementChild;
            if (!last) break;
            container.removeChild(last);
        }
    }

    function createSnow() {
        const container = document.createElement('div');
        container.id = 'snow';
        container.setAttribute('aria-hidden', 'true');
        document.body.appendChild(container);
        addFlakes(container, getTargetCount());
        return container;
    }

    function init() {
        if (document.getElementById('snow')) return;

        const app = document.querySelector('.app');
        if (app) {
            app.style.position = 'relative';
            app.style.zIndex = '1';
        }

        const container = createSnow();
        let currentCount = container.children.length;
        let resizeTimer = null;

        window.addEventListener('resize', () => {
            if (resizeTimer) clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resizeTimer = null;
                const target = getTargetCount();
                if (target === currentCount) return;
                if (target > currentCount) {
                    addFlakes(container, target - currentCount);
                } else {
                    removeFlakes(container, currentCount - target);
                }
                currentCount = target;
            }, CONFIG.resizeDebounce);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();