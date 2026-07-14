async function fetchHungerCrownPlayers() {
    try {
        const { data, error } = await db
            .from("jugadores_hunger_crown")
            .select("nombre, pais, frase")
            .eq("confirmado", true)
            .order("created_at", { ascending: true });
        if (error) throw error;
        return data || [];
    } catch (err) {
        console.error("Error cargando Hunger Crown:", err.message);
        return [];
    }
}

function renderHungerCrown(players) {
    const wrapper = document.getElementById("hunger-crown-list");
    if (players.length === 0) {
        wrapper.innerHTML =
            '<p style="color:var(--text-muted); text-align:center; width:100%; padding:40px">Aún no hay tributos registrados.</p>';
        return;
    }
    wrapper.innerHTML = players
        .map(
            (p) => `
      <div class="podium-card">
        <img class="podium-skin" src="${getSkinUrl(p.nombre, 80)}" alt="${p.nombre}" onerror="this.src='${getFallbackSkin()}'" loading="lazy" />
        <div class="podium-name">${escapeHtml(p.nombre)}</div>
        <div class="podium-stats">
          <div class="podium-stat-row"><span>País</span><span>${countryFlag(p.pais)} ${escapeHtml(p.pais)}</span></div>
        </div>
        ${p.frase ? `<div class="modal-quote" style="margin-top:10px;">"${escapeHtml(p.frase)}"</div>` : ""}
      </div>`,
        )
        .join("");
}
