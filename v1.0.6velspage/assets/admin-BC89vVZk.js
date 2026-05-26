import{o as A,s as M,a as w,p as y,m as x,b as z}from"./modalities-CVTCkvnq.js";class L{constructor(){this.currentUser=null,this.players=[],this.modalities=[],this.draggedPlayer=null,this.isReordering=!1,this.lastDropTime=0,this.init()}async init(){console.log("🔧 Iniciando Panel Admin..."),A(w,t=>{t?(this.currentUser=t,this.showAdminPanel()):(this.currentUser=null,this.showLoginForm())})}showLoginForm(){document.body.innerHTML=`
      <div class="admin-login">
        <div class="login-container">
          <h1> Panel de Administración</h1>
          <p>Acceso solo para administradores</p>
          
          <form id="loginForm" class="login-form">
            <div class="form-group">
              <label for="email">Email:</label>
              <input type="email" id="email" required placeholder="admin@tierlist.com">
            </div>
            
            <div class="form-group">
              <label for="password">Contraseña:</label>
              <input type="password" id="password" required placeholder="Tu contraseña">
            </div>
            
            <button type="submit" class="login-btn">Iniciar Sesión</button>
          </form>
          
          <div id="loginError" class="error-message" style="display: none;"></div>
          
          <a href="/" class="back-link">← Volver a la Tier List</a>
        </div>
      </div>
    `,this.addLoginStyles(),this.setupLoginEvents()}addLoginStyles(){const t=`
      /* Variables CSS para login */
      :root {
        --login-bg-primary: #f8fafc;
        --login-bg-card: #ffffff;
        --login-text-primary: #1e293b;
        --login-text-secondary: #64748b;
        --login-border-light: #e2e8f0;
        --login-border-medium: #cbd5e1;
        --login-accent-blue: #3b82f6;
        --login-accent-blue-hover: #2563eb;
        --login-accent-red: #ef4444;
        --login-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        --login-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      }

      .admin-login {
        min-height: 100vh;
        background: var(--login-bg-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        padding: 20px;
      }
      
      .login-container {
        background: var(--login-bg-card);
        border-radius: 16px;
        padding: 40px;
        border: 1px solid var(--login-border-light);
        text-align: center;
        min-width: 400px;
        max-width: 480px;
        width: 100%;
        box-shadow: var(--login-shadow-lg);
        position: relative;
        overflow: hidden;
      }
      
      .login-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: var(--login-accent-blue);
      }
      
      .login-container h1 {
        color: var(--login-text-primary);
        margin-bottom: 8px;
        font-size: 2rem;
        font-weight: 700;
        letter-spacing: -0.025em;
      }
      
      .login-container p {
        color: var(--login-text-secondary);
        margin-bottom: 32px;
        font-size: 1rem;
        font-weight: 500;
      }
      
      .login-form {
        display: flex;
        flex-direction: column;
        gap: 24px;
        text-align: left;
      }
      
      .form-group {
        text-align: left;
      }
      
      .form-group label {
        display: block;
        color: var(--login-text-primary);
        margin-bottom: 8px;
        font-weight: 600;
        font-size: 0.875rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      
      .form-group input {
        width: 100%;
        padding: 14px 16px;
        border: 1px solid var(--login-border-medium);
        border-radius: 8px;
        background: var(--login-bg-card);
        color: var(--login-text-primary);
        font-size: 16px;
        transition: all 0.2s ease;
        box-sizing: border-box;
      }
      
      .form-group input:focus {
        outline: none;
        border-color: var(--login-accent-blue);
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }
      
      .form-group input::placeholder {
        color: var(--login-text-secondary);
        font-weight: 400;
      }
      
      .login-btn {
        background: var(--login-accent-blue);
        color: white;
        border: none;
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 16px;
        cursor: pointer;
        transition: all 0.2s ease;
        box-shadow: var(--login-shadow-md);
        margin-top: 8px;
      }
      
      .login-btn:hover {
        background: var(--login-accent-blue-hover);
        transform: translateY(-1px);
        box-shadow: var(--login-shadow-lg);
      }
      
      .login-btn:active {
        transform: translateY(0);
      }
      
      .error-message {
        color: var(--login-accent-red);
        background: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.2);
        padding: 12px 16px;
        border-radius: 8px;
        margin-top: 16px;
        font-size: 0.875rem;
        font-weight: 500;
        text-align: left;
      }
      
      .back-link {
        display: inline-block;
        margin-top: 24px;
        color: var(--login-accent-blue);
        text-decoration: none;
        transition: all 0.2s ease;
        font-weight: 500;
        font-size: 0.875rem;
        padding: 8px 16px;
        border-radius: 6px;
        border: 1px solid transparent;
      }
      
      .back-link:hover {
        color: var(--login-accent-blue-hover);
        background: rgba(59, 130, 246, 0.05);
        border-color: var(--login-border-light);
        text-decoration: none;
      }

      /* Responsive */
      @media (max-width: 768px) {
        .admin-login {
          padding: 16px;
        }
        
        .login-container {
          min-width: unset;
          padding: 32px 24px;
        }
        
        .login-container h1 {
          font-size: 1.75rem;
        }
        
        .form-group input, .login-btn {
          padding: 12px 16px;
        }
      }
    `,e=document.createElement("style");e.textContent=t,document.head.appendChild(e)}setupLoginEvents(){document.getElementById("loginForm").addEventListener("submit",async e=>{e.preventDefault();const o=document.getElementById("email").value,i=document.getElementById("password").value,s=document.getElementById("loginError");try{await M(w,o,i),console.log("Admin autenticado correctamente")}catch(a){console.error("Error de autenticación:",a),s.style.display="block",s.textContent="Credenciales incorrectas. Acceso denegado."}})}async showAdminPanel(){console.log("Cargando panel admin...");try{await this.loadData(),document.body.innerHTML=`
        <div class="admin-panel">
          <header class="admin-header">
            <div class="admin-title">
              <h1>Panel de Administración</h1>
              <p>Gestión de Tier List - Minecraft PvP</p>
            </div>
            <div class="admin-actions">
              <span class="admin-user">${this.currentUser.email}</span>
              <button id="logoutBtn" class="logout-btn">
                <span>Cerrar Sesión</span>
              </button>
            </div>
          </header>
          
          <nav class="admin-nav">
            <button class="nav-btn active" data-section="players">JUGADORES</button>
            <button class="nav-btn" data-section="create">NUEVO JUGADOR</button>
            </nav>
          
          <main class="admin-content">
            <div id="playersSection" class="admin-section active">
              ${this.renderPlayersManagement()}
            </div>
            
            <div id="modalitiesSection" class="admin-section">
              ${this.renderModalitiesManagement()}
            </div>
            
            <div id="createSection" class="admin-section">
              ${this.renderCreatePlayer()}
            </div>
            
            <div id="createModalitySection" class="admin-section">
              ${this.renderCreateModality()}
            </div>
          </main>
        </div>
      `,this.addAdminStyles(),this.setupAdminEvents()}catch(t){console.error("Error cargando panel admin:",t)}}async loadData(){try{const[t,e]=await Promise.all([y.getAllPlayers(),x.getAllModalities()]);this.players=t.sort((o,i)=>o.position-i.position),this.modalities=e,console.log(`Cargados ${t.length} jugadores y ${e.length} modalidades`)}catch(t){throw console.error("Error cargando datos:",t),t}}renderPlayersManagement(){return`
      <div class="players-management">
        <div class="section-header">
          <h2>Gestión de Jugadores</h2>
          <p>Arrastra y suelta para reordenar. Los cambios se guardan automáticamente.</p>
        </div>
        
        <div class="players-list" id="playersList">
          ${this.players.map(t=>this.renderDraggablePlayer(t)).join("")}
        </div>
      </div>
    `}renderDraggablePlayer(t){const e=t.especializado||[],o=t.top||[];return`
      <div class="draggable-player" draggable="true" data-player-id="${t.id}" data-position="${t.position}">
        <div class="player-drag-handle">⋮⋮</div>
        <div class="player-position">#${t.position}</div>
        <div class="player-avatar">
          <img src="https://mc-heads.net/avatar/${t.name}/64" alt="${t.name}" loading="lazy">
        </div>

        <div class="player-info">
          <div class="player-name">
            ${t.name}
            ${t.country&&t.country!=="un"?`<img src="https://flagcdn.com/w20/${t.country.toLowerCase()}.png" class="player-flag" alt="${t.country}">`:""}
          </div>
          <div class="player-tier">Tier: ${t.tier}</div>
          <div class="player-specialties">
            <div class="specialty-group">
              <strong>Especializado:</strong> ${e.length>0?e.join(", "):"Ninguna"}
            </div>
            <div class="specialty-group">
              <strong>En Top:</strong> ${o.length>0?o.join(", "):"Ninguna"}
            </div>
          </div>
        </div>
        <div class="player-actions">
          <button class="action-icon-btn edit" onclick="adminPanel.editPlayer('${t.id}')" title="Editar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="action-icon-btn delete" onclick="adminPanel.deletePlayer('${t.id}')" title="Eliminar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
          </button>
        </div>
      </div>
    `}renderModalitiesManagement(){return`
      <div class="modalities-management">
        <div class="modalities-header-row">
          <div class="section-header">
            <h2>Gestión de Modalidades</h2>
            <p>Administra las modalidades y sus tops.</p>
          </div>
          <button class="create-generic-btn" onclick="adminPanel.showSection('createModality')">
            + Nueva Modalidad
          </button>
        </div>
        
        <div class="modalities-grid">
          ${this.modalities.map(t=>this.renderModalityCard(t)).join("")}
        </div>
      </div>
    `}renderModalityCard(t){if(!t)return"";const e=t.name||"Sin nombre",o=t.slug&&t.slug!=="undefined"?t.slug:t.id||"desconocido";return`
      <div class="modality-card">
        <div class="modality-card-header">
          <img src="${t.icon||"https://cdn-icons-png.flaticon.com/512/6299/6299232.png"}" alt="${e}" class="modality-card-icon" onerror="this.src='https://cdn-icons-png.flaticon.com/512/6299/6299232.png'">
          <div class="modality-card-title">
            <h3>${e}</h3>
            <span class="modality-slug">${o}</span>
          </div>
        </div>
        <div class="modality-stats">
          <div class="mod-stat-item">
             <span class="stat-count">${this.players.filter(s=>{var a;return(a=s.especializado)==null?void 0:a.includes(t.name)}).length}</span>
             <span class="stat-label">Especialistas</span>
          </div>
          <div class="mod-stat-item">
             <span class="stat-count">${this.players.filter(s=>{var a;return(a=s.top)==null?void 0:a.includes(t.name)}).length}</span>
             <span class="stat-label">En Top</span>
          </div>
        </div>
        <div class="modality-card-actions">
          <button class="mod-btn edit" onclick="adminPanel.editModality('${t.id}')">Editar</button>
          <button class="mod-btn manage" onclick="adminPanel.manageModality('${o}')">Gestionar Top</button>
        </div>
      </div>
    `}renderCreateModality(){return`
      <div class="minimal-creation-form">
        <div class="form-header">
          <div class="header-tag">CONFIGURACIÓN DE MODALIDADES</div>
          <h2>ESTABLECER NUEVA CATEGORÍA</h2>
          <p>Define una modalidad única para segmentar el ranking de la comunidad.</p>
        </div>
        
        <form id="createModalityForm" class="premium-form">
          <div class="form-group-box">
            <div class="field-label">DATOS DE IDENTIFICACIÓN</div>
            <div class="field-row">
              <div class="field-item">
                <label>NOMBRE PÚBLICO</label>
                <input type="text" id="modName" required placeholder="ej: Skywars Pro" onkeyup="document.getElementById('modSlug').value = this.value.toLowerCase().replace(/\\s+/g, '-')">
              </div>
              <div class="field-item">
                <label>SLUG (URL SAFE)</label>
                <input type="text" id="modSlug" required placeholder="ej: skywars-pro">
              </div>
            </div>
          </div>

          <div class="form-group-box">
            <div class="field-label">IDENTIDAD VISUAL (ICONO)</div>
            <div class="icon-picker-grid">
              ${[{name:"Pot PvP",icon:"https://cdn-icons-png.flaticon.com/512/2855/2855799.png",color:"#ff4dff"},{name:"Skywars",icon:"https://cdn-icons-png.flaticon.com/512/4504/4504144.png",color:"#6bedff"},{name:"Bedwars",icon:"https://cdn-icons-png.flaticon.com/512/6299/6299232.png",color:"#ff4d4d"},{name:"Sumo",icon:"https://cdn-icons-png.flaticon.com/512/3229/3229676.png",color:"#ffcc00"},{name:"TNT",icon:"https://cdn-icons-png.flaticon.com/512/4397/4397734.png",color:"#ff0000"},{name:"UHC",icon:"https://cdn-icons-png.flaticon.com/512/2906/2906233.png",color:"#ffaa00"},{name:"Gapple",icon:"https://cdn-icons-png.flaticon.com/512/1155/1155231.png",color:"#ffff00"},{name:"Boxing",icon:"https://cdn-icons-png.flaticon.com/512/3135/3135084.png",color:"#ffffff"}].map(e=>`
                <label class="icon-preset-option">
                  <input type="radio" name="modPresetIcon" value="${e.icon}" data-name="${e.name}">
                  <div class="icon-preset-card">
                    <img src="${e.icon}" alt="${e.name}">
                    <span>${e.name.toUpperCase()}</span>
                  </div>
                </label>
              `).join("")}
              <label class="icon-preset-option custom">
                <input type="radio" name="modPresetIcon" value="custom">
                <div class="icon-preset-card">
                  <div class="custom-icon-placeholder">+</div>
                  <span>PERSONALIZAR</span>
                </div>
              </label>
            </div>
            
            <div id="customIconField" class="custom-url-field hidden">
              <label>URL DEL ICONO PERSONALIZADO</label>
              <input type="text" id="modIcon" placeholder="https://ejemplo.com/icono.png">
            </div>
          </div>

          <div class="form-group-box">
            <div class="field-label">DETALLES ADICIONALES</div>
            <label>BREVE DESCRIPCIÓN</label>
            <textarea id="modDesc" placeholder="Describe brevemente esta modalidad..."></textarea>
          </div>

          <div class="form-actions-footer">
            <div class="check-toggle-box">
              <input type="checkbox" id="modFeatured">
              <label for="modFeatured">MODALIDAD DESTACADA (HOME)</label>
            </div>
            <button type="submit" class="btn-create-submit">GENERAR MODALIDAD</button>
          </div>
        </form>
      </div>
    `}renderCreatePlayer(){return`
      <div class="minimal-creation-form">
        <div class="form-header">
          <div class="header-tag">INGRESAR NUEVO TALENTO</div>
          <h2>REGISTRAR JUGADOR</h2>
          <p>Se añadirá automáticamente en la posición #${this.players.length+1} del ranking global.</p>
        </div>
        
        <form id="createPlayerForm" class="premium-form">
          <div class="form-group-box">
            <div class="field-label">INFORMACIÓN DE PERFIL</div>
            <div class="field-row">
              <div class="field-item">
                <label>NICKNAME DE MINECRAFT</label>
                <input type="text" id="playerName" required placeholder="ej: Marttel">
                <div class="field-help">La skin se obtendrá automáticamente.</div>
              </div>
              <div class="field-item">
                <label>TIER ASIGNADO</label>
                <select id="playerTier" required class="premium-select">
                  <option value="">Seleccionar tier...</option>
                  <option value="S">S - GOD TIER</option>
                  <option value="A">A - PRO TIER</option>
                  <option value="B">B - GOOD TIER</option>
                  <option value="C">C - DECENT TIER</option>
                  <option value="D">D - LEARNING TIER</option>
                </select>
              </div>
            </div>
          </div>

          <div class="form-group-box">
            <div class="field-label">MÉTRICAS Y ORIGEN</div>
            <div class="field-row">
              <div class="field-item">
                <label>VALORACIÓN DE PUNTOS</label>
                <input type="number" id="playerPoints" placeholder="ej: 330" value="0">
              </div>
              <div class="field-item">
                <label>REGIÓN (CÓDIGO ISO)</label>
                <input type="text" id="playerCountry" placeholder="ej: PE" maxlength="2">
              </div>
            </div>
          </div>

          <div class="form-group-box">
            <div class="field-label">ASIGNACIÓN DE COMPETENCIAS</div>
            <div class="double-check-grid">
              <div class="check-col">
                <label>ESPECIALIZACIÓN TÉCNICA</label>
                <div class="checkbox-group-modern" id="especializado">
                  ${this.modalities.map(t=>`
                    <label class="check-control">
                      <input type="checkbox" value="${t.name}">
                      <span>${t.name.toUpperCase()}</span>
                    </label>
                  `).join("")}
                </div>
              </div>
              <div class="check-col">
                <label>RECONOCIMIENTO EN TOP</label>
                <div class="checkbox-group-modern" id="top">
                  ${this.modalities.map(t=>`
                    <label class="check-control secondary">
                      <input type="checkbox" value="${t.name}">
                      <span>${t.name.toUpperCase()}</span>
                    </label>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>

          <div class="form-actions-footer">
            <p class="form-disclaimer">Al registrar, el jugador será visible en la Tier List global inmediatamente.</p>
            <button type="submit" class="btn-create-submit">CONFIRMAR REGISTRO</button>
          </div>
        </form>
      </div>
    `}addAdminStyles(){const t=`
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&family=Rajdhani:wght@700&display=swap');

      :root {
        --admin-bg: #f8f9fa;
        --admin-card: #ffffff;
        --admin-accent: #000000;
        --admin-text: #1a1a1a;
        --admin-text-dim: #64748b;
        --admin-border: #e2e8f0;
        --admin-radius: 12px;
      }

      .admin-panel {
        font-family: 'DM Sans', sans-serif;
        background: var(--admin-bg);
        min-height: 100vh;
        color: var(--admin-text);
      }

      .admin-header {
        background: #fff;
        padding: 20px 40px;
        border-bottom: 2px solid #000;
        display: flex;
        justify-content: space-between;
        align-items: center;
        position: sticky; top: 0; z-index: 1000;
      }

      .admin-title h1 { margin: 0; font-size: 1.4rem; font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; }
      .admin-title p { margin: 0; font-size: 0.75rem; color: var(--admin-text-dim); }

      .admin-nav {
        background: #fff;
        padding: 0 40px;
        display: flex;
        gap: 24px;
        border-bottom: 1px solid var(--admin-border);
      }

      .nav-btn {
        padding: 20px 0;
        border: none;
        background: none;
        font-weight: 700;
        font-size: 0.8rem;
        color: var(--admin-text-dim);
        cursor: pointer;
        position: relative;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        transition: all 0.2s;
      }

      .nav-btn:hover { color: #000; }
      .nav-btn.active { color: #000; }
      .nav-btn.active::after {
        content: '';
        position: absolute;
        bottom: -1px; left: 0; right: 0;
        height: 3px; background: #000;
      }

      .admin-content {
        padding: 40px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .admin-section {
        display: none;
        animation: adminFadeIn 0.3s ease-out;
      }

      .admin-section.active {
        display: block;
      }

      @keyframes adminFadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .section-header {
        margin-bottom: 40px;
        display: flex;
        flex-direction: column;
        border-left: 4px solid #000;
        padding-left: 24px;
      }

      .section-header h2 { font-size: 1.8rem; font-weight: 800; margin: 0; letter-spacing: -0.01em; }
      .section-header p { margin: 4px 0 0 0; color: var(--admin-text-dim); font-size: 0.9rem; }

      /* Players List */
      .players-list { display: flex; flex-direction: column; gap: 12px; }
      .draggable-player {
        background: #fff;
        border: 1px solid var(--admin-border);
        border-radius: 16px;
        padding: 16px 24px;
        display: flex;
        align-items: center;
        gap: 20px;
        transition: all 0.2s;
        cursor: move;
      }
      .draggable-player:hover { border-color: #000; transform: translateX(5px); box-shadow: 0 5px 15px rgba(0,0,0,0.05); }
      
      .player-position { font-family: 'Rajdhani', sans-serif; font-size: 1.5rem; font-weight: 700; color: #e2e8f0; width: 45px; }
      .player-avatar img { width: 50px; height: 50px; border-radius: 10px; border: 1px solid var(--admin-border); }
      .player-flag { width: 22px; height: auto; border-radius: 3px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); border: 1px solid rgba(0,0,0,0.05); vertical-align: middle; }
      .player-info { flex: 1; }
      .player-name { font-weight: 800; font-size: 1.1rem; display: flex; align-items: center; gap: 10px; }
      .player-tier { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #fff; background: #000; padding: 2px 8px; border-radius: 4px; display: inline-block; margin-top: 4px; }
      
      /* Modalities Grid */
      .modalities-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
      .modality-card {
        background: #fff; border-radius: 20px; padding: 24px;
        border: 1px solid var(--admin-border);
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .modality-card:hover { border-color: #000; transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
      
      .modality-card-header { display: flex; align-items: center; gap: 20px; margin-bottom: 24px; }
      .modality-card-icon { width: 64px; height: 64px; border-radius: 14px; border: 1px solid var(--admin-border); object-fit: contain; }
      .modality-card-title h3 { margin: 0; font-size: 1.2rem; font-weight: 800; text-transform: uppercase; }
      .modality-slug { font-size: 0.7rem; color: #fff; background: #000; padding: 2px 8px; border-radius: 4px; font-family: monospace; }
      
      .modality-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 24px; }
      .mod-stat-item { background: #f8f9fa; padding: 12px; border-radius: 12px; text-align: center; border: 1px solid var(--admin-border); }
      .stat-count { display: block; font-size: 1.4rem; font-weight: 800; color: #000; }
      .stat-label { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: #64748b; }
      
      /* Premium Creation Forms */
      .minimal-creation-form { max-width: 900px; margin: 0 auto; }
      .form-header { margin-bottom: 48px; border-bottom: 2px solid #000; padding-bottom: 24px; }
      .header-tag { font-size: 0.7rem; font-weight: 800; color: #fff; background: #000; padding: 4px 12px; display: inline-block; border-radius: 4px; margin-bottom: 12px; letter-spacing: 0.1em; }
      .form-header h2 { font-size: 2.5rem; font-weight: 800; margin: 0; letter-spacing: -0.03em; }
      .form-header p { color: var(--admin-text-dim); font-size: 1.1rem; margin-top: 8px; }

      .premium-form { background: #fff; padding: 48px; border-radius: 32px; border: 1px solid var(--admin-border); box-shadow: 0 4px 50px rgba(0,0,0,0.04); }
      .form-group-box { margin-bottom: 48px; }
      .field-label { font-size: 0.8rem; font-weight: 800; color: #000; margin-bottom: 32px; display: block; border-left: 4px solid #000; padding-left: 16px; opacity: 0.6; }

      .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
      .field-item label { display: block; font-weight: 800; font-size: 0.7rem; color: #000; margin-bottom: 12px; letter-spacing: 0.1em; }
      .field-item input { width: 100%; padding: 18px 24px; border: 2.5px solid #f1f5f9; border-radius: 16px; font-size: 1rem; font-weight: 600; outline: none; background: #f8f9fa; transition: 0.2s; }
      .field-item input:focus { border-color: #000; background: #fff; }

      .icon-picker-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 16px; margin-bottom: 32px; }
      .icon-preset-option { cursor: pointer; position: relative; }
      .icon-preset-option input { position: absolute; opacity: 0; pointer-events: none; }
      .icon-preset-card { 
        background: #f8f9fa; border: 2.5px solid #f1f5f9; border-radius: 20px; padding: 24px; 
        text-align: center; transition: all 0.2s; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;
      }
      .icon-preset-option input:checked + .icon-preset-card { border-color: #000; background: #fff; transform: scale(1.05); box-shadow: 0 10px 20px rgba(0,0,0,0.06); }
      .icon-preset-card img { width: 48px; height: 48px; object-fit: contain; margin-bottom: 12px; }
      .icon-preset-card span { font-size: 0.65rem; font-weight: 800; letter-spacing: 0.1em; }
      
      .custom-icon-placeholder { width: 48px; height: 48px; background: #e2e8f0; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 800; margin-bottom: 12px; color: #64748b; }
      .custom-url-field { animation: fadeIn 0.3s ease; }
      .custom-url-field.hidden { display: none; }
      .custom-url-field label { display: block; font-weight: 800; font-size: 0.7rem; color: #000; margin-bottom: 12px; }
      .custom-url-field input { width: 100%; padding: 18px 24px; border: 2.5px solid #f1f5f9; border-radius: 16px; font-size: 1rem; outline: none; background: #f8f9fa; }

      .premium-form textarea { width: 100%; min-height: 120px; padding: 18px 24px; border: 2.5px solid #f1f5f9; border-radius: 16px; font-size: 1rem; outline: none; background: #f8f9fa; resize: vertical; }
      .premium-form textarea:focus { border-color: #000; background: #fff; }

      .form-actions-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 32px; border-top: 1px solid var(--admin-border); }
      .check-toggle-box { display: flex; align-items: center; gap: 12px; }
      .check-toggle-box input { width: 24px; height: 24px; cursor: pointer; }
      .check-toggle-box label { font-weight: 800; font-size: 0.75rem; cursor: pointer; }

      /* Premium Forms Additions */
      .premium-select { width: 100%; padding: 18px 24px; border: 2.5px solid #f1f5f9; border-radius: 16px; font-size: 1rem; font-weight: 600; outline: none; background: #f8f9fa; appearance: none; background-image: url('data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e'); background-position: right 1.5rem center; background-repeat: no-repeat; background-size: 1.5em; transition: 0.2s; }
      .premium-select:focus { border-color: #000; background-color: #fff; }
      
      .field-help { font-size: 0.75rem; color: var(--admin-text-dim); margin-top: 8px; font-weight: 600; }
      .form-disclaimer { font-size: 0.8rem; color: var(--admin-text-dim); font-weight: 600; max-width: 400px; }

      .double-check-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
      .check-col label { display: block; font-weight: 800; font-size: 0.7rem; color: #000; margin-bottom: 20px; opacity: 0.5; }
      
      .checkbox-group-modern { display: flex; flex-direction: column; gap: 8px; }
      .check-control { 
        display: flex; align-items: center; gap: 12px; padding: 14px 20px; 
        background: #f8f9fa; border: 2px solid #f1f5f9; border-radius: 12px; 
        cursor: pointer; transition: 0.2s; 
      }
      .check-control:hover { border-color: #000; background: #fff; }
      .check-control input { width: 18px; height: 18px; cursor: pointer; border: 2px solid #000; }
      .check-control span { font-size: 0.8rem; font-weight: 800; letter-spacing: 0.05em; }
      .check-control.secondary { background: #fff; border-color: #e2e8f0; }
      .check-control.secondary:hover { border-color: #000; }

      /* Modality Management Header */
      .modalities-header-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; }
      .create-generic-btn { 
        background: #000; color: #fff; border: none; padding: 14px 24px; 
        border-radius: 12px; font-weight: 800; text-transform: uppercase; 
        font-size: 0.75rem; cursor: pointer; transition: 0.2s; 
      }
      .create-generic-btn:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }

      .btn-create-submit { background: #000; color: #fff; border: none; padding: 20px 48px; border-radius: 16px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; cursor: pointer; transition: 0.3s; }
      .btn-create-submit:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(0,0,0,0.15); }

      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

      /* Modals */
      .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); backdrop-filter: blur(5px); z-index: 2000; }
      .modal-content {
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
        background: #fff; border-radius: 30px; width: 90%; max-width: 500px;
        max-height: 90vh; overflow-y: auto; z-index: 2001; padding: 0;
        animation: modalEntrance 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      }
      @keyframes modalEntrance { from { opacity: 0; transform: translate(-50%, -45%); } to { opacity: 1; transform: translate(-50%, -50%); } }

      .modal-header { padding: 30px 40px; border-bottom: 2px solid #000; display: flex; justify-content: space-between; align-items: center; }
      .modal-header h3 { margin: 0; font-size: 1.4rem; font-weight: 800; text-transform: uppercase; }
      .close-btn { background: #f1f5f9; border: none; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 1rem; transition: 0.2s; }
      .close-btn:hover { background: #000; color: #fff; }

      /* Buttons Overall */
      .mod-btn, .edit-btn, .delete-btn {
        padding: 10px 20px; border-radius: 10px; font-weight: 800; font-size: 0.75rem;
        text-transform: uppercase; cursor: pointer; transition: 0.2s;
      }
      .mod-btn.edit, .edit-btn { background: #fff; border: 2px solid #000; color: #000; }
      .mod-btn.manage, .save-btn { background: #000; border: 2px solid #000; color: #fff; }
      .mod-btn:hover, .edit-btn:hover { background: #000; color: #fff; }

      /* Premium Notifications */
      .info-notification {
        position: fixed; top: 20px; right: 20px; background: #000; color: #fff;
        padding: 16px 24px; border-radius: 12px; font-weight: 700; font-size: 0.9rem;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2); animation: slideInRight 0.3s ease-out; z-index: 3000;
        display: flex; align-items: center; gap: 12px;
      }
      /* Manage Modality Modal */
      .manage-modal .modal-content.large { max-width: 1000px; width: 95%; }
      .manage-content { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; padding: 40px; }
      @media (max-width: 992px) { .manage-content { grid-template-columns: 1fr; } }
      
      .modality-info { grid-column: 1 / -1; margin-bottom: 20px; }
      .modality-stats { display: flex; gap: 20px; }
      .stat-card { flex: 1; background: #f8f9fa; padding: 20px; border-radius: 20px; text-align: center; border: 1px solid var(--admin-border); }
      .stat-card h4 { font-size: 0.7rem; text-transform: uppercase; color: var(--admin-text-dim); margin-bottom: 8px; }
      .stat-number { font-size: 1.8rem; font-weight: 800; color: #000; }

      .players-section, .available-players-section { background: #fff; border: 1px solid var(--admin-border); border-radius: 24px; padding: 24px; display: flex; flex-direction: column; }
      .players-section h4, .available-players-section h4 { margin-top: 0; margin-bottom: 20px; font-size: 1rem; font-weight: 800; text-transform: uppercase; border-bottom: 2px solid #000; padding-bottom: 10px; }
      
      .modality-players-list, .available-players-list { display: flex; flex-direction: column; gap: 10px; max-height: 500px; overflow-y: auto; padding-right: 10px; }
      
      .modality-player-item, .available-player-item { 
        display: flex; align-items: center; gap: 15px; padding: 12px 18px; 
        background: #f8f9fa; border-radius: 12px; border: 1px solid var(--admin-border); 
        transition: 0.2s;
      }
      .modality-player-item:hover, .available-player-item:hover { border-color: #000; background: #fff; }
      
      .player-thumb { width: 44px; height: 44px; border-radius: 8px; border: 1px solid #ddd; background: #fff; }
      .player-details, .player-info { flex: 1; }
      .player-details .player-name, .player-info .player-name { font-weight: 800; font-size: 0.95rem; }
      .player-tier { font-size: 0.75rem; color: var(--admin-text-dim); font-weight: 600; }
      
      .tag { padding: 2px 8px; border-radius: 4px; font-size: 0.65rem; font-weight: 700; text-transform: uppercase; margin-top: 4px; display: inline-block; }
      .tag.especialista { background: #000; color: #fff; }
      .tag.top { background: #e2e8f0; color: #000; }

      .search-players input { width: 100%; padding: 12px 20px; border-radius: 12px; border: 2px solid #f1f5f9; margin-bottom: 20px; outline: none; transition: 0.2s; }
      .search-players input:focus { border-color: #000; }

      .modal-footer { padding: 20px 40px; border-top: 1px solid var(--admin-border); display: flex; justify-content: flex-end; }
      .quick-add-btn { background: #000; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; font-size: 0.75rem; cursor: pointer; transition: 0.2s; }
      .quick-add-btn:hover { background: #333; transform: scale(1.05); }

      /* Modern Modal UI */
      .admin-modal-overlay {
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(20px);
        z-index: 5000; display: flex; align-items: center; justify-content: center;
        padding: 40px; animation: modalFadeIn 0.3s ease;
      }
      @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }

      .minimal-modal {
        background: #fff; width: 100%; max-width: 800px;
        border: 2px solid #000; border-radius: 32px;
        box-shadow: 0 40px 100px rgba(0,0,0,0.1); overflow: hidden;
        display: flex; flex-direction: column;
      }

      .modal-nav {
        padding: 24px 32px; border-bottom: 2px solid #000;
        display: flex; justify-content: space-between; align-items: center;
        background: #f8f9fa;
      }
      .modal-id { font-size: 0.65rem; font-weight: 800; letter-spacing: 0.1em; color: #999; }
      .modal-close {
        background: #000; color: #fff; border: none; width: 32px; height: 32px;
        border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;
        transition: transform 0.2s;
      }
      .modal-close:hover { transform: scale(1.1); }
      .modal-close svg { width: 14px; height: 14px; }

      .modal-body-form { padding: 40px; }
      .modal-hero { display: flex; align-items: center; gap: 32px; margin-bottom: 40px; }
      .player-badge { position: relative; width: 110px; height: 110px; }
      .player-badge img { width: 100%; height: 100%; border-radius: 24px; position: relative; z-index: 2; border: 2.5px solid #000; background: #fff; }
      .badge-ring { position: absolute; top: -10px; left: -10px; right: -10px; bottom: -10px; border: 2px solid #f1f5f9; border-radius: 34px; z-index: 1; }

      .player-title { flex: 1; }
      .h1-input {
        background: transparent; border: none; outline: none;
        font-family: 'Rajdhani', sans-serif; font-size: 3rem; font-weight: 700;
        text-transform: uppercase; letter-spacing: -0.04em; color: #000;
        width: 100%; margin-bottom: -4px;
      }
      .tier-label { font-size: 0.75rem; font-weight: 800; letter-spacing: 0.2em; color: #666; text-transform: uppercase; }

      .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 48px; }
      .field-box { display: flex; flex-direction: column; gap: 8px; border-bottom: 2px solid #f1f5f9; padding-bottom: 8px; transition: border-color 0.2s; }
      .field-box:focus-within { border-color: #000; }
      .field-box.full { grid-column: 1 / -1; }
      .field-box label { font-size: 0.62rem; font-weight: 800; color: #999; letter-spacing: 0.05em; }
      .field-box input { background: transparent; border: none; outline: none; font-size: 1.1rem; font-weight: 700; color: #000; padding: 4px 0; }

      .checkbox-section { background: #fdfdfd; border: 2px solid #000; border-radius: 20px; padding: 32px; }
      .section-tag { font-size: 0.6rem; font-weight: 900; color: #fff; background: #000; display: inline-block; padding: 3px 10px; border-radius: 4px; margin-bottom: 24px; }
      .sub-section { margin-bottom: 24px; }
      .sub-section label { display: block; font-size: 0.65rem; font-weight: 800; color: #aaa; margin-bottom: 16px; letter-spacing: 0.05em; }
      
      .modern-checks { display: flex; flex-wrap: wrap; gap: 10px; }
      .check-pill { position: relative; cursor: pointer; }
      .check-pill input { position: absolute; opacity: 0; }
      .check-pill span {
        display: block; padding: 8px 18px; border: 2px solid #f1f5f9; border-radius: 30px;
        font-size: 0.8rem; font-weight: 700; color: #666; transition: all 0.2s;
      }
      .check-pill input:checked + span { background: #000; border-color: #000; color: #fff; }
      .check-pill.alt input:checked + span { background: #f1f5f9; border-color: #f1f5f9; color: #000; }

      .modal-actions-bar { display: flex; justify-content: flex-end; gap: 16px; margin-top: 48px; }
      .btn-primary { background: #000; color: #fff; border: none; padding: 18px 32px; border-radius: 16px; font-weight: 800; cursor: pointer; font-size: 0.8rem; transition: transform 0.2s; }
      .btn-secondary { background: #fff; color: #000; border: 2px solid #000; padding: 16px 32px; border-radius: 16px; font-weight: 800; cursor: pointer; font-size: 0.8rem; }
      .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.1); }

      /* Action Icons */
      .action-icon-btn {
        width: 36px; height: 36px; border-radius: 10px; border: 2px solid #f1f5f9;
        display: flex; align-items: center; justify-content: center; cursor: pointer;
        transition: all 0.2s; background: #fff; color: #999;
      }
      .action-icon-btn:hover { border-color: #000; color: #000; }
      .action-icon-btn.delete:hover { border-color: #ff3b30; color: #ff3b30; }
      .action-icon-btn svg { width: 16px; height: 16px; }

      /* Toasts */
      .admin-toast {
        background: #fff; border: 2px solid #000; border-radius: 16px; padding: 16px 24px;
        display: flex; align-items: center; gap: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.1);
        min-width: 300px; animation: toastSlide 0.4s cubic-bezier(0.17, 0.67, 0.83, 0.67);
      }
      @keyframes toastSlide { from { transform: translateY(20px); opacity: 0; } }
      .admin-toast.fade-out { opacity: 0; transform: translateY(-10px); transition: all 0.4s; }
      .toast-icon svg { width: 20px; height: 20px; }
      .success .toast-icon { color: #34c759; }
      .error .toast-icon { color: #ff3b30; }
      .warning .toast-icon { color: #ff9500; }
      .toast-message { font-weight: 700; font-size: 0.9rem; color: #000; }

      .loading-overlay {
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(8px);
        z-index: 10000; display: flex; align-items: center; justify-content: center;
      }
      .loading-spinner {
        width: 48px; height: 48px; border: 4px solid #f1f5f9; border-top: 4px solid #000;
        border-radius: 50%; animation: spin 0.8s linear infinite;
      }
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      .loading-message { margin-top: 20px; font-weight: 800; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; color: #000; }
      .loading-content { text-align: center; }

      @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    `,e=document.createElement("style");e.id="admin-styles",e.textContent=t,document.head.appendChild(e)}setupAdminEvents(){console.log("Configurando eventos admin...");const t=document.getElementById("logoutBtn");t&&(t.onclick=()=>z(w)),document.querySelectorAll(".nav-btn").forEach(o=>{o.onclick=()=>{const i=o.getAttribute("data-section");this.showSection(i)}}),this.setupCreatePlayerForm(),this.setupCreateModalityForm(),this.setupDragAndDrop()}setupCreateModalityForm(){const t=document.getElementById("createModalityForm");if(!t)return;const e=t.querySelectorAll('input[name="modPresetIcon"]'),o=t.querySelector("#customIconField"),i=t.querySelector("#modIcon");e.forEach(s=>{s.onchange=()=>{s.value==="custom"?(o.classList.remove("hidden"),i.required=!0):(o.classList.add("hidden"),i.required=!1,i.value=s.value)}}),t.addEventListener("submit",async s=>{s.preventDefault(),await this.createNewModality()})}async createNewModality(){this.showLoadingOverlay("Generando modalidad...");try{const t=document.getElementById("modName").value.trim(),e=document.getElementById("modSlug").value.trim(),o=document.getElementById("modIcon").value.trim(),i=document.getElementById("modDesc").value.trim(),s=document.getElementById("modFeatured").checked;if(!t||!e||!o){this.showToast("warning","Identidad visual y datos base requeridos");return}const a={name:t,slug:e,icon:o,description:i,featured:s};await x.addModality(a),await this.loadData(),this.showSection("modalities"),this.showToast("success",`Modalidad "${t}" desplegada!`),document.getElementById("createModalityForm").reset()}catch(t){console.error("Error creando modalidad:",t),this.showToast("error","Error crítico en la creación")}finally{this.hideLoadingOverlay()}}showSection(t){console.log(`Cambiando a sección: ${t}`),document.querySelectorAll(".nav-btn").forEach(o=>{o.dataset.section===t?o.classList.add("active"):o.classList.remove("active")}),document.querySelectorAll(".admin-section").forEach(o=>{o.classList.remove("active")});const e=document.getElementById(`${t}Section`)||document.getElementById(`${t}`);e?e.classList.add("active"):console.warn(`Sección no encontrada: ${t}Section`)}setupDragAndDrop(){const t=document.getElementById("playersList");t.addEventListener("dragstart",e=>{e.target.classList.contains("draggable-player")&&(this.draggedPlayer=e.target,e.target.classList.add("dragging"),e.dataTransfer.effectAllowed="move",setTimeout(()=>{document.querySelectorAll(".draggable-player:not(.dragging)").forEach(o=>{o.classList.add("drop-zone")})},0))}),t.addEventListener("dragend",e=>{e.target.classList.contains("draggable-player")&&(e.target.classList.remove("dragging"),setTimeout(()=>{this.draggedPlayer=null,document.querySelectorAll(".drop-zone").forEach(o=>{o.classList.remove("drop-zone","drag-over")})},100))}),t.addEventListener("dragover",e=>{e.preventDefault(),e.dataTransfer.dropEffect="move";const o=e.target.closest(".draggable-player");o&&o!==this.draggedPlayer&&(document.querySelectorAll(".drag-over").forEach(i=>{i.classList.remove("drag-over")}),o.classList.add("drag-over"))}),t.addEventListener("dragleave",e=>{const o=e.target.closest(".draggable-player");o&&o.classList.remove("drag-over")}),t.addEventListener("drop",async e=>{if(e.preventDefault(),e.stopPropagation(),console.log("Drop event triggered"),!this.draggedPlayer||this.isReordering){console.log(" Drop ignorado - sin jugador arrastrado o reordenamiento en progreso"),console.log("  - draggedPlayer:",!!this.draggedPlayer),console.log("  - isReordering:",this.isReordering);return}const o=e.target.closest(".draggable-player");if(!o||o===this.draggedPlayer){console.log("Drop ignorado - target inválido"),console.log("  - target:",!!o),console.log("  - same as dragged:",o===this.draggedPlayer);return}console.log(`Drop válido: ${this.draggedPlayer.dataset.playerId} -> ${o.dataset.playerId}`),o.classList.remove("drag-over"),document.querySelectorAll(".drop-zone").forEach(i=>{i.classList.remove("drop-zone","drag-over")}),await this.reorderPlayers(this.draggedPlayer,o)})}async reorderPlayers(t,e){const o=Date.now();if(o-this.lastDropTime<1e3){console.log("Debounce activo, ignorando reordenamiento...");return}if(this.lastDropTime=o,this.isReordering){console.log("Reordenamiento en progreso, ignorando...");return}this.isReordering=!0;const i=t.dataset.playerId,s=e.dataset.playerId;console.log(`Reordenando: ${i} -> posición de ${s}`),this.showLoadingOverlay("Reordenando jugadores...");try{const a=this.players.findIndex(g=>g.id===i),n=this.players.findIndex(g=>g.id===s);if(a===-1||n===-1){console.error("Jugadores no encontrados");return}const r=this.players[a],d=this.players[n],l=r.tier;console.log(`Intercambiando posiciones: ${r.name} (${r.position}) ↔ ${d.name} (${d.position})`);const c=r.position,m=d.position;r.position=m,d.position=c,r.tier=this.getTierByPosition(r.position),d.tier=this.getTierByPosition(d.position),this.players.sort((g,u)=>g.position-u.position),await Promise.all([y.updatePlayer(r.id,{position:r.position,tier:r.tier}),y.updatePlayer(d.id,{position:d.position,tier:d.tier})]),this.refreshPlayersDisplay();const f=r.tier;l!==f&&this.showTierChangeNotification(r.name,l,f,r.position),console.log("Intercambio completado correctamente")}catch(a){console.error("Error reordenando jugadores:",a),this.showErrorMessage("Error al reordenar jugadores")}finally{this.hideLoadingOverlay(),this.isReordering=!1}}getTierByPosition(t){return t<=3?"S":t<=13?"A":t<=23?"B":t<=33?"C":"D"}async savePlayersOrderAndTiers(){const t=this.players.map(e=>y.updatePlayer(e.id,{position:e.position,tier:e.tier}));await Promise.all(t)}showTierChangeNotification(t,e,o,i){const s={S:"S Tier (God)",A:"A Tier (Pro)",B:"B Tier (Good)",C:"C Tier (Decent)",D:"D Tier (Developing)"},a=document.createElement("div");a.className="tier-change-notification",a.innerHTML=`
            <div class="notification-content">
                <div class="notification-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"></polyline></svg>
                </div>
                <div class="notification-text">
                    <strong>${t}</strong> movido a posición <strong>#${i}</strong>
                    <br>
                    <span class="tier-change">${s[e]} → ${s[o]}</span>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="notification-close">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
        `,document.body.appendChild(a),setTimeout(()=>{a.parentElement&&a.remove()},5e3)}refreshPlayersDisplay(){const t=document.getElementById("playersList");t&&(t.innerHTML=this.players.map(e=>this.renderDraggablePlayer(e)).join(""),this.setupDragAndDrop())}setupCreatePlayerForm(){const t=document.getElementById("createPlayerForm");t&&t.addEventListener("submit",async e=>{e.preventDefault(),await this.createNewPlayer()})}async createNewPlayer(){this.showLoadingOverlay("Iniciando creación...");try{const t=document.getElementById("playerName").value.trim(),e=document.getElementById("playerTier").value;if(!t||!e){this.showToast("warning","Nick y Tier son obligatorios");return}const o=Array.from(document.querySelectorAll("#especializado input:checked")).map(n=>n.value),i=Array.from(document.querySelectorAll("#top input:checked")).map(n=>n.value),s=this.players.length+1,a={name:t,tier:e,description:"Jugador experto en PvP",tiktok:null,position:s,country:document.getElementById("playerCountry").value.trim()||"",points:parseInt(document.getElementById("playerPoints").value)||0,especializado:o,top:i,imageUrl:`https://mc-heads.net/body/${t}`};await y.createPlayer(a),await this.loadData(),this.refreshPlayersDisplay(),document.getElementById("createPlayerForm").reset(),this.showToast("success",`Jugador "${t}" creado con éxito.`)}catch(t){console.error("Error creando jugador:",t),this.showToast("error","Error al crear el jugador.")}finally{this.hideLoadingOverlay()}}showToast(t,e){const o=document.createElement("div");o.className=`admin-toast ${t}`;let i="";t==="success"&&(i='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'),t==="error"&&(i='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'),t==="warning"&&(i='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'),o.innerHTML=`
      <div class="toast-icon">${i}</div>
      <div class="toast-message">${e}</div>
    `,(document.getElementById("toast-container")||this.createToastContainer()).appendChild(o),setTimeout(()=>{o.classList.add("fade-out"),setTimeout(()=>o.remove(),400)},4e3)}createToastContainer(){const t=document.createElement("div");return t.id="toast-container",t.style.cssText=`
      position: fixed; bottom: 32px; right: 32px;
      display: flex; flex-direction: column; gap: 12px;
      z-index: 9999;
    `,document.body.appendChild(t),t}async editPlayer(t){const e=this.players.find(s=>s.id===t);if(!e)return;const o=document.createElement("div");o.className="admin-modal-overlay",o.innerHTML=`
      <div class="minimal-modal">
        <header class="modal-nav">
          <div class="modal-id">PROYECTO: #${e.id.substring(0,6)}</div>
          <button class="modal-close" onclick="this.closest('.admin-modal-overlay').remove()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </header>

        <form id="editPlayerForm" class="modal-body-form">
          <div class="modal-hero">
            <div class="player-badge">
              <img src="https://mc-heads.net/avatar/${e.name}/128" alt="${e.name}">
              <div class="badge-ring"></div>
            </div>
            <div class="player-title">
              <input type="text" id="editPlayerName" class="h1-input" value="${e.name}" placeholder="Player nickname">
              <div class="tier-label">${e.tier} TIER</div>
            </div>
          </div>

          <div class="form-grid">
            <div class="field-box">
              <label>POSICIÓN GLOBAL</label>
              <input type="number" id="editPlayerPosition" value="${e.position}">
            </div>
            <div class="field-box">
              <label>REGIÓN (ISO)</label>
              <input type="text" id="editPlayerCountry" value="${e.country||""}" maxlength="2" placeholder="ej: PE">
            </div>
            <div class="field-box full">
              <label>VALOR DE PUNTOS</label>
              <input type="number" id="editPlayerPoints" value="${e.points||0}">
            </div>
          </div>

          <div class="checkbox-section">
            <div class="section-tag">DETERMINACIÓN DE MODALIDADES</div>
            
            <div class="sub-section">
              <label>ESPECIALIZACIÓN TÉCNICA</label>
              <div class="modern-checks">
                ${this.modalities.map(s=>{var a;return`
                  <label class="check-pill">
                    <input type="checkbox" name="editEspecializado" value="${s.name}" ${(a=e.especializado)!=null&&a.includes(s.name)?"checked":""}>
                    <span>${s.name}</span>
                  </label>
                `}).join("")}
              </div>
            </div>

            <div class="sub-section">
              <label>RECONOCIMIENTO EN TOP</label>
              <div class="modern-checks">
                ${this.modalities.map(s=>{var a;return`
                  <label class="check-pill alt">
                    <input type="checkbox" name="editTop" value="${s.name}" ${(a=e.top)!=null&&a.includes(s.name)?"checked":""}>
                    <span>${s.name}</span>
                  </label>
                `}).join("")}
              </div>
            </div>
          </div>

          <div class="modal-actions-bar">
            <button type="button" class="btn-secondary" onclick="this.closest('.admin-modal-overlay').remove()">DESCARTAR</button>
            <button type="submit" class="btn-primary">ACTUALIZAR DATOS</button>
          </div>
        </form>
      </div>
    `,document.body.appendChild(o);const i=document.getElementById("editPlayerForm");i.onsubmit=async s=>{s.preventDefault(),await this.savePlayerChanges(t,o)}}async savePlayerChanges(t,e){this.showLoadingOverlay("Sincronizando cambios...");try{const o=document.getElementById("editPlayerName").value.trim(),i=parseInt(document.getElementById("editPlayerPosition").value);if(!o){this.showToast("warning","El nombre es obligatorio");return}const s=Array.from(e.querySelectorAll('input[name="editEspecializado"]:checked')).map(l=>l.value),a=Array.from(e.querySelectorAll('input[name="editTop"]:checked')).map(l=>l.value),n=this.players.find(l=>l.id===t),r=this.getTierByPosition(i),d={name:o,tier:r,description:"Jugador experto en PvP",tiktok:null,position:i,country:e.querySelector("#editPlayerCountry").value.trim()||"",points:parseInt(e.querySelector("#editPlayerPoints").value)||0,especializado:s,top:a,imageUrl:`https://mc-heads.net/avatar/${o}/64`};n.position!==i?await this.updatePlayerPositionAndReorder(t,i):await y.updatePlayer(t,d),await this.loadData(),this.refreshPlayersDisplay(),e.remove(),this.showToast("success",`Jugador "${o}" actualizado.`)}catch(o){console.error("Error actualizando:",o),this.showToast("error","Error al guardar cambios.")}finally{this.hideLoadingOverlay()}}async updatePlayerPositionAndReorder(t,e){const o=this.players.findIndex(n=>n.id===t);if(o===-1)return;const i=this.players[o],s=i.position;this.players.splice(o,1);const a=Math.min(e-1,this.players.length);this.players.splice(a,0,i),this.players.forEach((n,r)=>{n.position=r+1,n.tier=this.getTierByPosition(n.position)}),await this.savePlayersOrderAndTiers(),console.log(` ${i.name} movido de posición ${s} a ${e}`)}showLoadingOverlay(t="Cargando..."){this.hideLoadingOverlay();const e=document.createElement("div");e.id="admin-loading-overlay",e.className="loading-overlay",e.innerHTML=`
            <div class="loading-content">
                <div class="loading-spinner"></div>
                <div class="loading-message">${t}</div>
            </div>
        `,document.body.appendChild(e)}hideLoadingOverlay(){const t=document.getElementById("admin-loading-overlay");t&&t.remove()}showErrorMessage(t){const e=document.createElement("div");e.className="error-notification",e.innerHTML=`
            <div class="notification-content error">
                <div class="notification-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                </div>
                <div class="notification-text">${t}</div>
                <button onclick="this.parentElement.parentElement.remove()" class="notification-close">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
        `,document.body.appendChild(e),setTimeout(()=>{e.parentElement&&e.remove()},5e3)}async deletePlayer(t){if(confirm("¿Estás seguro de eliminar este jugador?"))try{await y.deletePlayer(t),await this.loadData(),this.refreshPlayersDisplay(),console.log("Jugador eliminado correctamente")}catch(e){console.error("Error eliminando jugador:",e)}}async editModality(t){const e=this.modalities.find(i=>i.id===t);if(!e){alert("Modalidad no encontrada");return}const o=document.createElement("div");o.className="edit-modal",o.innerHTML=`
      <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3>Editar Modalidad</h3>
          <button onclick="this.closest('.edit-modal').remove()" class="close-btn">✕</button>
        </div>
        <form id="editModalityForm" class="edit-form">
          <div class="form-group">
            <label>Nombre:</label>
            <input type="text" id="editModName" value="${e.name||""}" required>
          </div>
          <div class="form-group">
            <label>Slug:</label>
            <input type="text" id="editModSlug" value="${e.slug||""}" required>
          </div>
          <div class="form-group">
            <label>URL Icono:</label>
            <input type="text" id="editModIcon" value="${e.icon||""}" required>
          </div>
          <div class="form-group">
            <label>Descripción:</label>
            <textarea id="editModDesc">${e.description||""}</textarea>
          </div>
          <div class="form-actions">
            <button type="button" onclick="this.closest('.edit-modal').remove()" class="cancel-btn">Cancelar</button>
            <button type="submit" class="save-btn">Guardar Cambios</button>
          </div>
        </form>
      </div>
    `,document.body.appendChild(o),this.setupEditModalityForm(t)}setupEditModalityForm(t){const e=document.getElementById("editModalityForm");e.addEventListener("submit",async o=>{o.preventDefault();const i={name:document.getElementById("editModName").value.trim(),slug:document.getElementById("editModSlug").value.trim(),icon:document.getElementById("editModIcon").value.trim(),description:document.getElementById("editModDesc").value.trim()};await this.updateModality(t,i),this.showToast("success","Modalidad actualizada"),e.closest(".edit-modal").remove()})}async updateModality(t,e){try{await x.updateModality(t,e),await this.loadData(),this.showSection("modalities"),this.showToast("success","Modalidad actualizada!")}catch(o){console.error("Error actualizando modalidad:",o),alert("Error al actualizar")}}manageModality(t){const e=this.modalities.find(a=>a.slug===t||a.id===t);if(!e){console.error("Buscando modalidad:",t,"en:",this.modalities),this.showToast("error","Modalidad no encontrada");return}const o=this.players.filter(a=>{var n,r;return((n=a.especializado)==null?void 0:n.includes(e.name))||((r=a.top)==null?void 0:r.includes(e.name))}).sort((a,n)=>{var l,c;const r=((l=a.modalityPositions)==null?void 0:l[e.name])||a.position||999,d=((c=n.modalityPositions)==null?void 0:c[e.name])||n.position||999;return r-d}),i=this.players.filter(a=>{var n,r;return!((n=a.especializado)!=null&&n.includes(e.name))&&!((r=a.top)!=null&&r.includes(e.name))}).sort((a,n)=>a.position-n.position),s=document.createElement("div");s.className="manage-modal",s.innerHTML=`
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
            <div class="modal-content large">
                <div class="modal-header">
                    <h3> Gestionar ${e.name}</h3>
                    <button onclick="this.closest('.manage-modal').remove()" class="close-btn">✕</button>
                </div>
                
                <div class="manage-content">
                    <div class="modality-info">
                        <div class="modality-stats">
                            <div class="stat-card">
                                <h4> Jugadores Especializados</h4>
                                <span class="stat-number">${this.players.filter(a=>{var n;return(n=a.especializado)==null?void 0:n.includes(e.name)}).length}</span>
                            </div>
                            <div class="stat-card">
                                <h4> En Top</h4>
                                <span class="stat-number">${this.players.filter(a=>{var n;return(n=a.top)==null?void 0:n.includes(e.name)}).length}</span>
                            </div>
                            <div class="stat-card">
                                <h4>Total Relacionados</h4>
                                <span class="stat-number">${o.length}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="players-section">
                        <h4>Jugadores en esta modalidad</h4>
                        <div class="modality-players-list sortable-list" id="modalityPlayersList">
                            ${o.length>0?o.map(a=>{var n,r,d,l;return`
                                <div class="modality-player-item draggable-modality-player" data-player-id="${a.id}" draggable="true">
                                    <div class="drag-handle">⋮⋮</div>
                                    <img src="https://mc-heads.net/avatar/${a.name}/64" alt="${a.name}" class="player-thumb">
                                    <div class="player-details">
                                        <div class="player-name">${a.name}</div>
                                        <div class="player-tier">
                                            Tier ${((n=a.modalityTiers)==null?void 0:n[e.name])||"N/A"} en ${e.name} • 
                                            Pos #${((r=a.modalityPositions)==null?void 0:r[e.name])||"N/A"} | 
                                            <small>Global: Tier ${a.tier} • Pos #${a.position}</small>
                                        </div>
                                        <div class="player-tags">
                                            ${(d=a.especializado)!=null&&d.includes(e.name)?'<span class="tag especialista">Especialista</span>':""}
                                            ${(l=a.top)!=null&&l.includes(e.name)?'<span class="tag top">Top</span>':""}
                                        </div>
                                    </div>
                                    <div class="player-actions">
                                        <button class="action-icon-btn edit" onclick="adminPanel.editPlayer('${a.id}')" title="Editar">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                        </button>
                                        <button class="action-icon-btn delete" onclick="adminPanel.removeFromModality('${a.id}', '${e.name}')" title="Remover">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                        </button>
                                    </div>
                                </div>
                            `}).join(""):`
                                <div class="no-players-modality">
                                    <p>No hay jugadores en esta modalidad aún.</p>
                                    <p>Arrastra jugadores desde la lista de abajo para agregarlos.</p>
                                </div>
                            `}
                        </div>
                    </div>
                    
                    <div class="available-players-section">
                        <h4>Jugadores disponibles para agregar (${i.length})</h4>
                        <div class="search-players">
                            <input type="text" id="playerSearch" placeholder="BUSCAR JUGADOR..." onkeyup="adminPanel.filterAvailablePlayers(this.value)">
                        </div>
                        <div class="available-players-list" id="availablePlayersList">
                            ${i.map(a=>`
                                <div class="available-player-item draggable-available-player" data-player-id="${a.id}" draggable="true">
                                    <img src="https://mc-heads.net/avatar/${a.name}/64" alt="${a.name}" class="player-thumb">
                                    <div class="player-info">
                                        <span class="player-name">${a.name}</span>
                                        <span class="player-tier">Tier ${a.tier} • #${a.position}</span>
                                    </div>
                                    <div class="quick-add-actions">
                                        <button onclick="adminPanel.showAddToModalityDialog('${a.id}', '${e.name}')" class="quick-add-btn especialista" title="Agregar a modalidad">+ Agregar</button>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                </div>
                
                <div class="modal-footer">
                    <button onclick="this.closest('.manage-modal').remove()" class="cancel-btn">Cerrar</button>
                </div>
            </div>
        `,document.body.appendChild(s),setTimeout(()=>{this.setupModalityDragAndDrop(e.name)},100)}setupModalityDragAndDrop(t){const e=document.getElementById("modalityPlayersList"),o=document.getElementById("availablePlayersList"),i=document.querySelector(".admin-modal.show"),s=i==null?void 0:i.querySelector(".players-section");if(!e){console.warn("Modal not ready yet, skipping drag setup");return}const a=e.cloneNode(!0);e.parentNode.replaceChild(a,e);let n=null;if(o&&(n=o.cloneNode(!0),o.parentNode.replaceChild(n,o)),a.addEventListener("dragstart",r=>{const d=r.target.closest(".draggable-modality-player");d&&(d.classList.add("dragging"),r.dataTransfer.setData("text/plain",d.dataset.playerId),r.dataTransfer.setData("source","modality"),r.dataTransfer.effectAllowed="move")}),a.addEventListener("dragend",r=>{const d=r.target.closest(".draggable-modality-player");d&&(d.classList.remove("dragging"),a.classList.remove("drop-zone-active"),s&&s.classList.remove("drop-zone-active"))}),s&&(s.addEventListener("dragover",r=>{r.preventDefault(),r.stopPropagation(),r.dataTransfer.dropEffect="move",s.classList.contains("drop-zone-active")||(s.classList.add("drop-zone-active"),console.log(" DragOver en playersSection - zona activada"))}),s.addEventListener("dragenter",r=>{r.preventDefault(),r.stopPropagation()}),s.addEventListener("drop",r=>{console.log(" EVENTO DROP EN PLAYERS SECTION!"),r.preventDefault(),r.stopPropagation(),s.classList.remove("drop-zone-active");const d=r.dataTransfer.getData("text/plain"),l=r.dataTransfer.getData("source");if(console.log("Drop detectado en playersSection!"),console.log("- DraggedId:",d),console.log("- Source:",l),console.log("- Target:",r.target),console.log("- ModalityName:",t),!d){console.error(" No se pudo obtener el ID del jugador arrastrado");return}if(l==="modality"){const c=r.target.closest(".draggable-modality-player");c&&c.dataset.playerId!==d&&(console.log(" Iniciando reordenamiento:",d,"->",c.dataset.playerId),this.reorderModalityPlayers(d,c.dataset.playerId,t))}else if(l==="available"){console.log("EJECUTANDO AGREGAR JUGADOR desde disponibles:",d,"a modalidad:",t);try{this.showAddToModalityDialog(d,t),console.log(" showAddToModalityDialog ejecutado exitosamente")}catch(c){console.error(" Error ejecutando showAddToModalityDialog:",c)}}else console.warn(" Fuente de drag desconocida:",l)})),a.addEventListener("dragover",r=>{r.preventDefault(),r.stopPropagation(),r.dataTransfer.dropEffect="move",a.classList.contains("drop-zone-active")||(a.classList.add("drop-zone-active"),console.log(" DragOver en modalityList - zona activada"))}),a.addEventListener("dragenter",r=>{r.preventDefault(),r.stopPropagation()}),a.addEventListener("dragleave",r=>{a.contains(r.relatedTarget)||a.classList.remove("drop-zone-active")}),a.addEventListener("drop",r=>{console.log(" EVENTO DROP EJECUTADO!"),r.preventDefault(),r.stopPropagation(),a.classList.remove("drop-zone-active");const d=r.dataTransfer.getData("text/plain"),l=r.dataTransfer.getData("source");if(console.log(" Drop detectado en modalityList!"),console.log("- DraggedId:",d),console.log("- Source:",l),console.log("- Target:",r.target),console.log("- ModalityName:",t),!d){console.error(" No se pudo obtener el ID del jugador arrastrado");return}if(l==="modality"){const c=r.target.closest(".draggable-modality-player");c&&c.dataset.playerId!==d&&(console.log(" Iniciando reordenamiento:",d,"->",c.dataset.playerId),this.reorderModalityPlayers(d,c.dataset.playerId,t))}else if(l==="available"){console.log(" EJECUTANDO AGREGAR JUGADOR desde disponibles:",d,"a modalidad:",t);try{this.showAddToModalityDialog(d,t),console.log("showAddToModalityDialog ejecutado exitosamente")}catch(c){console.error(" Error ejecutando showAddToModalityDialog:",c)}}else console.warn(" Fuente de drag desconocida:",l)}),n?(console.log(" Configurando drag events para jugadores disponibles"),n.addEventListener("dragstart",r=>{const d=r.target.closest(".available-player-item");d?(console.log(" Drag iniciado desde disponibles:",d.dataset.playerId),d.classList.add("dragging"),r.dataTransfer.setData("text/plain",d.dataset.playerId),r.dataTransfer.setData("source","available"),r.dataTransfer.effectAllowed="copy"):console.warn(" No se encontró elemento draggable")}),n.addEventListener("dragend",r=>{const d=r.target.closest(".available-player-item");d&&d.classList.remove("dragging")})):console.warn(" No se encontró lista de jugadores disponibles"),i&&!i.querySelector(".drop-fallback-listener")){const d=document.createElement("div");d.className="drop-fallback-listener",d.style.position="absolute",d.style.top="0",d.style.left="0",d.style.width="100%",d.style.height="100%",d.style.pointerEvents="none",d.style.zIndex="1000",i.appendChild(d),i.addEventListener("drop",l=>{console.log(" FALLBACK Drop capturado en modal!");const c=l.dataTransfer.getData("text/plain");l.dataTransfer.getData("source")==="available"&&c&&(console.log(" Procesando drop fallback:",c),l.preventDefault(),l.stopPropagation(),this.showAddToModalityDialog(c,t))}),i.addEventListener("dragover",l=>{l.dataTransfer.getData("source")==="available"&&(l.preventDefault(),l.dataTransfer.dropEffect="copy")})}console.log(" Drag and drop configurado para modalidad:",t)}async refreshModalityView(t){const e=this.modalities.find(n=>n.slug===t);if(!e)return;const o=this.players.filter(n=>{var r,d;return((r=n.especializado)==null?void 0:r.includes(e.name))||((d=n.top)==null?void 0:d.includes(e.name))}).sort((n,r)=>{var g,u,b,p;const d={S:1,A:2,B:3,C:4,D:5},l=d[((g=n.modalityTiers)==null?void 0:g[e.name])||"D"],c=d[((u=r.modalityTiers)==null?void 0:u[e.name])||"D"];if(l!==c)return l-c;const m=((b=n.modalityPositions)==null?void 0:b[e.name])||n.position||999,f=((p=r.modalityPositions)==null?void 0:p[e.name])||r.position||999;return m-f}),i=this.players.filter(n=>{var r,d;return!((r=n.especializado)!=null&&r.includes(e.name))&&!((d=n.top)!=null&&d.includes(e.name))}).sort((n,r)=>n.position-r.position),s=document.getElementById("modalityPlayersList"),a=document.getElementById("availablePlayersList");s&&(s.innerHTML=o.length>0?o.map(n=>{var r,d,l,c;return`
                <div class="modality-player-item draggable-modality-player" data-player-id="${n.id}" draggable="true">
                    <div class="drag-handle">⋮⋮</div>
                    <img src="${n.imageUrl||n.image||"../players/vacio.png"}" alt="${n.name}" class="player-thumb">
                    <div class="player-details">
                        <div class="player-name">${n.name}</div>
                        <div class="player-tier">
                            Tier ${((r=n.modalityTiers)==null?void 0:r[e.name])||"N/A"} en ${e.name} • 
                            Pos #${((d=n.modalityPositions)==null?void 0:d[e.name])||"N/A"} | 
                            <small>Global: Tier ${n.tier} • Pos #${n.position}</small>
                        </div>
                        <div class="player-tags">
                            ${(l=n.especializado)!=null&&l.includes(e.name)?'<span class="tag especialista">Especialista</span>':""}
                            ${(c=n.top)!=null&&c.includes(e.name)?'<span class="tag top">Top</span>':""}
                        </div>
                    </div>
                    <div class="player-actions">
                        <button class="action-icon-btn edit" onclick="adminPanel.editPlayer('${n.id}')" title="Editar">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button class="action-icon-btn delete" onclick="adminPanel.removeFromModality('${n.id}', '${e.name}')" title="Remover">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                </div>
            `}).join(""):`
                <div class="no-players-modality">
                    <p>No hay jugadores en esta modalidad aún.</p>
                    <p>Arrastra jugadores desde la lista de abajo para agregarlos.</p>
                </div>
            `),a&&(a.innerHTML=i.map(n=>`
                <div class="available-player-item" data-player-id="${n.id}" draggable="true">
                    <img src="${n.imageUrl||n.image||"../players/vacio.png"}" alt="${n.name}" class="player-thumb">
                    <div class="player-info">
                        <div class="player-name">${n.name}</div>
                        <div class="player-tier">Tier ${n.tier} • #${n.position}</div>
                    </div>
                    <div class="player-quick-actions">
                        <button onclick="adminPanel.showAddToModalityDialog('${n.id}', '${e.name}')" class="quick-add-btn especialista" title="Agregar a modalidad">+ Agregar</button>
                    </div>
                </div>
            `).join(""),this.setupAvailablePlayersDrag(a,e.name)),this.setupModalityDragAndDrop(e.name),console.log("Vista de modalidad refrescada Y eventos reconfigurados")}setupAvailablePlayersDrag(t,e){t&&(console.log("Configurando drag events para jugadores disponibles actualizados"),t.addEventListener("dragstart",o=>{const i=o.target.closest(".available-player-item");i&&(console.log("Drag iniciado desde disponibles:",i.dataset.playerId),i.classList.add("dragging"),o.dataTransfer.setData("text/plain",i.dataset.playerId),o.dataTransfer.setData("source","available"),o.dataTransfer.effectAllowed="copy")}),t.addEventListener("dragend",o=>{const i=o.target.closest(".available-player-item");i&&i.classList.remove("dragging")}))}async reorderModalityPlayers(t,e,o){if(this.isReordering){console.log("Reordenamiento en progreso, ignorando...");return}this.isReordering=!0,console.log(` Reordenando en modalidad ${o}: ${t} -> ${e}`);try{const i=document.createElement("div");i.className="loading-overlay",i.innerHTML='<div class="loading-spinner"></div>',document.getElementById("modalityPlayersList").appendChild(i);let s=this.players.filter(l=>{var c,m;return((c=l.especializado)==null?void 0:c.includes(o))||((m=l.top)==null?void 0:m.includes(o))}).sort((l,c)=>{var g,u;const m=((g=l.modalityPositions)==null?void 0:g[o])||l.position||999,f=((u=c.modalityPositions)==null?void 0:u[o])||c.position||999;return m-f});const a=s.findIndex(l=>l.id===t),n=s.findIndex(l=>l.id===e);if(a===-1||n===-1)throw new Error("Jugador no encontrado en la modalidad");const r=s[a];s.splice(a,1),s.splice(n,0,r);for(let l=0;l<s.length;l++){const c=s[l],m=l+1,f=this.getTierByPosition(m);console.log(`Actualizando posición en ${o} para ${c.name}: pos ${c.modalityPosition||"N/A"} -> ${m}`);const g=c.modalityPositions||{},u=c.modalityTiers||{};if(g[o]!==m){g[o]=m,u[o]=f,await y.updatePlayer(c.id,{modalityPositions:g,modalityTiers:u}),console.log(`Actualizado en Firebase: ${c.name} - Pos modalidad: ${m}, Tier modalidad: ${f}`);const b=this.players.findIndex(p=>p.id===c.id);b!==-1&&(this.players[b].modalityPositions=g,this.players[b].modalityTiers=u,console.log(`Actualizado en array local: ${c.name}`))}else console.log(`⏭Sin cambios en modalidad para: ${c.name}`)}const d=this.modalities.find(l=>l.name===o);d?await this.refreshModalityView(d.slug):console.warn("No se encontró la modalidad para refrescar:",o),console.log("Reordenamiento completado")}catch(i){console.error(" Error al reordenar:",i),this.showErrorMessage("Error al reordenar jugadores: "+i.message)}finally{this.isReordering=!1;const i=document.querySelector("#modalityPlayersList .loading-overlay");i&&i.remove()}}showAddToModalityDialog(t,e){console.log("INICIANDO showAddToModalityDialog"),console.log("- PlayerId:",t),console.log("- ModalityName:",e);const o=this.players.find(a=>a.id===t);if(console.log("- Player encontrado:",o),!o){console.error(" Player no encontrado:",t);return}const i=document.createElement("div");i.className="add-dialog",i.style.cssText=`
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            z-index: 10000 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            background: rgba(0, 0, 0, 0.6) !important;
            backdrop-filter: blur(8px) !important;
        `,i.innerHTML=`
            <div class="dialog-overlay" onclick="this.parentElement.remove()"></div>
            <div class="dialog-content" style="
                position: relative !important;
                background: #ffffff !important;
                border-radius: 24px !important;
                padding: 0 !important;
                max-width: 420px !important;
                width: 90% !important;
                box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05), 0 16px 32px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.08) !important;
                overflow: hidden !important;
                animation: dialogSlideIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
            ">
                <div class="dialog-header" style="
                    padding: 32px 32px 24px !important;
                    text-align: center !important;
                    background: #000 !important;
                    color: white !important;
                    position: relative !important;
                ">
                    <img src="https://mc-heads.net/avatar/${o.name}/80" style="
                        width: 80px; height: 80px; border-radius: 16px; border: 3px solid #fff;
                        background: #333; margin-bottom: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                    ">
                    <h3 style="margin: 0 0 8px 0 !important; font-size: 1.375rem !important; font-weight: 700 !important; letter-spacing: -0.025em !important;">${o.name}</h3>
                    <div class="modality-name" style="font-size: 0.875rem !important; opacity: 0.7 !important; font-weight: 500 !important; text-transform: uppercase !important; letter-spacing: 0.5px !important;">Agregar a ${e}</div>
                </div>
                
                <div class="player-stats" style="
                    display: grid !important;
                    grid-template-columns: 1fr 1fr !important;
                    padding: 24px 32px !important;
                    background: #f8fafc !important;
                    border-bottom: 1px solid #e2e8f0 !important;
                ">
                    <div class="stat" style="text-align: center !important; padding: 16px 0 !important;">
                        <span class="label" style="display: block !important; font-size: 0.75rem !important; color: #64748b !important; margin-bottom: 8px !important; font-weight: 600 !important; text-transform: uppercase !important; letter-spacing: 0.5px !important;">Tier Global</span>
                        <span class="value" style="display: block !important; font-size: 1.5rem !important; font-weight: 800 !important; color: #1e293b !important;">${o.tier}</span>
                    </div>
                    <div class="stat" style="text-align: center !important; padding: 16px 0 !important;">
                        <span class="label" style="display: block !important; font-size: 0.75rem !important; color: #64748b !important; margin-bottom: 8px !important; font-weight: 600 !important; text-transform: uppercase !important; letter-spacing: 0.5px !important;">Posición</span>
                        <span class="value" style="display: block !important; font-size: 1.5rem !important; font-weight: 800 !important; color: #1e293b !important;">#${o.position}</span>
                    </div>
                </div>
                
                <div class="form-group" style="padding: 24px 32px !important; border-bottom: 1px solid #f1f5f9 !important;">
                    <label style="display: block !important; margin-bottom: 12px !important; font-size: 0.875rem !important; font-weight: 600 !important; color: #374151 !important; text-transform: uppercase !important; letter-spacing: 0.5px !important;">Tier en ${e}</label>
                    <select id="modalityTier" style="
                        width: 100% !important;
                        padding: 16px 20px !important;
                        border: 2px solid #e5e7eb !important;
                        border-radius: 12px !important;
                        font-size: 1rem !important;
                        font-weight: 500 !important;
                        background: #ffffff !important;
                        color: #1f2937 !important;
                        cursor: pointer !important;
                        appearance: none !important;
                        background-image: url('data:image/svg+xml,%3csvg xmlns=\\'http://www.w3.org/2000/svg\\' fill=\\'none\\' viewBox=\\'0 0 20 20\\'%3e%3cpath stroke=\\'%236b7280\\' stroke-linecap=\\'round\\' stroke-linejoin=\\'round\\' stroke-width=\\'1.5\\' d=\\'m6 8 4 4 4-4\\'/%3e%3c/svg%3e') !important;
                        background-position: right 16px center !important;
                        background-repeat: no-repeat !important;
                        background-size: 16px !important;
                        padding-right: 48px !important;
                    ">
                        <option value="S">S - God Tier</option>
                        <option value="A">A - Pro Tier</option>
                        <option value="B" selected>B - Good Tier</option>
                        <option value="C">C - Decent Tier</option>
                        <option value="D">D - Learning Tier</option>
                    </select>
                </div>
                
                <div class="form-group" style="padding: 24px 32px !important;">
                    <label style="display: block !important; margin-bottom: 12px !important; font-size: 0.875rem !important; font-weight: 600 !important; color: #374151 !important; text-transform: uppercase !important; letter-spacing: 0.5px !important;">Tipo de jugador</label>
                    <div class="radio-options" style="display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 16px !important; margin-top: 12px !important;">
                        <label class="radio-option" style="position: relative !important; display: block !important; cursor: pointer !important;">
                            <input type="radio" name="modalityType" value="especializado" checked style="position: absolute !important; opacity: 0 !important; pointer-events: none !important;">
                            <span style="
                                display: flex !important;
                                align-items: center !important;
                                justify-content: center !important;
                                padding: 20px 16px !important;
                                border: 2px solid #6366f1 !important;
                                border-radius: 12px !important;
                                font-size: 0.875rem !important;
                                font-weight: 600 !important;
                                color: #ffffff !important;
                                background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%) !important;
                                text-align: center !important;
                            ">Especialista</span>
                        </label>
                        <label class="radio-option" style="position: relative !important; display: block !important; cursor: pointer !important;">
                            <input type="radio" name="modalityType" value="top" style="position: absolute !important; opacity: 0 !important; pointer-events: none !important;">
                            <span style="
                                display: flex !important;
                                align-items: center !important;
                                justify-content: center !important;
                                padding: 20px 16px !important;
                                border: 2px solid #e5e7eb !important;
                                border-radius: 12px !important;
                                font-size: 0.875rem !important;
                                font-weight: 600 !important;
                                color: #6b7280 !important;
                                background: #ffffff !important;
                                text-align: center !important;
                            ">En Top</span>
                        </label>
                    </div>
                </div>
                
                <div class="dialog-buttons" style="display: flex !important; gap: 16px !important; padding: 24px 32px 32px !important; background: #f8fafc !important;">
                    <button class="btn btn-cancel" onclick="this.closest('.add-dialog').remove()" style="
                        flex: 1 !important;
                        padding: 16px 24px !important;
                        border: 2px solid #e5e7eb !important;
                        border-radius: 12px !important;
                        font-size: 0.875rem !important;
                        font-weight: 600 !important;
                        cursor: pointer !important;
                        text-transform: uppercase !important;
                        letter-spacing: 0.5px !important;
                        background: #ffffff !important;
                        color: #6b7280 !important;
                    ">Cancelar</button>
                    <button class="btn btn-primary" onclick="adminPanel.addToModalityWithTier('${t}', '${e}'); this.closest('.add-dialog').remove();" style="
                        flex: 1 !important;
                        padding: 16px 24px !important;
                        border: 2px solid transparent !important;
                        border-radius: 12px !important;
                        font-size: 0.875rem !important;
                        font-weight: 600 !important;
                        cursor: pointer !important;
                        text-transform: uppercase !important;
                        letter-spacing: 0.5px !important;
                        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%) !important;
                        color: #ffffff !important;
                    ">Agregar</button>
                </div>
            </div>
        `,console.log(" Dialog creado, agregando al body"),document.body.appendChild(i),console.log("Dialog agregado al DOM");const s=i.querySelectorAll(".radio-option");s.forEach(a=>{a.addEventListener("click",()=>{s.forEach(d=>{const l=d.querySelector("span"),c=d.querySelector("input");c.checked=!1,l.style.cssText=`
                        display: flex !important;
                        align-items: center !important;
                        justify-content: center !important;
                        padding: 20px 16px !important;
                        border: 2px solid #e5e7eb !important;
                        border-radius: 12px !important;
                        font-size: 0.875rem !important;
                        font-weight: 600 !important;
                        color: #6b7280 !important;
                        background: #ffffff !important;
                        text-align: center !important;
                        transition: all 0.2s ease !important;
                    `});const n=a.querySelector("span"),r=a.querySelector("input");r.checked=!0,n.style.cssText=`
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    padding: 20px 16px !important;
                    border: 2px solid #6366f1 !important;
                    border-radius: 12px !important;
                    font-size: 0.875rem !important;
                    font-weight: 600 !important;
                    color: #ffffff !important;
                    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%) !important;
                    text-align: center !important;
                    transform: translateY(-1px) !important;
                    box-shadow: 0 8px 25px rgba(99, 102, 241, 0.25) !important;
                `})}),setTimeout(()=>{i.style.opacity="1"},10)}filterAvailablePlayers(t){document.getElementById("availablePlayersList").querySelectorAll(".available-player-item").forEach(i=>{const a=i.querySelector(".player-name").textContent.toLowerCase().includes(t.toLowerCase());i.style.display=a?"flex":"none"})}showInfoMessage(t){const e=document.createElement("div");e.className="info-notification",e.innerHTML=`
            <div class="notification-content info">
                <div class="notification-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                </div>
                <div class="notification-text">${t}</div>
                <button onclick="this.parentElement.parentElement.remove()" class="notification-close">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
        `,document.body.appendChild(e),setTimeout(()=>{e.parentElement&&e.remove()},4e3)}async addToModalityWithTier(t,e){var o,i;try{const s=document.getElementById("modalityTier"),a=document.querySelector('input[name="modalityType"]:checked');if(!s||!a){console.error("No se encontraron los controles del dialog");return}const n=s.value,r=a.value,d=this.players.find(p=>p.id===t);if(!d){console.error("Jugador no encontrado:",t);return}console.log(`Agregando ${d.name} a ${e} como ${r} con tier ${n}`);const l={especializado:[...d.especializado||[]],top:[...d.top||[]],modalityTiers:{...d.modalityTiers||{}},modalityPositions:{...d.modalityPositions||{}}};if(r==="especializado"&&!l.especializado.includes(e))l.especializado.push(e);else if(r==="top"&&!l.top.includes(e))l.top.push(e);else{console.log("⏭Jugador ya está en esta modalidad con este tipo");return}l.modalityTiers[e]=n;const c=this.players.filter(p=>{var v,h;return(((v=p.especializado)==null?void 0:v.includes(e))||((h=p.top)==null?void 0:h.includes(e)))&&p.id!==t}),m={S:1,A:2,B:3,C:4,D:5};c.sort((p,v)=>{var E,P,T,I;const h=m[((E=p.modalityTiers)==null?void 0:E[e])||"D"],k=m[((P=v.modalityTiers)==null?void 0:P[e])||"D"];if(h!==k)return h-k;const D=((T=p.modalityPositions)==null?void 0:T[e])||999,$=((I=v.modalityPositions)==null?void 0:I[e])||999;return D-$});let f=1;for(let p=0;p<c.length;p++){const v=m[((o=c[p].modalityTiers)==null?void 0:o[e])||"D"];if(m[n]<=v){f=p+1;break}else f=p+2}l.modalityPositions[e]=f;const g=[];for(let p=0;p<c.length;p++){const v=((i=c[p].modalityPositions)==null?void 0:i[e])||p+1,h=p>=f-1?p+2:p+1;v!==h&&(c[p].modalityPositions=c[p].modalityPositions||{},c[p].modalityPositions[e]=h,g.push({id:c[p].id,modalityPositions:c[p].modalityPositions}))}await y.updatePlayer(t,l);for(const p of g)await y.updatePlayer(p.id,{modalityPositions:p.modalityPositions});const u=this.players.findIndex(p=>p.id===t);u!==-1&&(this.players[u].especializado=l.especializado,this.players[u].top=l.top,this.players[u].modalityTiers=l.modalityTiers,this.players[u].modalityPositions=l.modalityPositions);const b=this.modalities.find(p=>p.name===e);b&&await this.refreshModalityView(b.slug),console.log(`${d.name} agregado a ${e} como ${r} con tier ${n} en posición ${f}`)}catch(s){console.error(" Error agregando jugador a modalidad:",s),this.showErrorMessage("Error al agregar jugador: "+s.message)}}async addToModality(t,e,o){try{const i=this.players.find(r=>r.id===t);if(!i){console.error("Jugador no encontrado:",t);return}console.log(`Agregando ${i.name} a ${e} como ${o}`);const s={especializado:[...i.especializado||[]],top:[...i.top||[]]};if(o==="especializado"&&!s.especializado.includes(e))s.especializado.push(e);else if(o==="top"&&!s.top.includes(e))s.top.push(e);else{console.log("⏭Jugador ya está en esta modalidad con este tipo");return}await y.updatePlayer(t,s);const a=this.players.findIndex(r=>r.id===t);a!==-1&&(this.players[a].especializado=s.especializado,this.players[a].top=s.top);const n=this.modalities.find(r=>r.name===e);n&&await this.refreshModalityView(n.slug),console.log(` ${i.name} agregado a ${e} como ${o}`)}catch(i){console.error(" Error agregando jugador a modalidad:",i),this.showErrorMessage("Error al agregar jugador: "+i.message)}}async removeFromModality(t,e){var o;if(confirm(`¿Remover a este jugador de ${e}?`))try{const i=this.players.find(a=>a.id===t);if(!i)return;const s={especializado:(i.especializado||[]).filter(a=>a!==e),top:(i.top||[]).filter(a=>a!==e)};await y.updatePlayer(t,s),await this.loadData(),this.refreshPlayersDisplay(),(o=document.querySelector(".manage-modal"))==null||o.remove(),setTimeout(()=>{const a=this.modalities.find(n=>n.name===e);a&&this.manageModality(a.slug)},100),console.log(` ${i.name} removido de ${e}`)}catch(i){console.error("Error removiendo jugador de modalidad:",i)}}editModality(t){const e=this.modalities.find(i=>i.id===t);if(!e)return;const o=document.createElement("div");o.className="modal-overlay",o.innerHTML=`
      <div class="modal-content">
        <div class="modal-header">
          <h3>Editar Modalidad</h3>
          <button class="close-btn" onclick="this.closest('.modal-overlay').remove()">✕</button>
        </div>
        <form id="editModalityForm" class="create-form" style="border:none; padding: 30px;">
          <input type="hidden" id="editModId" value="${e.id}">
          
          <div class="form-group">
            <label for="editModName">Nombre:</label>
            <input type="text" id="editModName" value="${e.name}" required>
          </div>

          <div class="form-group">
            <label for="editModSlug">Slug:</label>
            <input type="text" id="editModSlug" value="${e.slug}" required>
          </div>

          <div class="form-group">
            <label for="editModIcon">URL Icono:</label>
            <input type="text" id="editModIcon" value="${e.icon||""}">
          </div>

          <div class="form-group">
            <label for="editModDesc">Descripción:</label>
            <textarea id="editModDesc">${e.description||""}</textarea>
          </div>

          <div class="form-group">
            <label class="checkbox-item">
              <input type="checkbox" id="editModFeatured" ${e.featured?"checked":""}>
              <span>Modalidad Destacada</span>
            </label>
          </div>

          <button type="submit" class="create-btn">Guardar Cambios</button>
        </form>
      </div>
    `,document.body.appendChild(o),this.setupEditModalityForm()}setupEditModalityForm(){const t=document.getElementById("editModalityForm");t&&(t.onsubmit=async e=>{e.preventDefault();const o=document.getElementById("editModId").value,i={name:document.getElementById("editModName").value.trim(),slug:document.getElementById("editModSlug").value.trim(),icon:document.getElementById("editModIcon").value.trim(),description:document.getElementById("editModDesc").value.trim(),featured:document.getElementById("editModFeatured").checked};await this.updateModality(o,i),t.closest(".modal-overlay").remove()})}async updateModality(t,e){this.showLoadingOverlay("Actualizando modalidad...");try{await x.updateModality(t,e),await this.loadData(),this.refreshModalitiesGrid(),this.showInfoMessage("Modalidad actualizada correctamente")}catch(o){console.error("Error actualizando modalidad:",o),alert("Error al actualizar modalidad")}finally{this.hideLoadingOverlay()}}refreshModalitiesGrid(){const t=document.querySelector(".modalities-grid");t&&(t.innerHTML=this.modalities.map(e=>this.renderModalityCard(e)).join(""))}}document.addEventListener("DOMContentLoaded",()=>{window.adminPanel=new L});
