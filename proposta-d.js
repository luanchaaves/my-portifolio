/**
 * PROPOSTA D — CREATIVE ENGINEERING EXPERIENCE (REFINADA)
 * Interactivity, Motion & Responsive Touch Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initCursorSpotlight();
  initHeaderScroll();
  initOrbitCanvas();
  initTiltCards();
  initInteractiveTerminal();
});

/* --------------------------------------------------------------------------
   1. Interactive Cursor & Ambient Spotlight (Desktop only)
   -------------------------------------------------------------------------- */
function initCursorSpotlight() {
  if (window.innerWidth <= 1024) return;

  const spotlight = document.getElementById('cursorSpotlight');
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  
  if (!spotlight || !dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    spotlight.style.left = `${mouseX}px`;
    spotlight.style.top = `${mouseY}px`;

    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth lerp for ring follower
  function renderRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(renderRing);
  }
  renderRing();

  // Hover detection for interactive elements
  const clickables = document.querySelectorAll('a, button, .tech-node, input, .project-showcase-item');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('active'));
  });
}

/* --------------------------------------------------------------------------
   2. Header Scroll Effect
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById('mainHeader');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Interactive Orbit Canvas & Dynamic Bezier Cables (Desktop & Mobile Touch)
   -------------------------------------------------------------------------- */
function initOrbitCanvas() {
  const container = document.getElementById('orbitContainer');
  const svg = document.getElementById('bezierCanvas');
  const coreHub = document.getElementById('coreHub');
  const nodes = document.querySelectorAll('.tech-node');
  const inspDomain = document.getElementById('inspDomain');
  const inspTitle = document.getElementById('inspTitle');
  const inspDesc = document.getElementById('inspDesc');

  if (!container || !svg || !coreHub || !nodes.length) return;

  function updateCables(activeNode = null) {
    if (window.innerWidth <= 768) {
      svg.innerHTML = '';
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const coreRect = coreHub.getBoundingClientRect();

    const coreCenterX = (coreRect.left + coreRect.width / 2) - containerRect.left;
    const coreCenterY = (coreRect.top + coreRect.height / 2) - containerRect.top;

    let svgHtml = '';

    nodes.forEach(node => {
      const nodeRect = node.getBoundingClientRect();
      const nodeCenterX = (nodeRect.left + nodeRect.width / 2) - containerRect.left;
      const nodeCenterY = (nodeRect.top + nodeRect.height / 2) - containerRect.top;

      const isActive = activeNode === node;
      const strokeColor = isActive ? '#00C8E0' : 'rgba(123, 97, 232, 0.25)';
      const strokeWidth = isActive ? '2.5' : '1.2';
      const dashArray = isActive ? 'none' : '4 4';

      // Bezier curve calculation
      const cpX = (coreCenterX + nodeCenterX) / 2;
      const cpY = (coreCenterY + nodeCenterY) / 2 - 20;

      const pathData = `M ${coreCenterX} ${coreCenterY} Q ${cpX} ${cpY} ${nodeCenterX} ${nodeCenterY}`;

      svgHtml += `<path d="${pathData}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-dasharray="${dashArray}" style="transition: stroke 0.3s ease;" />`;
    });

    svg.innerHTML = svgHtml;
  }

  function selectNode(node) {
    nodes.forEach(n => n.classList.remove('active-node'));
    node.classList.add('active-node');
    
    const domain = node.getAttribute('data-domain');
    const title = node.querySelector('.node-name').textContent;
    const desc = node.getAttribute('data-desc');

    inspDomain.textContent = domain;
    inspTitle.textContent = title;
    inspDesc.textContent = desc;

    updateCables(node);
  }

  // Event Listeners for Nodes (Hover on Desktop, Tap on Mobile)
  nodes.forEach(node => {
    node.addEventListener('mouseenter', () => selectNode(node));
    node.addEventListener('click', () => selectNode(node));

    node.addEventListener('mouseleave', () => {
      if (window.innerWidth > 768) {
        node.classList.remove('active-node');
        updateCables(null);
      }
    });
  });

  window.addEventListener('resize', () => updateCables(null), { passive: true });
  setTimeout(() => updateCables(null), 300);
}

/* --------------------------------------------------------------------------
   4. 3D Tilt Effect on Case Studies (Desktop only)
   -------------------------------------------------------------------------- */
function initTiltCards() {
  if (window.innerWidth <= 1024) return;
  const cards = document.querySelectorAll('[data-tilt]');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3.5;
      const rotateY = ((x - centerX) / centerX) * 3.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Terminal Simulator
   -------------------------------------------------------------------------- */
function initInteractiveTerminal() {
  const input = document.getElementById('termInput');
  const history = document.getElementById('termHistory');
  if (!input || !history) return;

  const commands = {
    help: 'Comandos disponíveis: status, docker, stacks, projects, whoami, clear, contact',
    status: '<span style="color:#10B981">✓ All Systems Operational</span> | Cluster GCP: Active | Uptime: 99.98%',
    docker: 'CONTAINER ID   IMAGE                 STATUS         PORTS<br>a8f9c102       portfolio-luan:v2.6   Up 42 hours    0.0.0.0:8088->80/tcp<br>b3e10419       autodetail-erp:prod   Up 12 days     0.0.0.0:3000->3000/tcp',
    stacks: 'Google Cloud Platform (GCP), Kubernetes, Docker, Linux, CI/CD, Grafana, Zabbix, TypeScript, Node.js',
    projects: '1. AutoDetail ERP (Multi-tenant SaaS)<br>2. RoboLed Partner & Infra Hub<br>3. DevOps Home Lab & CI/CD Pipelines',
    whoami: 'Luan Chaves — DevOps Engineer & Software Developer (São Paulo, Brasil)',
    contact: 'Email: contato@luanchaves.com.br | GitHub: @luanchaaves | LinkedIn: /in/luan-chaves',
    clear: 'CLEAR_ACTION'
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = input.value.trim().toLowerCase();
      input.value = '';
      if (!cmd) return;

      if (cmd === 'clear') {
        history.innerHTML = '';
        return;
      }

      const row = document.createElement('div');
      row.className = 'term-line';
      row.innerHTML = `<span style="color:var(--color-purple-light)">luan@homelab:~$</span> <span style="color:#FFF">${cmd}</span>`;
      history.appendChild(row);

      const respRow = document.createElement('div');
      respRow.className = 'term-line';
      respRow.style.color = 'var(--text-muted)';
      respRow.style.marginBottom = '12px';

      if (commands[cmd]) {
        respRow.innerHTML = commands[cmd];
      } else {
        respRow.innerHTML = `Comando não reconhecido: '${cmd}'. Digite <span style="color:var(--color-cyan)">'help'</span> para auxílio.`;
      }

      history.appendChild(respRow);
      history.scrollTop = history.scrollHeight;
    }
  });
}
