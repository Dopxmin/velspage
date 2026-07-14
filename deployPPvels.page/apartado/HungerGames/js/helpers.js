// ── SKIN HELPER ──────────────────────────────────────────────
function getSkinUrl(username, size = 64) {
    if (!username || username.trim() === "") return getFallbackSkin();
    return `https://mc-heads.net/avatar/${encodeURIComponent(username.trim())}/${size}`;
}
function getFallbackSkin() {
    return "https://mc-heads.net/avatar/Steve/64";
}

// ── COUNTRY FLAG HELPER ───────────────────────────────────────
function countryFlag(code) {
    if (!code) return "";
    const flags = {
        MX: "🇲🇽",
        AR: "🇦🇷",
        CO: "🇨🇴",
        ES: "🇪🇸",
        US: "🇺🇸",
        CL: "🇨🇱",
        PE: "🇵🇪",
        VE: "🇻🇪",
        EC: "🇪🇨",
        BO: "🇧🇴",
        UY: "🇺🇾",
        PY: "🇵🇾",
        CR: "🇨🇷",
        GT: "🇬🇹",
        PA: "🇵🇦",
        DO: "🇩🇴",
        CU: "🇨🇺",
        HN: "🇭🇳",
        SV: "🇸🇻",
        NI: "🇳🇮",
        BR: "🇧🇷",
        PT: "🇵🇹",
        FR: "🇫🇷",
        DE: "🇩🇪",
        IT: "🇮🇹",
    };
    return flags[code.toUpperCase()] || "🏳️";
}

// ── KD / WIN RATE ──────────────────────────────────────────────
function calcKD(kills, deaths) {
    if (!deaths || deaths === 0) return kills > 0 ? kills.toFixed(2) : "0.00";
    return (kills / deaths).toFixed(2);
}
function calcWinRate(wins, games) {
    if (!games || games === 0) return "0.0";
    return ((wins / games) * 100).toFixed(1);
}

// ── ESCAPE HTML ───────────────────────────────────────────────
function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ── ANIMATE NUMBER ────────────────────────────────────────────
function animateNumber(el, target) {
    if (!el) return;
    const duration = 1200;
    const start = performance.now();
    const from = 0;
    function update(now) {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(from + (target - from) * ease).toLocaleString();
        if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}
