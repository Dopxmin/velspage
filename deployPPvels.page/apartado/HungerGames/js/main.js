document.addEventListener("DOMContentLoaded", () => {
    initParticles();
    loadAll();
    fetchHungerCrownPlayers().then(renderHungerCrown);

    document.querySelectorAll('.nav-link[href^="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            if (target) target.scrollIntoView({ behavior: "smooth" });
        });
    });

    document.querySelectorAll(".sort-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".sort-tab").forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            currentSort = tab.dataset.sort;
            applyFiltersAndRender();
        });
    });

    document.getElementById("search-input").addEventListener("input", applyFiltersAndRender);

    document.getElementById("modal-close-btn").addEventListener("click", () => {
        document.getElementById("player-modal").classList.add("hidden");
    });
    document.getElementById("player-modal").addEventListener("click", (e) => {
        if (e.target === e.currentTarget) e.currentTarget.classList.add("hidden");
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") document.getElementById("player-modal").classList.add("hidden");
    });
});
