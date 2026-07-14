// ── STATE ────────────────────────────────────────────────────
let allPlayers = [];
let filteredPlayers = [];
let currentSort = "wins";

// ── FETCH ────────────────────────────────────────────────────
async function fetchPlayers() {
    try {
        const { data, error } = await db.from("players").select("*").order("wins", { ascending: false });
        if (error) throw error;
        return data || [];
    } catch (err) {
        console.error("Error fetching players:", err.message);
        showToast("Error al cargar jugadores: " + err.message, "error");
        return [];
    }
}

// ── SORT & FILTER ─────────────────────────────────────────────
function sortPlayers(players, sortKey) {
    return [...players].sort((a, b) => {
        switch (sortKey) {
            case "wins":
                return (b.wins || 0) - (a.wins || 0);
            case "kills":
                return (b.kills || 0) - (a.kills || 0);
            case "kd":
                return parseFloat(calcKD(b.kills, b.deaths)) - parseFloat(calcKD(a.kills, a.deaths));
            case "games_played":
                return (b.games_played || 0) - (a.games_played || 0);
            default:
                return (b.wins || 0) - (a.wins || 0);
        }
    });
}

function filterPlayers(players, query) {
    if (!query.trim()) return players;
    const q = query.toLowerCase();
    return players.filter(
        (p) => p.username.toLowerCase().includes(q) || (p.country && p.country.toLowerCase().includes(q)),
    );
}

function applyFiltersAndRender() {
    const query = document.getElementById("search-input").value;
    allPlayers = sortPlayers(allPlayers, currentSort);
    filteredPlayers = filterPlayers(allPlayers, query);
    renderTable(filteredPlayers);
    renderPodium(sortPlayers(allPlayers, "wins"));
}

// ── RENDER PODIUM ─────────────────────────────────────────────
function renderPodium(players) {
    const wrapper = document.getElementById("podium");
    const top3 = players.slice(0, 3);

    if (top3.length === 0) {
        wrapper.innerHTML =
            '<p style="color:var(--text-muted); text-align:center; width:100%; padding:40px">No hay jugadores aún.</p>';
        return;
    }

    const medals = ["🥇", "🥈", "🥉"];
    const rankClass = ["rank-1", "rank-2", "rank-3"];
    const rankLabel = ["1° LUGAR", "2° LUGAR", "3° LUGAR"];
    const order = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3.length === 2 ? [top3[1], top3[0]] : [top3[0]];
    const orderRank = top3.length >= 3 ? [1, 0, 2] : top3.length === 2 ? [1, 0] : [0];

    wrapper.innerHTML = order
        .map((p, i) => {
            const rank = orderRank[i];
            const kd = calcKD(p.kills, p.deaths);
            const wr = calcWinRate(p.wins, p.games_played);
            return `
      <div class="podium-card ${rankClass[rank]}" data-id="${p.id}" onclick="openPlayerModal(${p.id})">
        <div class="podium-medal">${medals[rank]}</div>
        <img class="podium-skin" src="${getSkinUrl(p.username, 80)}" alt="${p.username}" onerror="this.src='${getFallbackSkin()}'" loading="lazy" />
        <div class="podium-pos">${rankLabel[rank]}</div>
        <div class="podium-name">${escapeHtml(p.username)}</div>
        <div class="podium-stats">
          <div class="podium-stat-row podium-wins-badge"><span>Victorias</span><span>${p.wins}</span></div>
          <div class="podium-stat-row"><span>Kills</span><span>${p.kills}</span></div>
          <div class="podium-stat-row"><span>K/D</span><span>${kd}</span></div>
          <div class="podium-stat-row"><span>Partidas</span><span>${p.games_played}</span></div>
          <div class="podium-stat-row"><span>Win %</span><span>${wr}%</span></div>
        </div>
      </div>`;
        })
        .join("");
}

// ── RENDER TABLE ──────────────────────────────────────────────
function renderTable(players) {
    const tbody = document.getElementById("leaderboard-body");
    if (players.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:48px; color:var(--text-muted);">No se encontraron jugadores.</td></tr>`;
        return;
    }

    const globalRankMap = {};
    allPlayers.forEach((p, i) => {
        globalRankMap[p.id] = i + 1;
    });

    tbody.innerHTML = players
        .map((p) => {
            const rank = globalRankMap[p.id];
            const kd = calcKD(p.kills, p.deaths);
            const wr = calcWinRate(p.wins, p.games_played);
            const wrNum = parseFloat(wr);
            const kdNum = parseFloat(kd);
            const rankClass = rank === 1 ? "r1" : rank === 2 ? "r2" : rank === 3 ? "r3" : "";
            const top3Class = rank <= 3 ? "top-3" : "";
            const kdClass = kdNum >= 3 ? "kd-high" : kdNum >= 1.5 ? "kd-med" : "";

            return `
      <tr class="${top3Class}" onclick="openPlayerModal(${p.id})">
        <td><span class="rank-cell ${rankClass}">${rank}</span></td>
        <td><div class="player-cell"><img class="player-avatar" src="${getSkinUrl(p.username, 32)}" alt="${p.username}" onerror="this.src='${getFallbackSkin()}'" loading="lazy" /><span class="player-name">${escapeHtml(p.username)}</span></div></td>
        <td><span class="country-flag">${countryFlag(p.country)}</span> ${p.country || "—"}</td>
        <td class="wins-cell">${p.wins}</td>
        <td>${p.kills}</td>
        <td>${p.deaths}</td>
        <td class="kd-cell ${kdClass}">${kd}</td>
        <td>${p.games_played}</td>
        <td><div class="win-bar-wrap"><div class="win-bar"><div class="win-bar-fill" style="width:${Math.min(wrNum, 100)}%"></div></div><span class="win-pct-text">${wr}%</span></div></td>
      </tr>`;
        })
        .join("");
}

// ── GLOBAL STATS ──────────────────────────────────────────────
function renderGlobalStats(players) {
    const totalPlayers = players.length;
    const totalGames = players.reduce((s, p) => s + (p.games_played || 0), 0);
    const totalKills = players.reduce((s, p) => s + (p.kills || 0), 0);
    animateNumber(document.getElementById("total-players"), totalPlayers);
    animateNumber(document.getElementById("total-games"), totalGames);
    animateNumber(document.getElementById("total-kills"), totalKills);
}

// ── PLAYER MODAL ──────────────────────────────────────────────
function openPlayerModal(playerId) {
    const p = allPlayers.find((p) => p.id === playerId);
    if (!p) return;
    const rank = allPlayers.indexOf(p) + 1;

    document.getElementById("modal-username").textContent = p.username;
    document.getElementById("modal-country").textContent = p.country ? `${countryFlag(p.country)} ${p.country}` : "";
    document.getElementById("modal-rank").textContent = `#${rank}`;
    document.getElementById("modal-skin").src = getSkinUrl(p.username, 100);
    document.getElementById("modal-skin").onerror = () => {
        document.getElementById("modal-skin").src = getFallbackSkin();
    };
    document.getElementById("mstat-wins").textContent = p.wins;
    document.getElementById("mstat-kills").textContent = p.kills;
    document.getElementById("mstat-deaths").textContent = p.deaths;
    document.getElementById("mstat-kd").textContent = calcKD(p.kills, p.deaths);
    document.getElementById("mstat-games").textContent = p.games_played;
    document.getElementById("mstat-winrate").textContent = calcWinRate(p.wins, p.games_played) + "%";
    document.getElementById("modal-quote").textContent = p.quote ? `"${p.quote}"` : "";
    document.getElementById("player-modal").classList.remove("hidden");
}

// ── LOAD ALL ──────────────────────────────────────────────────
async function loadAll() {
    const players = await fetchPlayers();
    allPlayers = sortPlayers(players, currentSort);
    filteredPlayers = allPlayers;
    renderGlobalStats(allPlayers);
    renderPodium(allPlayers);
    renderTable(allPlayers);
}

window.openPlayerModal = openPlayerModal;
