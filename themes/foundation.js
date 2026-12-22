(function () {
    'use strict';

    const CONFETTI = {
        colorsCommon: ['#ffd700', '#ffed4e', '#ff8c00', '#ffa500', '#ffb347'],
        colorsAccent: ['#dc143c', '#ff1493', '#9370db', '#4169e1', '#00ced1', '#7fffd4', '#ff4500', '#ff6347', '#e91e63', '#9c27b0'],
        minParticles: 55,
        maxParticles: 140,
        density: 1 / 26000,
        minSize: 5,
        maxSize: 10,
        minFallSpeed: 80,
        maxFallSpeed: 200,
        minRotSpeed: 1.5,
        maxRotSpeed: 5,
        minSwaySpeed: 1.5,
        maxSwaySpeed: 3.5,
        minSwayAmount: 8,
        maxSwayAmount: 24,
        starChance: 0.14,
        diamondChance: 0.18,
        circleChance: 0.22
    };

    function rand(min, max) {
        return Math.random() * (max - min) + min;
    }

    function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function drawStar(ctx, size) {
        const spikes = 5;
        const outerR = size / 2;
        const innerR = outerR * 0.45;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const r = i % 2 === 0 ? outerR : innerR;
            const angle = (i * Math.PI / spikes) - Math.PI / 2;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
    }

    function initConfetti() {
        const canvas = document.createElement('canvas');
        canvas.id = 'confetti';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = 0;
        let height = 0;
        const particles = [];

        function pickShape() {
            const r = Math.random();
            if (r < CONFETTI.starChance) return 'star';
            if (r < CONFETTI.starChance + CONFETTI.diamondChance) return 'diamond';
            if (r < CONFETTI.starChance + CONFETTI.diamondChance + CONFETTI.circleChance) return 'circle';
            return 'rect';
        }

        function createParticle(fromTop) {
            const shape = pickShape();
            const size = rand(CONFETTI.minSize, CONFETTI.maxSize);
            const color = Math.random() < 0.55
                ? pick(CONFETTI.colorsCommon)
                : pick(CONFETTI.colorsAccent);

            return {
                x: rand(-20, width + 20),
                y: fromTop ? rand(-height, -20) : -20,
                vx: rand(-25, 25),
                vy: rand(CONFETTI.minFallSpeed, CONFETTI.maxFallSpeed),
                rotation: rand(0, Math.PI * 2),
                rotSpeed: rand(CONFETTI.minRotSpeed, CONFETTI.maxRotSpeed) * (Math.random() < 0.5 ? 1 : -1),
                swayPhase: rand(0, Math.PI * 2),
                swaySpeed: rand(CONFETTI.minSwaySpeed, CONFETTI.maxSwaySpeed),
                swayAmount: rand(CONFETTI.minSwayAmount, CONFETTI.maxSwayAmount),
                color,
                size,
                shape
            };
        }

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            for (let i = 0; i < particles.length; i++) {
                if (particles[i].x > width + 50 || particles[i].x < -50) {
                    particles[i].x = rand(-20, width + 20);
                }
            }
        }

        resize();
        window.addEventListener('resize', resize);

        const targetCount = Math.max(
            CONFETTI.minParticles,
            Math.min(
                CONFETTI.maxParticles,
                Math.round(width * height * CONFETTI.density)
            )
        );
        for (let i = 0; i < targetCount; i++) {
            particles.push(createParticle(true));
        }

        function drawParticle(p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;

            switch (p.shape) {
                case 'rect':
                    ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
                    break;
                case 'circle':
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                    break;
                case 'star':
                    drawStar(ctx, p.size);
                    break;
                case 'diamond':
                    ctx.beginPath();
                    ctx.moveTo(0, -p.size / 2);
                    ctx.lineTo(p.size / 2, 0);
                    ctx.lineTo(0, p.size / 2);
                    ctx.lineTo(-p.size / 2, 0);
                    ctx.closePath();
                    ctx.fill();
                    break;
            }

            ctx.restore();
        }

        let lastTime = performance.now();

        function tick(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.swayPhase += p.swaySpeed * dt;
                p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmount) * dt;
                p.y += p.vy * dt;
                p.rotation += p.rotSpeed * dt;

                if (p.y > height + 40) {
                    particles[i] = createParticle(false);
                    continue;
                }

                drawParticle(p);
            }

            requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }

    function init() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (document.getElementById('confetti')) return;
        initConfetti();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();