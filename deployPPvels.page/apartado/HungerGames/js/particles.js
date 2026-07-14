// ── PARTICLES ─────────────────────────────────────────────────
function initParticles() {
    const canvas = document.getElementById("particles-canvas");
    const ctx = canvas.getContext("2d");
    let W = window.innerWidth;
    let H = window.innerHeight;

    canvas.width = W;
    canvas.height = H;

    window.addEventListener("resize", () => {
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W;
        canvas.height = H;
    });

    // Embers / sparks
    const embers = Array.from({ length: 55 }, () => createEmber(W, H));

    function createEmber(W, H, fromBottom = false) {
        return {
            x: Math.random() * W,
            y: fromBottom ? H + 10 : Math.random() * H,
            vx: (Math.random() - 0.5) * 0.6,
            vy: -(Math.random() * 1.2 + 0.3),
            size: Math.random() * 2.5 + 0.5,
            life: Math.random(),
            maxLife: Math.random() * 0.6 + 0.4,
            color: Math.random() < 0.6 ? "#e8841a" : Math.random() < 0.5 ? "#f5a640" : "#c0392b",
        };
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);

        embers.forEach((e, i) => {
            e.x += e.vx + Math.sin(Date.now() * 0.001 + i) * 0.3;
            e.y += e.vy;
            e.life -= 0.003;

            if (e.life <= 0 || e.y < -20) {
                embers[i] = createEmber(W, H, true);
                return;
            }

            const alpha = Math.min(e.life / e.maxLife, 1) * 0.8;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = e.color;
            ctx.shadowBlur = 6;
            ctx.shadowColor = e.color;
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        requestAnimationFrame(draw);
    }

    draw();
}
