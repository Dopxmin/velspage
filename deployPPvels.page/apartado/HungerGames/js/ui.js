// ── TOAST ─────────────────────────────────────────────────────
let toastTimer = null;
function showToast(message, type = "info") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = `toast toast-${type}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 3500);
}

// ── NAVBAR SCROLL ─────────────────────────────────────────────
window.addEventListener(
    "scroll",
    () => {
        const nav = document.querySelector(".navbar");
        nav.classList.toggle("scrolled", window.scrollY > 60);
    },
    { passive: true },
);
