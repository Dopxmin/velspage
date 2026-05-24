import{p,m as y}from"./modalities-CVTCkvnq.js";class u{constructor(){this.players=[],this.modalities=[],this.playersInitialLoaded=!1,this.modalitiesInitialLoaded=!1,this.skinViewer=null,this.tierListLoaded=!1,this._cache={players:null,modalities:null,ts:null,TTL:60*60*1e3},this._init()}_cacheValid(){try{const e=localStorage.getItem("vels_tierlist_cache");if(!e)return!1;const s=JSON.parse(e);if(Date.now()-s.ts<this._cache.TTL)return this._cache.players=s.players,this._cache.modalities=s.modalities,this._cache.ts=s.ts,!0}catch(e){console.warn("Cache error:",e)}return!1}_cacheStore(e,s){this._cache.players=e,this._cache.modalities=s,this._cache.ts=Date.now();try{localStorage.setItem("vels_tierlist_cache",JSON.stringify({players:e,modalities:s,ts:this._cache.ts}))}catch(t){console.warn("Cache store error:",t)}}_cacheInvalidate(){this._cache.players=null,this._cache.modalities=null,this._cache.ts=null,localStorage.removeItem("vels_tierlist_cache")}async _init(){try{this._renderSkeleton(),this._subscribe(),this._setupRouting(),this._setupGlobals(),this._setupNav(),this._setupDevelopersModal()}catch(e){console.error("[App] init failed:",e),this._showConnectionError()}}_subscribe(){this._unsubPlayers&&this._unsubPlayers(),this._unsubMods&&this._unsubMods(),this._unsubPlayers=p.subscribePlayers(e=>{this.players=e,this.playersInitialLoaded=!0,this._onDataReady()}),this._unsubMods=y.subscribeModalities(e=>{this.modalities=e,this.modalitiesInitialLoaded=!0,this._onDataReady()})}_onDataReady(){this.playersInitialLoaded&&this.modalitiesInitialLoaded&&this._render()}_renderSkeleton(){const e=document.getElementById("tierListContent");e&&(e.innerHTML=`
      <div class="skeleton-container">
        <div class="skeleton-header"></div>
        <div class="skeleton-list">
          ${[1,2,3,4,5].map(()=>`
            <div class="skeleton-item">
              <div class="skeleton-circle"></div>
              <div class="skeleton-info">
                <div class="skeleton-line mid"></div>
                <div class="skeleton-line short"></div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `)}async refreshData(){this._cacheInvalidate(),window.location.reload()}_toast(e,s="loading"){let t=document.getElementById("cache-indicator");t||(t=document.createElement("div"),t.id="cache-indicator",t.className="cache-indicator",document.body.appendChild(t)),t.textContent=e,t.className=`cache-indicator ${s} show`,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>t.classList.remove("show"),2800)}_setupRouting(){window.addEventListener("popstate",()=>this._handleRoute()),window.addEventListener("hashchange",()=>this._handleRoute()),this._handleRoute()}_handleRoute(){const e=window.location.hash,s=window.location.pathname;if(!this.playersInitialLoaded||!this.modalitiesInitialLoaded){document.querySelector(".skeleton-container")||this._renderSkeleton();return}const t=document.querySelector(".ranking-header");t&&(t.style.display="grid");const i=document.querySelector(".category-tabs-container");if(i&&(i.style.display="block"),e.startsWith("#modality/")){const o=e.replace("#modality/","");this.currentRoute=`/modality/${o}`,this._renderModality(o)}else if(e==="#info")this.currentRoute="#info",this._renderInfoView();else if(s.startsWith("/modality/")){const o=s.replace("/modality/","").replace(".html","");this.currentRoute=`/modality/${o}`,this._renderModality(o)}else this.currentRoute="/",this._renderTierList();const a=this.currentRoute==="/",n=this.currentRoute==="#info";document.querySelectorAll(".category-tab").forEach(o=>{const r=a?o.dataset.category==="overall":o.dataset.category===this.currentRoute.replace("/modality/","");o.classList.toggle("active",n?!1:r)}),document.querySelectorAll(".nav-link").forEach(o=>{o.classList.remove("active"),a&&o.getAttribute("href")==="#"&&o.classList.add("active"),n&&o.getAttribute("href")==="#info"&&o.classList.add("active")})}navigateToModality(e){window.location.hash=`#modality/${e}`}_setupGlobals(){window.closeModal=()=>this._closePlayerModal(),window.openModal=t=>this._openPlayerModal(t),window.openDevelopersModal=()=>this._openDevModal(),window.closeDevelopersModal=()=>this._closeDevModal(),window.closeDiscordMessage=()=>{var t;(t=document.getElementById("discordMessage"))==null||t.classList.remove("show")},window.openDevelopersModal=()=>this._openDevModal(),window.closeDevelopersModal=()=>this._closeDevModal(),window.closeDiscordMessage=()=>{var t;(t=document.getElementById("discordMessage"))==null||t.classList.remove("show")},window.closeMobileWarning=()=>{const t=document.getElementById("mobileWarning");t&&(t.style.display="none",document.body.classList.remove("mobile-warning-active"))},window.refreshTierList=()=>this.refreshData();const e=document.getElementById("playerModal");e&&e.addEventListener("click",t=>{t.target===e&&window.closeModal()}),setTimeout(()=>{var t;(t=document.getElementById("discordMessage"))==null||t.classList.add("show")},4e3),window.innerWidth<=768&&document.body.classList.add("mobile-warning-active"),document.addEventListener("keydown",t=>{if(t.key!=="Escape")return;const i=document.getElementById("developersModal");if(i!=null&&i.classList.contains("active")){this._closeDevModal();return}const a=document.getElementById("playerModal");(a==null?void 0:a.style.display)==="flex"&&window.closeModal()});const s=document.getElementById("playerSearch");s&&(s.addEventListener("input",t=>this._handleSearch(t.target.value)),document.addEventListener("keydown",t=>{t.key==="/"&&document.activeElement!==s&&(t.preventDefault(),s.focus())}))}_handleSearch(e){const s=e.trim().toLowerCase();document.querySelectorAll(".ranking-row").forEach(t=>{var a;const i=((a=t.querySelector(".row-name"))==null?void 0:a.textContent.toLowerCase())||"";t.style.display=!s||i.includes(s)?"":"none"})}_renderInfoView(){const e=document.getElementById("tierListContent");if(!e)return;const s=document.querySelector(".ranking-header");s&&(s.style.display="none");const t=document.querySelector(".category-tabs-container");t&&(t.style.display="none"),e.innerHTML=`
      <div class="info-landing">
        <div class="info-hero">
          <div class="hero-badge">VELS COMMUNITY</div>
          <h1>Sobre la Tier List</h1>
          <p class="hero-subtitle">La colección definitiva de los mejores TikTokers Minecraft PvP de la comunidad hispana.</p>
        </div>
        
        <div class="info-grid">
          <div class="info-card-modern">
            <div class="card-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8l4 4-4 4M8 12h8"/></svg>
            </div>
            <div class="card-content">
              <h3>Propósito</h3>
              <p>Destacar a los mejores creadores de contenido, fomentando la visibilidad mutua fuera de los algoritmos tradicionales de TikTok.</p>
            </div>
          </div>
          
          <div class="info-card-modern">
            <div class="card-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
            </div>
            <div class="card-content">
              <h3>Administración</h3>
              <p>Desarrollado y mantenido por <strong>AsveL</strong>. Idea original de <strong>YISU28</strong> para potenciar a la comunidad.</p>
            </div>
          </div>

          <div class="info-card-modern">
            <div class="card-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <div class="card-content">
              <h3>¿Cómo aparecer?</h3>
              <p>Evaluamos constantemente a nuevos prospectos. Si crees que mereces un lugar, únete y postula en nuestro Discord oficial.</p>
            </div>
          </div>
        </div>

        <div class="info-cta">
          <div class="cta-box">
             <h2>¡Sé parte de la comunidad!</h2>
             <p>Abre un ticket en nuestro Discord si tienes dudas, quieres reportar a alguien o postularte.</p>
             <a href="https://discord.gg/Te5mFGTa7f" target="_blank" class="cta-button">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.048-.32 13.572.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.078.078 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
               Entrar al Discord de VELS
             </a>
          </div>
        </div>
      </div>
    `}_setupNav(){const e=document.getElementById("mobileMenuToggle"),s=document.getElementById("mobileNavOverlay"),t=document.getElementById("mobileNavClose"),i=()=>{s==null||s.classList.add("active"),document.body.style.overflow="hidden"},a=()=>{s==null||s.classList.remove("active"),document.body.style.overflow=""};e==null||e.addEventListener("click",i),t==null||t.addEventListener("click",a),s==null||s.addEventListener("click",o=>{o.target===s&&a()});const n=document.querySelector(".modern-appbar");if(n){let o=0;window.addEventListener("scroll",()=>{const r=window.scrollY;n.style.transform=r>o&&r>120?"translateY(-100%)":"translateY(0)",o=r},{passive:!0})}}_setupDevelopersModal(){const e=document.getElementById("toggleDevelopers");e==null||e.addEventListener("click",()=>this._openDevModal())}_openDevModal(){const e=document.getElementById("developersModal");e&&(e.style.cssText="",e.classList.add("active"),document.body.style.overflow="hidden",setTimeout(()=>{this._loadSkin3D("coreSkinCanvas","coreSkinViewer","https://firebasestorage.googleapis.com/v0/b/panel-admin-res.appspot.com/o/players%2FCORE_1755202736905.png?alt=media&token=d56f712e-939e-4f1d-94f4-9aecbc430364"),this._loadSkin3D("iasvelSkinCanvas","iasvelSkinViewer","https://firebasestorage.googleapis.com/v0/b/panel-admin-res.appspot.com/o/players%2Fawda_1755484629490.png?alt=media&token=ec306d17-63e9-4d1a-bafd-41d86ab2cf57")},250))}_closeDevModal(){const e=document.getElementById("developersModal");e&&(e.classList.remove("active"),document.body.style.overflow="")}async _loadSkin3D(e,s,t){const i=document.getElementById(e),a=document.getElementById(s);if(!(!i||i._skinLoaded)&&!(typeof skinview3d>"u"))try{const n=new skinview3d.SkinViewer({canvas:i,width:160,height:210,skin:t,alpha:!0,preserveDrawingBuffer:!1,antialias:!1});n.camera.position.set(20,50,70),n.camera.lookAt(0,15,0),n.zoom=.85;let o=!0;const r=()=>{o&&n.playerObject&&(n.playerObject.rotation.y+=.006),n.render(),requestAnimationFrame(r)};r(),a==null||a.addEventListener("mouseenter",()=>{o=!1}),a==null||a.addEventListener("mouseleave",()=>{o=!0}),a==null||a.addEventListener("click",()=>{n.playerObject&&(n.playerObject.rotation.y=0)}),await n.loadSkin(t),setTimeout(()=>a==null?void 0:a.classList.add("loaded"),400),i._skinLoaded=!0}catch(n){console.warn("[App] skin3D failed:",n),a==null||a.classList.add("loaded")}}_render(){this._renderCategoryTabs(),this._handleRoute()}_renderCategoryTabs(){var s;const e=document.querySelector(".category-tabs");e&&(e.querySelectorAll('[data-category]:not([data-category="overall"])').forEach(t=>t.remove()),this.modalities.forEach(t=>{const i=document.createElement("button");i.className="category-tab",i.dataset.category=t.slug,i.innerHTML=`<img src="${t.icon||"/favicon.png"}" width="16" height="16" onerror="this.src='/favicon.png'"><span>${t.name}</span>`,i.addEventListener("click",()=>this.navigateToModality(t.slug)),e.appendChild(i)}),(s=e.querySelector('[data-category="overall"]'))==null||s.addEventListener("click",()=>{window.location.hash="#"}))}_renderTierList(){const e=document.getElementById("tierListContent");if(!e)return;const s=document.querySelector(".ranking-header");s&&(s.style.display="grid");const t=this._groupByTier();if(!Object.values(t).some(a=>a.length>0)){e.innerHTML='<div class="no-players"><h3>No hay jugadores para mostrar</h3></div>';return}e.innerHTML=`
      <div class="ranking-header">
        <div class="rank-col">#</div>
        <div class="player-col">Jugador</div>
        <div class="region-col">Región</div>
        <div class="tiers-col">Especialidades</div>
      </div>
      <div class="tier-list">${["S","A","B","C","D"].map(a=>this._renderTierSection(a,t[a]||[])).join("")}</div>`,this.tierListLoaded=!0,this._revealSkins(),this._renderCategoryTabs()}_groupByTier(){const e={S:[],A:[],B:[],C:[],D:[]};return this.players.forEach(s=>{const t=s.tier||"D";e[t]&&e[t].push(s)}),Object.values(e).forEach(s=>s.sort((t,i)=>(t.position||999)-(i.position||999))),e}_renderTierSection(e,s){if(!s.length)return"";const t={S:"Grandmasters",A:"Élite",B:"Expertos",C:"Competentes",D:"En desarrollo"};return`
      <div class="tier tier-${e.toLowerCase()}">
        <div class="tier-label-modern">${e} TIER <span style="font-size:.75rem;font-weight:500;opacity:.5;margin-left:8px;font-family:'DM Sans',sans-serif;text-transform:none;letter-spacing:0">${t[e]} · ${s.length}</span></div>
        <div class="players-grid-modern">
          ${s.map((i,a)=>this._renderRow(i,i.position||a+1)).join("")}
        </div>
      </div>`}_renderRow(e,s){const t={S:"Grandmaster",A:"Master",B:"Expert",C:"Advanced",D:"Novice"},i=e.country,a=i&&i!=="un"?`<img src="https://flagcdn.com/w40/${i.toLowerCase()}.png" class="player-flag" alt="${i}">`:"",n=e.points||0;return`
      <div class="ranking-row ${s<=3?`rank-${s}`:""}" onclick="window.tierListApp._openPlayerModal('${e.id}')">
        <div class="row-rank">${s}.</div>
        <div class="row-player">
          <div class="row-avatar">
            <img src="https://mc-heads.net/avatar/${encodeURIComponent(e.name)}/64" alt="${e.name}" loading="lazy">
          </div>
          <div class="row-info-main">
            <div class="row-name">
              <span>${e.name}</span>
              ${a}
            </div>
            <div class="row-subtitle">
              ${t[e.tier]||"Player"}
              ${n>0?`<span class="row-points">(${n} puntos)</span>`:""}
            </div>
          </div>
        </div>
        <div class="row-region">
          <span class="region-badge">${e.region||"LATAM"}</span>
        </div>
        <div class="row-tiers">
          ${(e.especializado||[]).slice(0,4).map(r=>{const m=this.modalities.find(l=>l.name===r);return`<div class="row-tier-icon" title="${r}">
              <img src="${(m==null?void 0:m.icon)||"/favicon.png"}" alt="${r}" onerror="this.src='/favicon.png'">
              <span class="row-tier-label">${r.slice(0,3).toUpperCase()}</span>
            </div>`}).join("")}
        </div>
      </div>`}_ensureTierListVisible(){const e=document.getElementById("tierListContent");e!=null&&e.querySelector(".tier-list")||this._renderTierList()}_revealSkins(){document.querySelectorAll(".row-avatar img").forEach((e,s)=>{e.style.opacity="0",e.style.transition=`opacity .4s ${s*30}ms`;const t=()=>{e.style.opacity="1"};e.complete?t():e.onload=t})}_renderModality(e){var m;const s=document.getElementById("tierListContent");if(!s)return;const t=document.querySelector(".ranking-header");if(t&&(t.style.display="none"),e==="overall"){this._renderTierList();return}const i=this.modalities.find(l=>l.slug===e);if(!i){s.innerHTML='<div class="no-players"><h3>Modalidad no encontrada</h3></div>';return}const a=this.players.filter(l=>(l.especializado||[]).includes(i.name)||(l.top||[]).includes(i.name)).sort((l,h)=>(l.position||999)-(h.position||999)),n={S:[],A:[],B:[],C:[],D:[]};a.forEach(l=>{const h=l.tier||"D";n[h]&&n[h].push({...l,isSpecialist:(l.especializado||[]).includes(i.name),inTop:(l.top||[]).includes(i.name)})});const o={S:{name:"S TIER",desc:"Maestros"},A:{name:"A TIER",desc:"Élite"},B:{name:"B TIER",desc:"Expertos"},C:{name:"C TIER",desc:"Competentes"},D:{name:"D TIER",desc:"En desarrollo"}},r=Object.entries(n).filter(([,l])=>l.length).map(([l,h])=>`
        <div class="tier-section modality-tier-${l.toLowerCase()}">
          <div class="tier-label">
            <div class="tier-name">${o[l].name}</div>
            <div class="tier-description">${o[l].desc}</div>
            <div class="tier-count">${h.length} jugador${h.length!==1?"es":""}</div>
          </div>
          <div class="tier-players">
            ${h.map((c,v)=>`
              <div class="modality-player-row" onclick="window.tierListApp._openPlayerModal('${c.id}')">
                <div class="player-rank">#${v+1}</div>
                <div class="player-avatar-main">
                  <img src="https://mc-heads.net/avatar/${encodeURIComponent(c.name)}/64" alt="${c.name}" loading="lazy">
                </div>
                <div class="player-main-info">
                  <div class="player-name">
                    ${c.name}
                    ${c.country&&c.country!=="un"?`<img src="https://flagcdn.com/w20/${c.country.toLowerCase()}.png" class="player-flag-compact" alt="Flag">`:""}
                  </div>
                  <div class="player-badges">
                    ${c.isSpecialist?'<span class="badge-specialist">ESPECIALISTA</span>':""}
                    ${c.inTop?'<span class="badge-top">TOP</span>':""}
                  </div>
                  <div class="player-tier-context">Tier General: ${c.tier}</div>
                </div>
              </div>`).join("")}
          </div>
        </div>`).join("");s.innerHTML=`
      <div class="modality-view">
        <div class="modality-header">
          <img src="${i.icon}" alt="${i.name}" class="modality-icon">
          <div class="modality-info">
            <h1>${i.displayName||i.name}</h1>
            <div class="modality-stats">
              <div class="stat"><span>${a.length}</span> JUGADORES</div>
              <div class="stat"><span>${a.filter(l=>(l.especializado||[]).includes(i.name)).length}</span> ESPECIALISTAS</div>
              <div class="stat"><span>${a.filter(l=>(l.top||[]).includes(i.name)).length}</span> EN TOP</div>
            </div>
          </div>
        </div>
        ${a.length?`<div class="modality-tier-list">${r}</div>`:'<div class="no-players"><h3>Sin jugadores en esta modalidad aún</h3></div>'}
        <div class="modality-actions">
          <a href="#" class="back-button">Volver a Tier List</a>
        </div>
      </div>`,(m=s.querySelector(".back-button"))==null||m.addEventListener("click",l=>{l.preventDefault(),window.location.hash="#"})}_openPlayerModal(e){const s=this.players.find(t=>t.id===e||t.originalKey===e);if(!s){console.warn("[App] player not found:",e);return}this._renderPlayerModal(s)}_closePlayerModal(){const e=document.getElementById("playerModal");if(!e)return;this.skinViewer&&(this.skinViewer.dispose(),this.skinViewer=null),e.style.animation="modalFadeOut .2s ease forwards";const s=e.querySelector(".modal-content-reference");s&&(s.style.animation="modalScaleOut .2s ease forwards"),setTimeout(()=>{var t;e.style.display="none",e.style.animation="",s&&(s.style.animation=""),(t=document.getElementById("holoCard"))==null||t.classList.add("hidden")},200)}_renderPlayerModal(e){var o;const s=document.getElementById("playerModal");if(!s)return;document.getElementById("modalName").textContent=e.name,document.getElementById("modalDesc").textContent=e.description||"Jugador experto en PvP";const t=document.getElementById("playerTierBadge");e.tier?(t.textContent=`Tier ${e.tier}`,t.style.display="inline-flex"):t.style.display="none";const i=document.getElementById("cheaterTag");i.style.display=e.cheater?"inline-flex":"none";const a=document.getElementById("modalTiktok");(o=e.tiktok)!=null&&o.startsWith("https://www.tiktok.com/@")?(a.href=e.tiktok,a.style.display="flex"):a.style.display="none",this._renderModalStats(e),this._renderModalidades(e.especializado||[],e.top||[]),this._setupModalAvatar(e),s.style.display="flex",s.style.animation="modalFadeIn .3s ease";const n=s.querySelector(".modal-content-reference");n&&(n.style.animation="modalSlideIn .4s cubic-bezier(.2,0,.1,1)")}_renderModalStats(e){const s=document.getElementById("estadisticasJugadorLeft"),t=document.getElementById("estadisticasJugadorRight");!s||!t||(s.innerHTML=[{label:"Tier Global",value:e.tier||"N/A",color:"#000"},{label:"Posición",value:`#${e.position||"N/A"}`,color:"#000"},{label:"Región",value:e.region||"LATAM",color:"#000"},...e.country&&e.country!=="un"?[{label:"País",value:`<img src="https://flagcdn.com/w40/${e.country.toLowerCase()}.png" class="player-flag" style="width:24px; margin-top:4px;">`,color:"#000"}]:[]].map(i=>`
      <div class="stat-card-reference">
        <div class="stat-label">${i.label}</div>
        <div class="stat-value" style="color:${i.color}">${i.value}</div>
      </div>`).join(""),t.innerHTML=[{label:"Modalidades",value:(e.especializado||[]).length+(e.top||[]).length},{label:"Especialista",value:(e.especializado||[]).length},{label:"En Top",value:(e.top||[]).length}].map(i=>`
      <div class="stat-chip-reference">
        <span class="chip-label">${i.label}</span>
        <span class="chip-value">${i.value}</span>
      </div>`).join(""))}_renderModalidades(e,s){const t=document.getElementById("especializado"),i=document.getElementById("top");if(!t||!i)return;const a=n=>n.map(o=>{const r=document.createElement("div");return r.className="modality-chip",r.textContent=o,r.onclick=()=>{var m;return this.navigateToModality(((m=this.modalities.find(l=>l.name===o))==null?void 0:m.slug)||o.toLowerCase())},r});t.replaceChildren(...a(e)),i.replaceChildren(...a(s)),this._initModalityTabs()}_initModalityTabs(){const e=document.getElementById("toggleHoloCard"),s=document.getElementById("holoCard");if(!e||!s)return;const t=e.cloneNode(!0);e.replaceWith(t),t.addEventListener("click",()=>{const i=s.classList.toggle("expanded");t.classList.toggle("expanded",i);const a=document.querySelector(".modal-center-skin");a&&a.classList.toggle("collapsed",i)}),document.querySelectorAll(".holo-tab-reference").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll(".holo-tab-reference").forEach(n=>n.classList.remove("active")),i.classList.add("active"),document.querySelectorAll(".holo-content-reference").forEach(n=>n.style.display="none");const a=document.getElementById(i.dataset.tab);a&&(a.style.display="flex")})})}_setupModalAvatar(e){const s=document.getElementById("modalImage"),t=document.getElementById("skin-viewer");s&&(s.src=`https://mc-heads.net/avatar/${encodeURIComponent(e.name)}/256`,s.style.display="block"),t&&(t.style.display="none")}_showConnectionError(){const e=document.getElementById("mainContent");e&&(e.innerHTML=`
      <div class="error-container" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:50vh;text-align:center;gap:16px">
        <h2 style="color:#ff8080">Error de Conexión</h2>
        <p style="color:#6b7a8d">No se pudo conectar con Firebase. Verifica tu conexión.</p>
        <button onclick="location.reload()" style="padding:10px 22px;background:#c8f53a;color:#080c10;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:.9rem">Reintentar</button>
      </div>`)}}document.addEventListener("DOMContentLoaded",async()=>{try{window.app=new u,window.tierListApp=window.app}catch(d){console.error("[Boot]",d)}});window.copyIP=async()=>{try{await navigator.clipboard.writeText("reals.lat");const d=document.querySelector(".copy-ip-btn");if(!d)return;const e=d.innerHTML;d.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>',d.style.color="#c8f53a",setTimeout(()=>{d.innerHTML=e,d.style.color=""},1800)}catch{const d=document.createElement("textarea");d.value="reals.lat",document.body.appendChild(d),d.select(),document.execCommand("copy"),d.remove()}};window.TierListApp=u;
