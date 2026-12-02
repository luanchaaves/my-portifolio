/**
 * LUAN CHAVES — DEVOPS & SOFTWARE ENGINEERING PORTFOLIO
 * Core Application Engine & Motion Design 2.0
 * Version: 2.2.0 (High-Tech & Quality Gate Edition)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. READING PROGRESS BAR
  // =========================================================================
  const progressBar = document.getElementById('reading-progress');
  window.addEventListener('scroll', () => {
    if (!progressBar) return;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${progress}%`;
    }
  }, { passive: true });

  // =========================================================================
  // 2. MOBILE NAVIGATION DRAWER & OVERLAY
  // =========================================================================
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const drawerClose = document.getElementById('drawer-close-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const overlayMenu = document.getElementById('overlay-menu');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (mobileDrawer && overlayMenu) {
      mobileDrawer.classList.add('active');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      overlayMenu.classList.add('active');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (mobileDrawer && overlayMenu) {
      mobileDrawer.classList.remove('active');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      overlayMenu.classList.remove('active');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (overlayMenu) overlayMenu.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  // =========================================================================
  // 3. NAVBAR SCROLL TRACKING & ACTIVE LINK HIGHLIGHT
  // =========================================================================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.25 });

  sections.forEach(sec => sectionObserver.observe(sec));

  // =========================================================================
  // 4. HERO SECTION MOUSE PARALLAX (Cinematic Depth)
  // =========================================================================
  const heroCard = document.getElementById('hero-interactive-card');
  const portraitImg = document.getElementById('hero-portrait-img');
  const floatingCards = document.querySelectorAll('.floating-telemetry-card');

  if (heroCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroCard.addEventListener('mousemove', (e) => {
      const rect = heroCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (portraitImg) {
        portraitImg.style.transform = `translate(${x * 12}px, ${y * 12}px) scale(1.02)`;
      }
      floatingCards.forEach((card, idx) => {
        const factor = (idx + 1) * 8;
        card.style.transform = `translate(${-x * factor}px, ${-y * factor}px)`;
      });
    });

    heroCard.addEventListener('mouseleave', () => {
      if (portraitImg) portraitImg.style.transform = 'translate(0, 0) scale(1)';
      floatingCards.forEach(card => card.style.transform = 'translate(0, 0)');
    });
  }

  // =========================================================================
  // 5. SKILLS CATEGORY FILTERING
  // =========================================================================
  const skillTabs = document.querySelectorAll('.skill-tab-btn');
  const skillBlocks = document.querySelectorAll('.skill-category-block');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetCategory = tab.getAttribute('data-category');
      skillBlocks.forEach(block => {
        if (targetCategory === 'all' || block.getAttribute('data-category') === targetCategory) {
          block.style.display = 'block';
          block.style.opacity = '1';
        } else {
          block.style.display = 'none';
          block.style.opacity = '0';
        }
      });
    });
  });

  // =========================================================================
  // 6. AI ENGINEERING TEAM INTERACTIVE DIAGRAM INSPECTOR
  // =========================================================================
  const agentNodes = document.querySelectorAll('.agent-node-card');
  const inspectorBadge = document.getElementById('inspector-badge');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorGate = document.getElementById('inspector-gate');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorList = document.getElementById('inspector-list');

  const agentData = {
    ceo: {
      badge: 'ORCHESTRATION LAYER',
      title: 'CEO & Lead Architect',
      gate: 'Architectural Approval',
      desc: 'Responsável pelo alinhamento executivo, análise de requisitos, decomposição de tarefas, definição do design system e aprovação final de entregas técnicas.',
      items: [
        'Delegação automática via invoke_subagent para especialistas dedicados.',
        'Revisão cruzada de entregáveis antes do merge ou homologação.',
        'Garantia estrita de zero alterações destrutivas sem aprovação explícita.'
      ]
    },
    dev: {
      badge: 'FRONTEND & DESIGN LAYER',
      title: 'Development Agent (UI/UX & Motion)',
      gate: 'Visual Quality & Accessibility 95+',
      desc: 'Desenvolvimento de componentes acessíveis, implementação do sistema visual Midnight Obsidian, integração de tipografia editorial e Motion Design 2.0.',
      items: [
        'Componentização semântica e responsiva (HTML5, CSS Grid, Flexbox).',
        'Animações com microinterações magnéticas e respeito a prefers-reduced-motion.',
        'Refinamento editorial da apresentação de projetos e fotografia integrada.'
      ]
    },
    devops: {
      badge: 'AUTOMATION & BUILD LAYER',
      title: 'DevOps Agent',
      gate: 'E2E Test Suite 100% Passed',
      desc: 'Gerenciamento de esteiras CI/CD no GitHub Actions, automação de builds Docker multi-stage, execução de testes automatizados e controle de releases.',
      items: [
        'Criação e execução de suítes de testes E2E com Playwright.',
        'Containerização com Dockerfile enxuto e healthchecks integrados.',
        'Versionamento seguro e isolamento em branch de homologação.'
      ]
    },
    cloud: {
      badge: 'CLOUD ARCHITECTURE LAYER',
      title: 'Cloud Agent',
      gate: 'Zero Single Point of Failure',
      desc: 'Arquitetura de nuvem em GCP, Microsoft Azure e AWS, estratégias de CDN, cache perimetral e otimização de entrega de assets estáticos.',
      items: [
        'Roteamento e distribuição global com Cloudflare Edge.',
        'Políticas de caching, compactação de assets e HTTP/2 delivery.',
        'Dimensionamento de recursos multi-cloud com custo-benefício comprovado.'
      ]
    },
    security: {
      badge: 'SECURITY & GOVERNANCE LAYER',
      title: 'Security Agent',
      gate: 'Zero Vulnerabilities & Safe CLI',
      desc: 'Auditoria de segurança de código, validação de Content Security Policy (CSP), sanitização contra XSS no terminal CLI e conformidade de dados.',
      items: [
        'Sanitização estrita de entradas no terminal integrado com escapeHtml.',
        'Zero exposição de segredos, credenciais ou portas privadas.',
        'Configuração de cabeçalhos de segurança (HSTS, X-Frame-Options, CSP).'
      ]
    },
    infra: {
      badge: 'INFRASTRUCTURE & RESILIENCE LAYER',
      title: 'Infrastructure Agent',
      gate: 'Automated Rollback & Staging Isolation',
      desc: 'Administração de clusters Proxmox VE, máquinas virtuais Linux Debian/Ubuntu, Cloudflare Zero-Trust Tunnels e estratégias de rollback.',
      items: [
        'Homologação em porta dedicada isolada sem impacto na produção.',
        'Túneis seguros sem necessidade de portas NAT abertas na borda.',
        'Plano formal de implantação, rollback e monitoramento de saúde.'
      ]
    }
  };

  agentNodes.forEach(node => {
    node.addEventListener('click', () => {
      agentNodes.forEach(n => {
        n.classList.remove('active');
        const dot = n.querySelector('.agent-status-dot');
        if (dot) dot.remove();
      });
      node.classList.add('active');
      const dot = document.createElement('span');
      dot.className = 'agent-status-dot';
      node.appendChild(dot);

      const agentKey = node.getAttribute('data-agent');
      const info = agentData[agentKey];
      if (info && inspectorTitle) {
        inspectorBadge.textContent = info.badge;
        inspectorTitle.textContent = info.title;
        inspectorGate.textContent = info.gate;
        inspectorDesc.textContent = info.desc;
        inspectorList.innerHTML = '';
        info.items.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          inspectorList.appendChild(li);
        });
      }
    });
  });

  // =========================================================================
  // 7. DEVOPS CI/CD PIPELINE SIMULATOR 2.0
  // =========================================================================
  const btnPlay = document.getElementById('btn-pipeline-play');
  const btnPause = document.getElementById('btn-pipeline-pause');
  const btnReset = document.getElementById('btn-pipeline-reset');
  const statusBadge = document.getElementById('pipeline-status-text');
  const stageNodes = document.querySelectorAll('.pipeline-stage-node');
  const logOutput = document.getElementById('pipeline-log-output');
  const stepBadge = document.getElementById('step-badge');
  const stepTitle = document.getElementById('step-title');
  const stepDesc = document.getElementById('step-desc');
  const stepTools = document.getElementById('step-tools');

  const stageDescriptions = [
    { num: '01', title: 'Git Commit & Push', tools: 'Git · GitHub · GPG Keys', desc: 'O desenvolvedor submete um commit com alterações assinadas para o branch de desenvolvimento, acionando o webhook do repositório remoto.' },
    { num: '02', title: 'Actions Trigger & Runner', tools: 'GitHub Actions · Ubuntu Runner', desc: 'O runner oficial do GitHub Actions é inicializado em ambiente Linux isolado com checkout do código-fonte e injeção de secrets criptografadas.' },
    { num: '03', title: 'Build Application & Dependencies', tools: 'Node.js 20 · npm ci · Next.js', desc: 'Instalação determinística de dependências e compilação do bundle estático e server-side com minificação e árvore de dependências limpa.' },
    { num: '04', title: 'Playwright Automated E2E Tests', tools: 'Playwright · Chromium · Webkit', desc: 'Execução de 17 testes ponta a ponta (E2E), testes de regressão visual, validação de fluxos de login, multi-tenant e responsividade.' },
    { num: '05', title: 'Quality Gate & Security Scan', tools: 'ESLint · SonarQube · Trivy', desc: 'Análise estática de código (SAST), verificação de vulnerabilidades em pacotes npm (CVEs) e auditoria de qualidade semântica.' },
    { num: '06', title: 'Docker Build (Multi-Stage)', tools: 'Docker Engine · Alpine Linux', desc: 'Construção da imagem Docker utilizando multi-stage build para redução de tamanho para < 85MB com permissões não-root (unprivileged user).' },
    { num: '07', title: 'Push to Container Registry', tools: 'GitHub Container Registry (GHCR)', desc: 'Envio seguro da imagem versionada com tag SHA do commit e assinatura criptográfica de imagem com Cosign.' },
    { num: '08', title: 'Deploy to Staging Environment', tools: 'Proxmox VE · Docker Compose · Nginx', desc: 'Atualização do container no cluster de homologação com zero-downtime rolling update e isolamento de rede.' },
    { num: '09', title: 'Healthcheck Verification', tools: 'cURL · HTTP 200 Probe · Proxmox', desc: 'Execução de sondas de inicialização (liveness & readiness probes) confirmando retorno HTTP 200 OK no endpoint de saúde.' },
    { num: '10', title: 'Observability & Telemetry Active', tools: 'Zabbix Agent · Grafana Alerting', desc: 'Coleta instantânea de métricas de CPU, latência e memória com dashboards no Grafana atualizados em tempo real.' }
  ];

  let currentStep = 0;
  let isRunning = false;
  let timerId = null;

  function appendLog(text, type = 'info') {
    if (!logOutput) return;
    const now = new Date().toTimeString().split(' ')[0];
    const row = document.createElement('div');
    row.className = `log-row ${type}`;
    row.textContent = `[${now}] ${text}`;
    logOutput.appendChild(row);
    logOutput.scrollTop = logOutput.scrollHeight;
  }

  function selectStage(index) {
    if (index < 0 || index >= stageDescriptions.length) return;
    const data = stageDescriptions[index];
    if (stepBadge) stepBadge.textContent = `ETAPA ${data.num} / 10`;
    if (stepTitle) stepTitle.textContent = data.title;
    if (stepTools) stepTools.textContent = data.tools;
    if (stepDesc) stepDesc.textContent = data.desc;

    stageNodes.forEach((node, idx) => {
      if (idx === index) {
        node.classList.add('active-step');
      } else {
        node.classList.remove('active-step');
      }
    });
  }

  function runNextStep() {
    if (!isRunning) return;

    if (currentStep < stageNodes.length) {
      const node = stageNodes[currentStep];
      node.classList.remove('active-step');
      node.classList.add('running-step');

      const data = stageDescriptions[currentStep];
      selectStage(currentStep);
      appendLog(`Iniciando Etapa ${data.num}: ${data.title}...`, 'info');
      if (statusBadge) statusBadge.textContent = `Executando: Etapa ${data.num} (${data.title})`;

      timerId = setTimeout(() => {
        if (!isRunning) return;
        node.classList.remove('running-step');
        node.classList.add('completed-step');
        appendLog(`✔ Etapa ${data.num} (${data.title}) concluída com sucesso.`, 'success');

        currentStep++;
        if (currentStep < stageNodes.length) {
          runNextStep();
        } else {
          // All done
          isRunning = false;
          if (btnPlay) { btnPlay.disabled = false; btnPlay.innerHTML = '<i class="bi bi-play-fill"></i> Executar Novamente'; }
          if (btnPause) btnPause.disabled = true;
          if (statusBadge) {
            statusBadge.textContent = '✔ Pipeline 100% Concluído com Sucesso!';
            statusBadge.style.color = 'var(--color-green)';
            statusBadge.style.borderColor = 'rgba(16, 185, 129, 0.4)';
          }
          appendLog('🚀 [SUCESSO] Implantação e observabilidade ativas. Telemetria operando.', 'success');
        }
      }, 1200);
    }
  }

  if (btnPlay) {
    btnPlay.addEventListener('click', () => {
      if (currentStep >= stageNodes.length) {
        resetPipeline();
      }
      isRunning = true;
      btnPlay.disabled = true;
      if (btnPause) btnPause.disabled = false;
      appendLog('▶ Iniciando execução simulada da esteira CI/CD...', 'info');
      runNextStep();
    });
  }

  if (btnPause) {
    btnPause.addEventListener('click', () => {
      isRunning = false;
      clearTimeout(timerId);
      if (btnPlay) { btnPlay.disabled = false; btnPlay.innerHTML = '<i class="bi bi-play-fill"></i> Retomar'; }
      btnPause.disabled = true;
      if (statusBadge) statusBadge.textContent = '⏸ Pipeline Pausado';
      appendLog('⏸ Execução pausada pelo usuário.', 'warn');
    });
  }

  function resetPipeline() {
    isRunning = false;
    clearTimeout(timerId);
    currentStep = 0;
    stageNodes.forEach(n => {
      n.classList.remove('running-step', 'completed-step', 'active-step');
    });
    if (stageNodes[0]) stageNodes[0].classList.add('active-step');
    selectStage(0);
    if (btnPlay) { btnPlay.disabled = false; btnPlay.innerHTML = '<i class="bi bi-play-fill"></i> Executar Simulação'; }
    if (btnPause) btnPause.disabled = true;
    if (statusBadge) {
      statusBadge.textContent = 'Pronto para Iniciar';
      statusBadge.style.color = '';
      statusBadge.style.borderColor = '';
    }
    if (logOutput) {
      logOutput.innerHTML = '<div class="log-row dim">[SYSTEM] Pipeline simulator reiniciado. Pronto.</div>';
    }
  }

  if (btnReset) btnReset.addEventListener('click', resetPipeline);

  stageNodes.forEach((node, idx) => {
    node.addEventListener('click', () => {
      selectStage(idx);
    });
  });

  // =========================================================================
  // 8. INTERACTIVE TERMINAL CONSOLE CLI 2.0 (XSS Safe & Rich Commands)
  // =========================================================================
  const termInput = document.getElementById('term-input');
  const termOutput = document.getElementById('term-output');
  const quickCmdBtns = document.querySelectorAll('.quick-cmd-btn');

  const commandHistory = [];
  let historyIndex = -1;

  const terminalCommands = {
    help: () => `Comandos disponíveis:
  whoami        - Exibe o perfil profissional e resumo de qualificações
  skills        - Lista o ecossistema tecnológico e principais stacks
  projects      - Apresenta os cases de engenharia e projetos estratégicos
  experience    - Exibe o histórico de empresas e trajetória profissional
  architecture  - Mostra os componentes da arquitetura multiagente AI Team
  homolog       - Informações sobre o ambiente de staging e virtualização
  contact       - Exibe e-mail, WhatsApp, LinkedIn e GitHub oficiais
  clear         - Limpa o histórico de exibição do terminal`,
    
    whoami: () => `[LUAN CHAVES]
Cargo Atual:   DevOps Engineer na Eletromidia
Formação:      Análise e Desenvolvimento de Sistemas (FIAP)
Especialidade: Cloud Architecture (GCP, Azure, AWS), CI/CD, Observability & Linux
Localização:   São Paulo, SP - Brasil (Remoto / Híbrido)`,

    skills: () => `[ECOSSISTEMA TECNOLÓGICO]
• Cloud:         Google Cloud (GCP), Microsoft Azure, AWS
• Containers:    Docker, Docker Compose, Kubernetes Pods
• CI/CD:         GitHub Actions, n8n Workflows, Shell Scripting
• Observability: Zabbix Server, Grafana Analytics, SNMP Protocol
• Security:      Fortinet FortiGate, Zero-Trust Tunnels, SSL VPN, Cisco
• Dev & Stack:   React 19, Next.js 14, Node.js, NestJS, TypeScript, PostgreSQL, Playwright`,

    projects: () => `[CASES DE ENGENHARIA & PROJETOS]
1. AutoDetail ERP Studio Edition - ERP Multi-tenant com 17/17 testes E2E aprovados (Staging)
2. RoboLed Partner Management   - Ecossistema empresarial integrado & portal de leads
3. AI Engineering Team Engine   - Orquestração autônoma multiagente para DevOps
4. DevOps Home Lab Cluster      - Proxmox VE, Docker Stacks & Cloudflare Zero-Trust
5. FOG Project Deployment       - Automação PXE (~1h para ~5min por máquina)
6. Zabbix & Grafana Telemetry   - Observabilidade 24/7 com telemetria SNMP`,

    experience: () => `[TRAJETÓRIA PROFISSIONAL]
• Eletromidia (Mar 2026 - Presente): DevOps Engineer (GCP, Docker, Actions, n8n, Linux)
• Pravaler (Mai 2025 - Set 2025):     DevOps & Automação (Azure, GCP, Zapier, Fortinet)
• Loggi (Jun 2024 - Mai 2025):        Analista de Infraestrutura (Zabbix, Grafana, VMware, Cisco)`,

    architecture: () => `[AI ENGINEERING TEAM — ARQUITETURA MULTIAGENTE]
• CEO / Orchestrator:       Direção criativa, decomposição de tarefas e aprovação
• Development Agent:        Frontend, React 19, UI/UX e Motion Design 2.0
• DevOps Agent:             CI/CD, Docker multi-stage, Playwright E2E Quality Gates
• Cloud Agent:              GCP/Azure/AWS, CDN e estratégias de entrega
• Security Agent:           CSP, sanitização XSS, secrets e compliance
• Infrastructure Agent:     Proxmox VE, Linux SysAdmin, Cloudflare Tunnels e Rollback`,

    homolog: () => `[AMBIENTE DE HOMOLOGAÇÃO & LAB]
• Hipervisor:    Proxmox VE (KVM / LXC)
• Borda & Rede:  Cloudflare Zero-Trust Tunnels (Sem exposição de portas públicas)
• Contêineres:   Docker Stacks com redes isoladas (frontend, backend, db)
• Status:        Homologação operacional em porta isolada com healthcheck ativo`,

    contact: () => `[CANAIS DIRETOS DE CONTATO]
• E-mail:    contato@luanchaves.com.br
• WhatsApp:  +55 (11) 99347-8952 (https://wa.me/5511993478952)
• LinkedIn:  https://www.linkedin.com/in/luanchaves10/
• GitHub:    https://github.com/luanchaaves`
  };

  function sanitize(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
  }

  function executeCommand(cmdRaw) {
    const cmd = cmdRaw.trim().toLowerCase();
    if (!cmd) return;

    commandHistory.push(cmdRaw);
    historyIndex = commandHistory.length;

    // Echo input
    const entry = document.createElement('div');
    entry.className = 'term-cmd-entry';
    entry.innerHTML = `<span class="term-cmd-prompt">luan@devops:~$</span> <span>${sanitize(cmdRaw)}</span>`;
    termOutput.appendChild(entry);

    if (cmd === 'clear') {
      termOutput.innerHTML = '';
      return;
    }

    const handler = terminalCommands[cmd];
    const responseBox = document.createElement('div');
    responseBox.className = 'term-cmd-output';

    if (handler) {
      responseBox.textContent = handler();
    } else {
      responseBox.textContent = `Comando não reconhecido: "${cmd}". Digite 'help' para listar os comandos disponíveis.`;
      responseBox.style.color = 'var(--color-danger)';
    }

    termOutput.appendChild(responseBox);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  if (termInput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = termInput.value;
        termInput.value = '';
        executeCommand(val);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
          historyIndex--;
          termInput.value = commandHistory[historyIndex] || '';
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
          historyIndex++;
          termInput.value = commandHistory[historyIndex] || '';
        } else {
          historyIndex = commandHistory.length;
          termInput.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const cur = termInput.value.trim().toLowerCase();
        if (cur) {
          const match = Object.keys(terminalCommands).find(c => c.startsWith(cur));
          if (match) termInput.value = match;
        }
      }
    });
  }

  quickCmdBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (termInput) termInput.value = '';
      executeCommand(cmd);
    });
  });

  // =========================================================================
  // 9. CONTACT FORM VALIDATION & DIRECT DISPATCH FALLBACK
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const feedbackBox = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        document.getElementById('err-name').style.display = 'block';
        nameInput.style.borderColor = 'var(--color-danger)';
        isValid = false;
      } else {
        document.getElementById('err-name').style.display = 'none';
        nameInput.style.borderColor = '';
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        document.getElementById('err-email').style.display = 'block';
        emailInput.style.borderColor = 'var(--color-danger)';
        isValid = false;
      } else {
        document.getElementById('err-email').style.display = 'none';
        emailInput.style.borderColor = '';
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        document.getElementById('err-message').style.display = 'block';
        messageInput.style.borderColor = 'var(--color-danger)';
        isValid = false;
      } else {
        document.getElementById('err-message').style.display = 'none';
        messageInput.style.borderColor = '';
      }

      if (!isValid) return;

      // Display clean success feedback and trigger direct email client as genuine fallback
      if (feedbackBox) {
        feedbackBox.className = 'form-feedback-box success';
        feedbackBox.style.display = 'block';
        feedbackBox.innerHTML = '<strong>✔ Mensagem validada com sucesso!</strong><br>Abrindo seu cliente de e-mail padrão para envio seguro direto a <em>contato@luanchaves.com.br</em>...';
      }

      const subject = encodeURIComponent(`[${subjectInput ? subjectInput.value : 'Contato'}] Mensagem de ${nameInput.value.trim()}`);
      const body = encodeURIComponent(`Nome: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMensagem:\n${messageInput.value.trim()}`);

      setTimeout(() => {
        window.location.href = `mailto:contato@luanchaves.com.br?subject=${subject}&body=${body}`;
      }, 1000);
    });
  }

  // =========================================================================
  // 10. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // =========================================================================
  // 11. MAGNETIC BUTTON MICRO-INTERACTIONS
  // =========================================================================
  const magneticButtons = document.querySelectorAll('.magnetic-btn');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    magneticButtons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // =========================================================================
  // 12. BACK TO TOP SMOOTH SCROLL
  // =========================================================================
  const backToTopBtn = document.getElementById('btn-back-to-top');
  window.addEventListener('scroll', () => {
    if (backToTopBtn) {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
