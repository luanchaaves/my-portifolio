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
  const clickables = document.querySelectorAll('a, button, .tech-node, input, .project-showcase-item, .academic-card, .cert-card, .channel-card');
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
   5. Interactive Terminal Simulator (Alinhado ao Currículo Oficial)
   -------------------------------------------------------------------------- */
function initInteractiveTerminal() {
  const input = document.getElementById('termInput');
  const history = document.getElementById('termHistory');
  if (!input || !history) return;

  const commands = {
    help: 'Comandos disponíveis: <span style="color:var(--color-cyan)">projetos, curriculo, exp, formacao, cert, skills, contato, whoami, status, clear</span>',
    projetos: '<strong>Projetos Estratégicos:</strong><br>1. <strong>Sistema de Gestão & Contratos</strong> (RoboLed) — Local-First, SQLite, PDF Engine, TypeScript [<a href="https://github.com/luanchaaves/system-empresas" target="_blank" style="color:#00C8E0;">github.com/luanchaaves/system-empresas</a>]<br>2. <strong>Sistema Financeiro Inteligente</strong> — Full Stack, Next.js 14, React 18, Prisma ORM, PostgreSQL [<a href="https://github.com/luanchaaves/sistema-financeiro" target="_blank" style="color:#00C8E0;">github.com/luanchaaves/sistema-financeiro</a>]',
    whoami: '<strong>Luan Chaves</strong> — DevOps | Desenvolvedor | Cloud & Infraestrutura<br>Localização: São Bernardo do Campo, São Paulo, Brasil<br>Perfil: Esforçado, Criativo e Flexível (5 anos no mercado de TI)',
    curriculo: '<strong>Resumo Profissional:</strong><br>Profissional DevOps com sólida trajetória em infraestrutura tradicional, evoluindo para automações e hoje focado em confiabilidade, escalabilidade e eficiência operacional.<br>Amplo domínio de Linux, Bash, AWS, GCP, Docker, CI/CD, n8n, Python e JavaScript.',
    resume: '<strong>Resumo Profissional:</strong><br>Profissional DevOps com sólida trajetória em infraestrutura tradicional, evoluindo para automações e hoje focado em confiabilidade, escalabilidade e eficiência operacional.<br>Amplo domínio de Linux, Bash, AWS, GCP, Docker, CI/CD, n8n, Python e JavaScript.',
    exp: '<strong>Experiência Profissional (Histórico):</strong><br>1. <span style="color:var(--color-cyan)">Eletromidia</span> — DevOps (Mar 2026 – Presente)<br>2. <span style="color:var(--color-cyan)">Pravaler</span> — DevOps (Mai 2025 – Set 2025)<br>3. <span style="color:var(--color-cyan)">Loggi</span> — Analista de Infraestrutura de TI (Jun 2024 – Mai 2025)<br>4. <span style="color:var(--color-cyan)">Suporte Serviços de Segurança Ltda</span> — Analista de Infra & Segurança Eletrônica (Fev 2024 – Jun 2024)<br>5. <span style="color:var(--color-cyan)">Nilarts Comunicação Visual</span> — Assistente de Infraestrutura de TI (Fev 2021 – Fev 2023)',
    formacao: '<strong>Formação Acadêmica:</strong><br>• <span style="color:var(--color-purple-light)">FIAP</span>: CST Análise e Desenvolvimento de Sistemas (2025–2027) [Bolsa integral ENEM]<br>• <span style="color:var(--color-purple-light)">FATEC-SP</span>: Full-Stack Developer, Web Programming & Networking (2023)<br>• <span style="color:var(--color-purple-light)">Access International School</span>: Technical, Technical English (2023–2024)<br>• <span style="color:var(--color-purple-light)">ETEC</span>: Técnico em Logística (2023)<br>• <span style="color:var(--color-purple-light)">ETEC</span>: Técnico em Administração (2021–2023)',
    cert: '<strong>Certificações & Badges Oficiais:</strong><br>• Google Cloud Computing Foundations: Cloud Computing Fundamentals (1x GCP)<br>• AWS CloudFormation & Interface de Linha de Comando (ILC / CLI) (1x AWS)<br>• COPILOT PRO (Inteligência Artificial)<br>• Agile Management with Scrum<br>• Managing Database & Formação Engenharia de Software<br>• Credly: <a href="https://www.credly.com/users/luan-chaves.a0599d43" target="_blank" style="color:var(--color-cyan)">credly.com/users/luan-chaves.a0599d43</a>',
    skills: '<strong>Principais Competências:</strong><br>• Cloud & Infra: GCP, AWS, Azure, Linux Avançado, Bash Scripting<br>• Automação & IA: n8n, Evolution API, Zapier, Power Automate, Copilot Studio<br>• DevOps & CI/CD: Docker, Docker Compose, Git, GitHub Actions, Nginx<br>• Linguagens: Python, JavaScript, Node.js, AppleScript, HTML5/CSS3<br>• Observabilidade: Zabbix, Grafana, Telemetria<br>• Segurança & Redes: Fortinet, Cisco, Ubiquiti, MDM (Intune, JumpCloud, Jamf), CIS, NIST, LGPD',
    contato: '<strong>Canais de Contato:</strong><br>• E-mail: <a href="mailto:luanchaves1011@gmail.com" style="color:var(--color-cyan)">luanchaves1011@gmail.com</a><br>• LinkedIn: <a href="https://www.linkedin.com/in/luanchaves10/" target="_blank" style="color:var(--color-cyan)">linkedin.com/in/luanchaves10</a><br>• WhatsApp: <a href="https://wa.me/5511949109180" target="_blank" style="color:var(--color-cyan)">+55 (11) 94910-9180</a><br>• GitHub: <a href="https://github.com/luanchaaves" target="_blank" style="color:var(--color-cyan)">github.com/luanchaaves</a><br>• Credly: <a href="https://www.credly.com/users/luan-chaves.a0599d43" target="_blank" style="color:var(--color-cyan)">credly.com/users/luan-chaves.a0599d43</a>',
    status: '<span style="color:#10B981">✓ All Systems Operational</span> | Infraestrutura Cloud: GCP / AWS Ativas | Homologação: Porta 8088 Online',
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
      row.innerHTML = `<span style="color:var(--color-purple-light)">luan@devops-core:~$</span> <span style="color:#FFF">${cmd}</span>`;
      history.appendChild(row);

      const respRow = document.createElement('div');
      respRow.className = 'term-line';
      respRow.style.color = 'var(--text-muted)';
      respRow.style.marginBottom = '12px';

      if (commands[cmd]) {
        respRow.innerHTML = commands[cmd];
      } else {
        respRow.innerHTML = `Comando não reconhecido: '${cmd}'. Digite <span style="color:var(--color-cyan)">'help'</span> para a lista de comandos.`;
      }

      history.appendChild(respRow);
      history.scrollTop = history.scrollHeight;
    }
  });
}
