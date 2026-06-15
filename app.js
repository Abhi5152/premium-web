// --- Theme, Scroll, and Navigation Highlighting ---
window.addEventListener('scroll', () => {
  const header = document.getElementById('main-header');
  if (header) {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});

// Highlight active navigation link based on current filename
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  const page = path.split("/").pop();
  const hash = window.location.hash;

  // Clear defaults
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

  if (page === 'solutions.html') {
    const activeEl = document.getElementById('nav-solutions');
    if (activeEl) activeEl.classList.add('active');
  } else if (page === 'pricing.html') {
    const activeEl = document.getElementById('nav-pricing');
    if (activeEl) activeEl.classList.add('active');
  } else if (page === 'resources.html') {
    const activeEl = document.getElementById('nav-resources');
    if (activeEl) activeEl.classList.add('active');
  } else {
    // Index.html or directory root
    if (hash === '#demo-section') {
      const activeEl = document.getElementById('nav-demo');
      if (activeEl) activeEl.classList.add('active');
    } else {
      const activeEl = document.getElementById('nav-home');
      if (activeEl) activeEl.classList.add('active');
    }
  }
});

// Mobile Menu Navigation Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinksContainer = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinksContainer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isFlex = navLinksContainer.style.display === 'flex';
    navLinksContainer.style.display = isFlex ? 'none' : 'flex';
    if (!isFlex) {
      navLinksContainer.style.flexDirection = 'column';
      navLinksContainer.style.position = 'absolute';
      navLinksContainer.style.top = '80px';
      navLinksContainer.style.left = '0';
      navLinksContainer.style.width = '100%';
      navLinksContainer.style.background = 'rgba(255, 255, 255, 0.98)';
      navLinksContainer.style.padding = '20px';
      navLinksContainer.style.borderBottom = '1px solid rgba(0,0,0,0.06)';
      navLinksContainer.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.05)';
    }
  });
}

// --- Unified Scroll Reveal Animation (IntersectionObserver) ---
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.08
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Run animation once
      }
    });
  }, observerOptions);

  reveals.forEach(el => observer.observe(el));
});

// --- FAQ Accordion Toggles ---
document.addEventListener('DOMContentLoaded', () => {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all open FAQs
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
      
      // Open current if it wasn't already active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
});

// --- Animated Network Particle Canvas ---
const canvas = document.getElementById('network-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  const particleCount = 55;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 2 + 1.5;
      this.color = Math.random() > 0.5 ? 'rgba(37, 99, 235, 0.45)' : 'rgba(14, 165, 233, 0.35)';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(37, 99, 235, ${0.12 * (1 - dist / 115)})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

// --- Interactive Workflow Builder Presets & Simulation ---
const workflowPresets = {
  inbound: {
    node1: { title: "Inbound Lead Email", icon: "fa-envelope", color: "#f59e0b", status: "Trigger Ready" },
    node2: { title: "Nexus Classifier AI", icon: "fa-microchip", color: "#b595ff", status: "Classifier Standby" },
    node3: { title: "HubSpot CRM Sync", icon: "fa-hubspot", color: "#ff7a59", status: "API Ready" },
    logs: [
      "[Trigger] Mailbox listener detected incoming lead message from: domain_manager@enterprise.com.",
      "[Agent] Launching Nexus AI classifier instance. Parsing email body for intent and budget tokens...",
      "[Agent] Analysis complete: Intent identified as 'Enterprise Platform Upgrade'. Budget tier detected as 'High Budget'. Sentiment score: 0.94.",
      "[Integration] Initializing sync protocols to HubSpot CRM. Authenticating connection channel...",
      "[Integration] SSO validation success. Injecting contacts dataset matching lead 'Domain Manager'.",
      "[System] Workflow loop completed. Target database updated, notification dispatched. Elapsed: 234ms."
    ]
  },
  support: {
    node1: { title: "New Support Ticket", icon: "fa-ticket", color: "#f59e0b", status: "Trigger Ready" },
    node2: { title: "Semantic Search Agent", icon: "fa-brain", color: "#b595ff", status: "Embedding Standby" },
    node3: { title: "Slack Channel Alert", icon: "fa-slack", color: "#4a154b", status: "Webhook Ready" },
    logs: [
      "[Trigger] Web portal received severity-1 customer issue payload: 'SSO configuration failure'.",
      "[Agent] Computing embedding weights. Fetching semantic knowledge documents matching SAML handshake...",
      "[Agent] Identified match: 'Config-Guide-v4_SAML.pdf' (94.8% match confidence). Drafted automated response.",
      "[Integration] Opening Slack Webhook channel payload: #dev-operations-alert.",
      "[Integration] Message posted: 'Alert! Sev-1 ticket auto-assigned with draft solutions. SLA remaining: 45m.'",
      "[System] Automation completed. Ticket status updated, operations alert dispatched. Elapsed: 189ms."
    ]
  },
  billing: {
    node1: { title: "Invoice Received", icon: "fa-file-invoice-dollar", color: "#f59e0b", status: "Trigger Ready" },
    node2: { title: "Anomaly Audit AI", icon: "fa-magnifying-glass-dollar", color: "#b595ff", status: "Audit Standby" },
    node3: { title: "Manager Approval Sync", icon: "fa-user-shield", color: "#00f5f5", status: "Pending Route" },
    logs: [
      "[Trigger] Financial webhook received raw PDF invoice metadata from external contractor.",
      "[Agent] OCR scan extraction succeeded. Compiling invoice totals. Comparing line items to purchase orders...",
      "[Agent] Flagged item: 'Server infrastructure charge' exceeds variance limits by $4,200 (+18%).",
      "[Integration] Direct API route generated. Dispatching Microsoft Teams approval notification to CFO account.",
      "[Integration] SSO approval session established. Secure verification route ready.",
      "[System] Invoice held, manager email alert generated. Security log recorded. Elapsed: 310ms."
    ]
  }
};

let currentPreset = 'inbound';
let runInProgress = false;

window.loadPreset = function(presetName) {
  if (runInProgress) return;
  currentPreset = presetName;
  const config = workflowPresets[presetName];

  // Update Active Preset visual selector class
  document.querySelectorAll('.node-item').forEach(el => el.classList.remove('active-preset'));
  
  // Find current click event target
  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active-preset');
  }

  // Load Preset visual items to canvas nodes
  updateNodeElement('node-1', config.node1);
  updateNodeElement('node-2', config.node2);
  updateNodeElement('node-3', config.node3);

  // Reset SVG paths indicators
  const line1 = document.getElementById('connection-line-1');
  const line2 = document.getElementById('connection-line-2');
  if (line1) line1.classList.remove('active');
  if (line2) line2.classList.remove('active');

  // Reset Console output
  const consoleEl = document.getElementById('workflow-console');
  if (consoleEl) {
    consoleEl.innerHTML = `
      <div class="console-line system">[Preset Config Loaded] ${presetName.toUpperCase()} layout.</div>
      <div class="console-line system">[System Ready] Click 'Run Workflow' to simulate live execution.</div>
    `;
  }
};

function updateNodeElement(nodeId, data) {
  const node = document.getElementById(nodeId);
  if (!node) return;
  node.classList.remove('active');
  
  const titleEl = document.getElementById(`${nodeId}-title`);
  const statusEl = document.getElementById(`${nodeId}-status`);
  
  if (titleEl) titleEl.innerText = data.title;
  if (statusEl) {
    statusEl.innerText = data.status;
    statusEl.style.color = '';
  }
  
  const iconContainer = document.getElementById(`${nodeId}-icon-container`);
  if (iconContainer) {
    iconContainer.innerHTML = `<i class="fa-solid ${data.icon}"></i>`;
    iconContainer.style.color = data.color;
    iconContainer.style.background = `rgba(${hexToRgb(data.color)}, 0.15)`;
    iconContainer.style.border = `1px solid rgba(${hexToRgb(data.color)}, 0.3)`;
  }
}

function hexToRgb(hex) {
  if (hex.startsWith('#')) hex = hex.slice(1);
  if (hex === 'b595ff') return '181, 149, 255';
  if (hex === 'ff7a59') return '255, 122, 89';
  if (hex === '4a154b') return '74, 21, 75';
  if (hex === '00f5f5') return '0, 245, 245';
  return '245, 158, 11'; // default amber
}

// Simulation Run Execution
const runWorkflowBtn = document.getElementById('run-workflow-btn');
if (runWorkflowBtn) {
  runWorkflowBtn.addEventListener('click', () => {
    if (runInProgress) return;
    runInProgress = true;
    
    runWorkflowBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Running...`;
    runWorkflowBtn.style.opacity = '0.6';

    const config = workflowPresets[currentPreset];
    const consoleEl = document.getElementById('workflow-console');
    if (consoleEl) consoleEl.innerHTML = `<div class="console-line system">[Orchestrator Start] Initiating custom automation run...</div>`;

    const node1 = document.getElementById('node-1');
    const node2 = document.getElementById('node-2');
    const node3 = document.getElementById('node-3');
    const line1 = document.getElementById('connection-line-1');
    const line2 = document.getElementById('connection-line-2');
    const pulse1 = document.getElementById('pulse-1');
    const pulse2 = document.getElementById('pulse-2');

    // Trigger Node Active
    setTimeout(() => {
      if (node1) {
        node1.classList.add('active');
        const s = document.getElementById('node-1-status');
        if (s) { s.innerText = "Running Trigger..."; s.style.color = '#f59e0b'; }
      }
      writeConsoleLine(config.logs[0], 'system');
    }, 400);

    // Line 1 Connection Pulse
    setTimeout(() => {
      if (line1) line1.classList.add('active');
      if (pulse1) {
        pulse1.style.display = 'block';
        animatePulse(pulse1, 130, 290, 1000);
      }
    }, 1000);

    // Agent Classifier Active
    setTimeout(() => {
      if (node2) {
        node2.classList.add('active');
        const s = document.getElementById('node-2-status');
        if (s) { s.innerText = "Classifying..."; s.style.color = '#b595ff'; }
      }
      writeConsoleLine(config.logs[1], 'info');
      writeConsoleLine(config.logs[2], 'success');
    }, 2000);

    // Line 2 Connection Pulse
    setTimeout(() => {
      if (line2) line2.classList.add('active');
      if (pulse2) {
        pulse2.style.display = 'block';
        animatePulse(pulse2, 470, 630, 1000);
      }
    }, 3200);

    // Integration CRM Active
    setTimeout(() => {
      if (node3) {
        node3.classList.add('active');
        const s = document.getElementById('node-3-status');
        if (s) { s.innerText = "Uploading Payload..."; s.style.color = 'var(--accent)'; }
      }
      writeConsoleLine(config.logs[3], 'warning');
      writeConsoleLine(config.logs[4], 'info');
    }, 4200);

    // Complete Cycle
    setTimeout(() => {
      writeConsoleLine(config.logs[5], 'success');
      
      const s1 = document.getElementById('node-1-status');
      const s2 = document.getElementById('node-2-status');
      const s3 = document.getElementById('node-3-status');
      
      if (s1) { s1.innerText = "Completed"; s1.style.color = 'var(--success)'; }
      if (s2) { s2.innerText = "Completed"; s2.style.color = 'var(--success)'; }
      if (s3) { s3.innerText = "Synced & Success"; s3.style.color = 'var(--success)'; }

      runWorkflowBtn.innerHTML = `<i class="fa-solid fa-play"></i> Run Workflow`;
      runWorkflowBtn.style.opacity = '1';
      runInProgress = false;
    }, 5500);
  });
}

function writeConsoleLine(text, cssClass) {
  const consoleEl = document.getElementById('workflow-console');
  if (!consoleEl) return;
  const div = document.createElement('div');
  div.className = `console-line ${cssClass}`;
  div.innerText = text;
  consoleEl.appendChild(div);
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

function animatePulse(pulseEl, startX, endX, duration) {
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const currentX = startX + (endX - startX) * progress;
    pulseEl.setAttribute('cx', currentX);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      pulseEl.style.display = 'none';
    }
  }
  requestAnimationFrame(step);
}

// --- ROI Calculator Calculations ---
const inputProcesses = document.getElementById('input-processes');
const inputWage = document.getElementById('input-wage');
const inputHours = document.getElementById('input-hours');
const inputOperations = document.getElementById('input-operations');

function calculateROI() {
  if (!inputProcesses || !inputWage || !inputHours || !inputOperations) return;

  const processes = parseInt(inputProcesses.value);
  const wage = parseInt(inputWage.value);
  const hours = parseInt(inputHours.value);
  const operations = parseInt(inputOperations.value);

  // Update visual text displays
  const v1 = document.getElementById('val-processes');
  const v2 = document.getElementById('val-wage');
  const v3 = document.getElementById('val-hours');
  const v4 = document.getElementById('val-operations');
  
  if (v1) v1.innerText = processes;
  if (v2) v2.innerText = `$${wage}`;
  if (v3) v3.innerText = `${hours}h`;
  if (v4) v4.innerText = operations.toLocaleString();

  // Computational Math
  const hoursSavedYearly = processes * hours * 52;
  const costSavingsYearly = hoursSavedYearly * wage;
  
  const multiplier = Math.min((operations * 0.005) + 2.5, 25.0).toFixed(1);
  const baseSetupFee = 18000;
  const paybackPeriod = Math.max((baseSetupFee / (costSavingsYearly / 12)), 0.5).toFixed(1);

  // Outputs updates
  const s1 = document.getElementById('stat-hours-saved');
  const s2 = document.getElementById('stat-savings');
  const s3 = document.getElementById('stat-multiplier');
  const s4 = document.getElementById('stat-payback');

  if (s1) s1.innerText = `${hoursSavedYearly.toLocaleString()}h`;
  if (s2) s2.innerText = `$${costSavingsYearly.toLocaleString()}`;
  if (s3) s3.innerText = `${multiplier}x`;
  if (s4) s4.innerText = `${paybackPeriod} months`;

  if (window.updateROIChart) {
    window.updateROIChart(hoursSavedYearly, costSavingsYearly);
  }
}

if (inputProcesses) {
  [inputProcesses, inputWage, inputHours, inputOperations].forEach(input => {
    input.addEventListener('input', calculateROI);
  });
  // Execute initial computations
  calculateROI();
}

// --- Pricing Toggle Matrix ---
const tabMonthly = document.getElementById('pricing-tab-monthly');
const tabYearly = document.getElementById('pricing-tab-yearly');

if (tabMonthly && tabYearly) {
  const pricingTiers = {
    growth: { monthly: 499, yearly: 399 },
    pro: { monthly: 1499, yearly: 1199 }
  };

  tabMonthly.addEventListener('click', () => {
    tabMonthly.classList.add('active');
    tabYearly.classList.remove('active');
    const gVal = document.getElementById('growth-price');
    const pVal = document.getElementById('pro-price');
    if (gVal) gVal.innerText = pricingTiers.growth.monthly;
    if (pVal) pVal.innerText = pricingTiers.pro.monthly;
  });

  tabYearly.addEventListener('click', () => {
    tabYearly.classList.add('active');
    tabMonthly.classList.remove('active');
    const gVal = document.getElementById('growth-price');
    const pVal = document.getElementById('pro-price');
    if (gVal) gVal.innerText = pricingTiers.growth.yearly;
    if (pVal) pVal.innerText = pricingTiers.pro.yearly;
  });
}

// --- Gated Content modal & CRM simulation logs ---
const modal = document.getElementById('lead-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const gatedForm = document.getElementById('gated-lead-form');
const syncConsole = document.getElementById('crm-sync-console');
const resourceHiddenInput = document.getElementById('form-resource-name');
const modalTitleText = document.getElementById('modal-title-text');
const modalSubtitleText = document.getElementById('modal-subtitle-text');

// Attach listeners across all buttons
document.querySelectorAll('.open-gated-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!modal) return;
    const resourceName = btn.getAttribute('data-resource') || 'Technical Asset Document';
    if (resourceHiddenInput) resourceHiddenInput.value = resourceName;
    if (modalSubtitleText) modalSubtitleText.innerText = `Access Asset: ${resourceName}`;
    
    if (modalTitleText) {
      if (resourceName.includes("Deploy") || resourceName.includes("Request") || resourceName.includes("Upgrade")) {
        modalTitleText.innerText = "Register Sandbox Environment";
      } else {
        modalTitleText.innerText = "Request Premium Whitepaper";
      }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
  if (gatedForm) gatedForm.style.display = 'flex';
  if (syncConsole) {
    syncConsole.style.display = 'none';
    syncConsole.innerHTML = '';
  }
}

// Intercept form submissions
if (gatedForm) {
  gatedForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = document.getElementById('first-name').value;
    const email = document.getElementById('business-email').value;
    const companySize = document.getElementById('company-size').value;
    const crmChoice = document.getElementById('crm-choice').value;
    const asset = resourceHiddenInput ? resourceHiddenInput.value : 'Technical Document';

    gatedForm.style.display = 'none';
    if (syncConsole) {
      syncConsole.style.display = 'block';
      syncConsole.innerHTML = '';
    }

    writeSyncLog("<i class='fa-solid fa-network-wired'></i> Establishing connection gateway...");
    
    setTimeout(() => {
      writeSyncLog("<i class='fa-solid fa-key'></i> SSO: OKTA Domain authentication validated.");
    }, 600);

    setTimeout(() => {
      writeSyncLog(`<i class='fa-solid fa-user-check'></i> SSO Session: Created for user [${firstName}]`);
    }, 1200);

    if (crmChoice !== "None") {
      setTimeout(() => {
        writeSyncLog(`<i class="fa-brands fa-${crmChoice.toLowerCase()}"></i> CRM Integration: Transmitting lead payloads directly to ${crmChoice}...`);
      }, 1800);

      setTimeout(() => {
        writeSyncLog(`<i class="fa-solid fa-circle-check" style="color: var(--success)"></i> ${crmChoice}: Lead object created successfully. (ID: lead_ref_${Math.floor(Math.random()*900000+100000)})`);
      }, 2800);
    } else {
      setTimeout(() => {
        writeSyncLog(`<i class="fa-solid fa-database"></i> Database: Storing lead data in secure encrypted table.`);
      }, 1800);
    }

    setTimeout(() => {
      writeSyncLog(`<i class="fa-solid fa-circle-notch fa-spin" style="color: var(--accent)"></i> Rendering dynamic PDF compilation payload: "${asset}"`);
    }, 3600);

    setTimeout(() => {
      writeSyncLog("<i class='fa-solid fa-envelope-circle-check' style='color: var(--success)'></i> Secure links delivered. Starting client binary file download...");
    }, 4400);

    setTimeout(() => {
      triggerFileDownload(asset);
      closeModal();
    }, 5600);
  });
}

function writeSyncLog(text) {
  if (!syncConsole) return;
  const line = document.createElement('div');
  line.className = 'sync-line';
  line.innerHTML = text;
  syncConsole.appendChild(line);
  syncConsole.scrollTop = syncConsole.scrollHeight;
}

function triggerFileDownload(assetName) {
  const boundaryMark = "=".repeat(40);
  const mockFileContent = `${boundaryMark}\nNEXUS AI SYSTEM PLATFORM INTEGRATIONS\nAsset: ${assetName}\nDate: ${new Date().toISOString()}\nAuthorization: OKTA SSO Synced\nCRM Status: Database Confirmed\n${boundaryMark}\n\nThis is a mock technical brief document generated by the NexusAI Freelance Platform template.\nWe are happy you explored our high budget demonstration. You have unlocked: ${assetName}.\n`;
  
  const blob = new Blob([mockFileContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${assetName.replace(/\s+/g, '_')}_SecureDraft.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Tick Processed Operations count upward slowly over time
let processedCount = 1842910;
const processedEl = document.getElementById('agg-ops-processed');
if (processedEl) {
  setInterval(() => {
    processedCount += Math.floor(Math.random() * 3) + 1;
    processedEl.innerText = processedCount.toLocaleString();
  }, 3500);
}
