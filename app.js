/* ============================================
   Omni-Path â€” App Logic & Interactivity
   ============================================ */

'use strict';

// â”€â”€â”€ Router â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const pages = ['home', 'docs', 'insights', 'protocol'];
let currentPage = 'home';

function showPage(pageId) {
  pages.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.remove('active');
  });
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    currentPage = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(triggerFadeIns, 80);
    updateActiveNavLink(pageId);

    if (pageId === 'docs') renderDocs('start');
    if (pageId === 'insights') renderInsights();
  }
}

function updateActiveNavLink(pageId) {
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active-page'));
  document.querySelectorAll(`[data-page="${pageId}"]`).forEach(el => {
    if (el.classList.contains('nav-link')) el.classList.add('active-page');
  });
}

// â”€â”€â”€ Delegate Clicks â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
document.addEventListener('click', function(e) {
  // Page navigation
  const pageEl = e.target.closest('[data-page]');
  if (pageEl && pageEl.getAttribute('data-page')) {
    e.preventDefault();
    const pg = pageEl.getAttribute('data-page');
    const topic = pageEl.getAttribute('data-topic');
    showPage(pg);
    if (pg === 'docs' && topic) {
      setTimeout(() => renderDocs(topic), 50);
    }
    closeMobileMenu();
    return;
  }

  // Scroll to anchor
  const scrollEl = e.target.closest('[data-scroll]');
  if (scrollEl) {
    e.preventDefault();
    if (currentPage !== 'home') showPage('home');
    
    // ─── Initialize ────────────────────────────────────────────
    const id = scrollEl.getAttribute('data-scroll');
    setTimeout(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, currentPage !== 'home' ? 300 : 0);
    closeMobileMenu();
  }
});

// â”€â”€â”€ Mobile Menu â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

function closeMobileMenu() {
  navLinks.classList.remove('open');
  mobileMenuBtn.classList.remove('active');
}
mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  mobileMenuBtn.classList.toggle('active');
});

// â”€â”€â”€ Announcement Bar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const closeAnnouncementBtn = document.getElementById('closeAnnouncement');
if (closeAnnouncementBtn) {
  closeAnnouncementBtn.addEventListener('click', () => {
    document.getElementById('announcementBar').classList.add('hidden');
  });
}

// â”€â”€â”€ Fade-in Animations â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function triggerFadeIns() {
  const els = document.querySelectorAll('.page.active .fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
}
window.addEventListener('load', () => {
  setTimeout(triggerFadeIns, 100);
  spawnParticles();
});

// â”€â”€â”€ Hero Particles â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function spawnParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const colors = ['#10B981', '#00F2FE', '#8B5CF6', '#F59E0B', '#06B6D4'];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    const size = 2 + Math.random() * 3;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 40}%;
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${6 + Math.random() * 10}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

// â”€â”€â”€ Copy Buttons â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function setupCopy(btnId, textSource) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.addEventListener('click', () => {
    const text = typeof textSource === 'function' ? textSource() : textSource;
    navigator.clipboard.writeText(text).then(() => {
      const original = btn.innerHTML;
      btn.innerHTML = '✓';
      btn.classList.add('copied');
      setTimeout(() => { btn.innerHTML = original; btn.classList.remove('copied'); }, 1800);
    }).catch(() => {});
  });
}

setupCopy('copyHeroCmd', 'npx omni-path chat');

// —————————————————————————————————————————————
const installCmds = {
  install: 'npm install -g omni-path',
  chat:    'omni-path chat',
  run:     'omni-path run --file TASK.md',
  mcp:     'omni-path mcp',
  check:   'omni-path init --check',
};

document.querySelectorAll('.install-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.install-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const key = tab.getAttribute('data-install');
    const cmdVal = document.querySelector('.install-cmd-value');
    if (cmdVal) cmdVal.textContent = installCmds[key] || '';
  });
});

setupCopy('copyInstallCmd', () => {
  const active = document.querySelector('.install-tab.active');
  const key = active ? active.getAttribute('data-install') : 'install';
  return installCmds[key] || 'npm install -g omni-path';
});

// ─── Terminal Simulator ───────────────────────────────────
const terminalSequences = {
  init: [
    { cls: 't-prompt', text: '$ ' },
    { cls: 't-cmd',  text: 'omni-path init', delay: 0 },
    { cls: 't-info', text: '  Initializing omni-path...', delay: 400 },
    { cls: 't-info', text: '  Checking provider configuration...', delay: 700 },
    { cls: 't-ok',   text: '  \u2713 ANTHROPIC_API_KEY \u2014 detected', delay: 1100 },
    { cls: 't-ok',   text: '  \u2713 Project root found: /home/user/myproject', delay: 1400 },
    { cls: 't-ok',   text: '  \u2713 .gitignore \u2014 read', delay: 1700 },
    { cls: 't-info', text: '  Loading skills...', delay: 2000 },
    { cls: 't-ok',   text: '  \u2713 Skill loaded: repo (SKILL.md)', delay: 2300 },
    { cls: 't-info', text: '  SWD boundary \u2014 ACTIVE', delay: 2600 },
    { cls: 't-ok',   text: '  \u2713 Ready. Entering chat...', delay: 2900 },
    { cls: 't-prompt t-cmd', text: '> ', delay: 3300, cursor: true },
  ],
  run: [
    { cls: 't-prompt', text: '$ ' },
    { cls: 't-cmd',  text: 'omni-path run "refactor auth.js to use async/await"', delay: 0 },
    { cls: 't-info', text: '  [SWD] Snapshot baseline...', delay: 500 },
    { cls: 't-hash', text: '  auth.js  sha256: a3f7c9d...', delay: 800 },
    { cls: 't-hash', text: '  index.js sha256: b1e2a3f...', delay: 950 },
    { cls: 't-info', text: '  [Model] Anthropic claude-sonnet-4-5 \u2014 proposing actions', delay: 1300 },
    { cls: 't-warn', text: '  PROPOSED: WRITE auth.js (734 \u2192 698 bytes)', delay: 1800 },
    { cls: 't-info', text: '  [SWD] Applying to disk...', delay: 2200 },
    { cls: 't-info', text: '  [SWD] Post-write snapshot...', delay: 2600 },
    { cls: 't-hash', text: '  auth.js  sha256: d9e8f7b...', delay: 2900 },
    { cls: 't-ok',   text: '  \u2713 VERIFIED \u2014 hash matches intent', delay: 3200 },
    { cls: 't-ok',   text: '  \u2713 Receipt written: .omni-path/receipts/run-2026-...json', delay: 3500 },
    { cls: 't-ok',   text: '  \u2713 Done. 1 file modified. 0 rollbacks.', delay: 3900 },
  ],
  learn: [
    { cls: 't-prompt', text: '$ ' },
    { cls: 't-cmd',  text: 'omni-path learn', delay: 0 },
    { cls: 't-info', text: '  Scanning repository signals...', delay: 400 },
    { cls: 't-ok',   text: '  \u2713 package.json \u2014 detected (Node.js, TypeScript)', delay: 800 },
    { cls: 't-ok',   text: '  \u2713 .eslintrc \u2014 found (ESLint rules)', delay: 1100 },
    { cls: 't-ok',   text: '  \u2713 jest.config.js \u2014 test runner detected', delay: 1400 },
    { cls: 't-ok',   text: '  \u2713 CONTRIBUTING.md \u2014 code standards parsed', delay: 1700 },
    { cls: 't-info', text: '  Writing .omni-path/skills/repo/SKILL.md...', delay: 2100 },
    { cls: 't-ok',   text: '  \u2713 SKILL.md created (no model calls made)', delay: 2500 },
    { cls: 't-info', text: '  Review before loading:', delay: 2800 },
    { cls: 't-path', text: '    .omni-path/skills/repo/SKILL.md', delay: 3100 },
    { cls: 't-ok',   text: '  \u2713 Done. Skill ready to load with -s repo flag.', delay: 3500 },
  ],
  mcp: [
    { cls: 't-prompt', text: '$ ' },
    { cls: 't-cmd',  text: 'omni-path mcp', delay: 0 },
    { cls: 't-info', text: '  Starting local MCP tool server...', delay: 400 },
    { cls: 't-ok',   text: '  u{2713} stdio transport u{2014} ready', delay: 800 },
    { cls: 't-ok',   text: '  u{2713} SWD boundary u{2014} ACTIVE', delay: 1100 },
    { cls: 't-info', text: '  Exposing tools:', delay: 1400 },
    { cls: 't-path', text: '    swd_dry_run    u{2014} validate without writing', delay: 1700 },
    { cls: 't-path', text: '    swd_apply      u{2014} verified write with rollback', delay: 1900 },
    { cls: 't-path', text: '    swd_receipts   u{2014} list / inspect receipts', delay: 2100 },
    { cls: 't-path', text: '    skill_list     u{2014} active skill inspection', delay: 2300 },
    { cls: 't-info', text: '  Waiting for MCP client connection...', delay: 2700 },
    { cls: 't-ok',   text: '  u{2713} Client connected. Actions routing through SWD.', delay: 3200 },
  ],
};

let terminalTimeout = null;

function clearTerminal() {
  const body = document.getElementById('terminalBody');
  if (!body) return;
  body.innerHTML = '';
  if (terminalTimeout) clearTimeout(terminalTimeout);
}

function runTerminalSequence(cmd) {
  clearTerminal();
  const body = document.getElementById('terminalBody');
  if (!body) return;
  const seq = terminalSequences[cmd] || terminalSequences.init;

  // Clear active terminal btns
  document.querySelectorAll('.term-cmd-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById('btn' + cmd.charAt(0).toUpperCase() + cmd.slice(1));
  if (activeBtn) activeBtn.classList.add('active');

  let firstLine = true;
  seq.forEach((item, i) => {
    setTimeout(() => {
      // Remove previous cursor
      const oldCursor = body.querySelector('.t-cursor');
      if (oldCursor) oldCursor.remove();

      const line = document.createElement('span');
      line.className = 't-line';

      if (firstLine && item.cls.includes('t-prompt')) {
        // First line: prompt + cmd on same line
        const promptSpan = document.createElement('span');
        promptSpan.className = 't-prompt';
        promptSpan.textContent = item.text;
        const cmdSpan = document.createElement('span');
        cmdSpan.className = 't-cmd';
        cmdSpan.textContent = seq[i + 1] ? '' : '';
        line.appendChild(promptSpan);
        line.appendChild(cmdSpan);
        body.appendChild(line);
        firstLine = false;
        // Type out the command text on next step
        if (seq[i + 1] && seq[i + 1].cls === 't-cmd') {
          typeText(cmdSpan, seq[i + 1].text, seq[i + 1].delay - item.delay);
        }
      } else if (i > 0 && seq[i - 1] && seq[i - 1].cls === 't-prompt' && item.cls === 't-cmd') {
        // Skip â€” handled above
        return;
      } else {
        line.className = 't-line ' + item.cls;
        line.textContent = item.text;
        body.appendChild(line);
      }

      if (item.cursor) {
        const cursor = document.createElement('span');
        cursor.className = 't-cursor';
        line.appendChild(cursor);
      }

      body.scrollTop = body.scrollHeight;
    }, item.delay);
  });
}

function typeText(el, text, duration) {
  const totalChars = text.length;
  const charDelay = Math.min(duration / totalChars, 40);
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= totalChars) clearInterval(interval);
  }, charDelay);
}

// Terminal command buttons
['init', 'run', 'learn', 'mcp'].forEach(cmd => {
  const btn = document.getElementById('btn' + cmd.charAt(0).toUpperCase() + cmd.slice(1));
  if (btn) btn.addEventListener('click', () => runTerminalSequence(cmd));
});

// Auto-start terminal
setTimeout(() => runTerminalSequence('init'), 600);

// â”€â”€â”€ Docs Content â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const docsData = {
  start: {
    title: 'Quick Start',
    content: `
      <h2>Quick Start</h2>
      <div class="docs-alert"><p>Requires Node.js 18 or higher. Works on macOS, Linux, and Windows.</p></div>
      <h3>1. Install Omni-Path</h3>
      <pre><code>npm install -g omni-path</code></pre>
      <h3>2. Check your environment</h3>
      <pre><code>omni-path init --check</code></pre>
      <p>This validates your environment without making any API calls or writing files.</p>
      <h3>3. Initialize in your project</h3>
      <pre><code>omni-path init</code></pre>
      <p>Omni-Path reads your project root, sets the provider, and activates the SWD boundary.</p>
      <h3>4. Start chatting or run a task</h3>
      <pre><code># Open interactive chat
omni-path chat

# Or run a one-shot task
omni-path run "explain this repo and list the main modules"</code></pre>
      <div class="docs-step-grid">
        <div class="docs-step-card">
          <h4>Provider Keys</h4>
          <p>Set <code>ANTHROPIC_API_KEY</code>, <code>OPENAI_API_KEY</code>, or <code>GOOGLE_API_KEY</code> in your environment before running.</p>
        </div>
        <div class="docs-step-card">
          <h4>Project Root</h4>
          <p>Run Omni-Path from your project root. All SWD file paths are constrained to this directory by default.</p>
        </div>
      </div>
    `
  },
  flows: {
    title: 'Agent Flows',
    content: `
      <h2>Choosing the Right Flow</h2>
      <p>Omni-Path has three useful entry points. Choose based on whether you want Omni-Path to act as the agent, load repo rules, or connect an external agent.</p>
      <h3>Run one task or open chat</h3>
      <p>For developers who want Omni-Path to call a configured provider and verify any file edits it makes.</p>
      <pre><code>omni-path init
omni-path run "explain this repo"
omni-path chat</code></pre>
      <h3>Generate and load skills</h3>
      <p>For teams that want repo rules, review expectations, and risk surfaces available every session.</p>
      <pre><code>omni-path learn
omni-path run --file TASK.md -s repo</code></pre>
      <h3>Use Omni-Path over MCP</h3>
      <p>For MCP clients or external agents that need local dry-runs, verified applies, rollback, receipts, and skill inspection.</p>
      <pre><code>omni-path mcp
# MCP client can now call:
# swd_dry_run / swd_apply / swd_receipts / skill_list</code></pre>
    `
  },
  install: {
    title: 'Installation',
    content: `
      <h2>Installation Options</h2>
      <h3>Global install (recommended)</h3>
      <pre><code>npm install -g omni-path</code></pre>
      <h3>Run without installing</h3>
      <pre><code>npx omni-path chat</code></pre>
      <h3>Check current version</h3>
      <pre><code>Omni-Path --version</code></pre>
      <h3>Environment Variables</h3>
      <ul>
        <li><code>ANTHROPIC_API_KEY</code> â€” for Claude models</li>
        <li><code>OPENAI_API_KEY</code> â€” for GPT models</li>
        <li><code>GOOGLE_API_KEY</code> â€” for Gemini models</li>
        <li><code>MYTHOS_BUDGET</code> â€” token budget (default: 100000)</li>
        <li><code>MYTHOS_TURNS</code> â€” max turn limit (default: 30)</li>
      </ul>
      <div class="docs-alert"><p>Run <code>omni-path init --check</code> to validate your setup. It checks keys, project root, and SWD requirements without making any API calls.</p></div>
    `
  },
  skills: {
    title: 'Repo Skills',
    content: `
      <h2>Repo Skills</h2>
      <p>Skills inject targeted operational context into every session. They shape how the model understands your project, review expectations, and what risk surfaces to watch for.</p>
      <h3>Generate a skill automatically</h3>
      <pre><code>omni-path learn</code></pre>
      <p>Omni-Path scans local project signals (package.json, .eslintrc, test configs, README, CONTRIBUTING) and builds a SKILL.md without running npm scripts, tests, builds, or model calls.</p>
      <h3>Skill locations</h3>
      <ul>
        <li><strong>Repo skills</strong>: <code>.Omni-Path/skills/&lt;name&gt;/SKILL.md</code> (committed to the repo)</li>
        <li><strong>Personal skills</strong>: <code>~/.omni-path/skills/</code> (local to your machine)</li>
      </ul>
      <h3>Load a skill in a run</h3>
      <pre><code>omni-path run --file TASK.md -s repo
omni-path run "refactor auth" -s repo -s personal</code></pre>
      <h3>Skills are recorded in receipts</h3>
      <p>Active skills are included in every SWD receipt so you can audit exactly what context was loaded for each verified run.</p>
    `
  },
  swd: {
    title: 'Strict Write Discipline',
    content: `
      <h2>Strict Write Discipline (SWD)</h2>
      <p>SWD is the core execution engine that transforms model output from trusted text into verified filesystem actions.</p>
      <h3>The four-stage pipeline</h3>
      <div class="docs-step-grid">
        <div class="docs-step-card">
          <h4>1. Intent Capture</h4>
          <p>Model output is parsed as a Proposed Intent, not a direct command. Each action must include Target Path, Operation, and File Content.</p>
        </div>
        <div class="docs-step-card">
          <h4>2. Snapshot Sync</h4>
          <p>An instantaneous filesystem snapshot is taken. The actual disk state overrides any model assumptions.</p>
        </div>
        <div class="docs-step-card">
          <h4>3. Correction Turn</h4>
          <p>If the intent references invalid state, execution is blocked and the real state is re-injected for a self-correction loop.</p>
        </div>
        <div class="docs-step-card">
          <h4>4. Atomic Verification</h4>
          <p>The write is committed only when the post-write hash matches the intent. Zero divergence = COMMIT. Otherwise = ROLLBACK.</p>
        </div>
      </div>
      <h3>What SWD blocks by default</h3>
      <ul>
        <li>Writes to <code>.env</code>, <code>.git/</code>, and sensitive config files</li>
        <li>Deletes (require explicit <code>--allow-delete</code> flag)</li>
        <li>Writes outside the project root</li>
        <li>Command-surface file modifications (CI configs, Dockerfiles) unless opted in</li>
      </ul>
    `
  },
  receipts: {
    title: 'Receipts',
    content: `
      <h2>Receipts & Drift Checks</h2>
      <p>Every successful non-dry-run SWD write produces a local receipt. Receipts are your audit trail.</p>
      <h3>What a receipt contains</h3>
      <ul>
        <li>File hashes (before and after) for every modified file</li>
        <li>Provider metadata (model, version, token usage)</li>
        <li>External agent or MCP client metadata if applicable</li>
        <li>Git context (branch, commit SHA) at the time of the run</li>
        <li>Rollback status for each attempted write</li>
        <li>Active skills loaded during the session</li>
      </ul>
      <h3>Receipt location</h3>
      <pre><code>.Omni-Path/receipts/run-YYYY-MM-DD-HH-mm-ss.json</code></pre>
      <h3>Drift checks</h3>
      <p>After a verified run, you can re-run the receipt check to detect if files have drifted from their last verified state:</p>
      <pre><code>omni-path receipts --check-drift</code></pre>
      <h3>JSON output for CI</h3>
      <pre><code>omni-path run --file TASK.md --json</code></pre>
      <p>Returns machine-readable status, action counts, verification results, and receipt metadata for scripts and CI pipelines.</p>
    `
  },
  external: {
    title: 'External Agents',
    content: `
      <h2>Connecting External Agents</h2>
      <p>Omni-Path can act as the execution layer for any external agent that generates file actions. The trust model stays the same whether or not Omni-Path is the agent.</p>
      <h3>Two integration paths</h3>
      <ul>
        <li><strong>MCP</strong>: Use <code>omni-path mcp</code> to expose SWD tools over local stdio. Any MCP-compatible client can connect.</li>
        <li><strong>Direct SWD</strong>: Submit structured file actions directly to the SWD engine via <code>omni-path swd apply</code>.</li>
      </ul>
      <h3>Start the MCP tool server</h3>
      <pre><code>omni-path mcp</code></pre>
      <h3>Available MCP tools</h3>
      <ul>
        <li><code>swd_dry_run</code> â€” validate actions without touching the filesystem</li>
        <li><code>swd_apply</code> â€” verified write with automatic rollback on failure</li>
        <li><code>swd_receipts</code> â€” list and inspect past receipts</li>
        <li><code>skill_list</code> â€” inspect active skills for the current session</li>
      </ul>
      <div class="docs-alert"><p>External agents are recorded in receipts with their metadata. You always know which agent wrote which file.</p></div>
    `
  },
  mcp: {
    title: 'MCP Setup',
    content: `
      <h2>MCP Setup Guide</h2>
      <p>Configure Omni-Path as a local MCP tool server so any MCP-compatible client (Claude Desktop, Cursor, custom agents) can use SWD for verified file writes.</p>
      <h3>1. Start the MCP server</h3>
      <pre><code>omni-path mcp</code></pre>
      <h3>2. Configure your MCP client</h3>
      <p>Add Omni-Path to your MCP client config (e.g., Claude Desktop's <code>claude_desktop_config.json</code>):</p>
      <pre><code>{
  "mcpServers": {
    "Omni-Path-swd": {
      "command": "Omni-Path",
      "args": ["mcp"],
      "cwd": "/path/to/your/project"
    }
  }
}</code></pre>
      <h3>3. Use SWD tools from your client</h3>
      <p>Your MCP client now has access to <code>swd_dry_run</code>, <code>swd_apply</code>, <code>swd_receipts</code>, and <code>skill_list</code> tools, all running locally with full SWD verification.</p>
    `
  },
  providers: {
    title: 'Providers',
    content: `
      <h2>Multi-Provider Routing</h2>
      <p>Omni-Path supports multiple AI providers and routes between them based on health, latency, cost, and retry behavior.</p>
      <h3>Supported providers</h3>
      <ul>
        <li><strong>Anthropic</strong> â€” Claude models (<code>ANTHROPIC_API_KEY</code>)</li>
        <li><strong>OpenAI</strong> â€” GPT models (<code>OPENAI_API_KEY</code>)</li>
        <li><strong>Google</strong> â€” Gemini models (<code>GOOGLE_API_KEY</code>)</li>
      </ul>
      <h3>Fallback routing</h3>
      <p>If the active provider fails with a retryable error or stalls, Omni-Path can automatically fall back to another configured provider without losing session state.</p>
      <h3>Provider health scoring</h3>
      <ul>
        <li>Adaptive performance scoring per provider</li>
        <li>Exponential backoff and circuit breakers</li>
        <li>15-second stream watchdog timeout</li>
      </ul>
      <h3>Configure fallback in your session</h3>
      <pre><code>omni-path run "my task" --provider anthropic --fallback openai</code></pre>
    `
  }
};

function renderDocs(topic) {
  topic = topic || 'start';
  const content = docsData[topic];
  if (!content) return;

  // Update sidebar active state
  document.querySelectorAll('.docs-nav-item').forEach(item => {
    item.classList.toggle('active', item.getAttribute('data-doc') === topic);
  });

  const docsContent = document.getElementById('docsContent');
  if (!docsContent) return;
  docsContent.innerHTML = content.content;
  docsContent.style.opacity = '0';
  docsContent.style.transform = 'translateY(12px)';
  requestAnimationFrame(() => {
    docsContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    docsContent.style.opacity = '1';
    docsContent.style.transform = 'none';
  });
}

// Docs sidebar nav
document.querySelectorAll('.docs-nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const doc = item.getAttribute('data-doc');
    renderDocs(doc);
  });
});

// â”€â”€â”€ Insights Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const insightsData = [
  {
    id: 'external-agents-filesystem-boundary',
    date: 'May 25, 2026',
    dateIso: '2026-05-25',
    readTime: '6 min read',
    title: 'External Agents Need a Filesystem Boundary',
    desc: 'If another agent can generate file actions, the next question is not which model wrote them. It is who verifies what actually changed on disk.',
    tags: ['External Agents', 'MCP', 'SWD', 'Receipts'],
    content: `
      <div class="article-meta">
        <time>May 25, 2026</time>
        <span>Â·</span>
        <span>6 min read</span>
        <span>Â·</span>
        <span>External Agents Â· MCP Â· SWD</span>
      </div>
      <h1>External Agents Need a Filesystem Boundary</h1>
      <p>If another agent can generate file actions, the next question is not which model wrote them. It is who verifies what actually changed on disk.</p>
      <p>When AI coding agents gained the ability to write files autonomously, the first concern was prompt quality. The second was hallucination. The third, now becoming visible, is the verification gap between what an agent claims it wrote and what actually landed on disk.</p>
      <h2>The Problem with Trusting Agent Output</h2>
      <p>External agents â€” whether Claude Desktop, Cursor, or a custom-built orchestrator â€” all have one thing in common: they propose file actions as structured output. The agent says it will write to <code>src/auth.js</code>. But who checks that the write actually happened? That the content matches? That no sensitive paths were touched?</p>
      <p>Without a dedicated verification layer, the answer is nobody. The agent's output is trusted as ground truth, and the filesystem state is assumed to match the model's internal representation.</p>
      <h2>The SWD Boundary</h2>
      <p>Strict Write Discipline solves this by treating every file action as a claim to be verified, not a command to execute blindly. The boundary works the same whether the agent is Omni-Path itself or an external client submitting actions over MCP.</p>
      <ul>
        <li>Pre-write: snapshot the actual disk state and compare to the model's assumed state</li>
        <li>Apply: execute only if the assumption matches reality</li>
        <li>Post-write: hash the result and verify it matches the intent exactly</li>
        <li>Receipt: write a local record with hashes, agent metadata, git context, and rollback status</li>
      </ul>
      <h2>Why This Matters for Multi-Agent Workflows</h2>
      <p>As workflows chain multiple agents together, the verification gap compounds. Each agent in the chain trusts the previous agent's output. A single unverified write early in the chain can corrupt state that later agents depend on.</p>
      <p>The SWD boundary breaks this chain of trust at the filesystem level. It does not matter which model produced the action. What matters is whether the write is verified before it is committed.</p>
      <h2>Using Omni-Path as the Boundary</h2>
      <p>Run <code>omni-path mcp</code> to expose SWD tools over local stdio. Your external agent submits actions through <code>swd_dry_run</code> and <code>swd_apply</code>. The boundary verifies, applies, and writes a receipt. The agent gets a machine-readable result including verification status and the final file hash.</p>
    `
  },
  {
    id: 'one-shot-ai-coding-agents-verification',
    date: 'May 20, 2026',
    dateIso: '2026-05-20',
    readTime: '7 min read',
    title: 'One-Shot AI Coding Agents Need Verification, Not Just Better Prompts',
    desc: 'Scriptable AI coding agents are useful only when they keep the same safety guarantees as the interactive chat loop. Here is why one-shot execution still needs filesystem verification.',
    tags: ['AI Agents', 'CLI', 'Verification'],
    content: `
      <div class="article-meta">
        <time>May 20, 2026</time>
        <span>Â·</span>
        <span>7 min read</span>
        <span>Â·</span>
        <span>AI Agents Â· CLI Â· Verification</span>
      </div>
      <h1>One-Shot AI Coding Agents Need Verification, Not Just Better Prompts</h1>
      <p>Scriptable AI coding agents are useful only when they keep the same safety guarantees as the interactive chat loop. Here is why one-shot execution still needs filesystem verification.</p>
      <h2>The Appeal of One-Shot Execution</h2>
      <p>One-shot AI coding agents are compelling: give the model a task, walk away, come back to working code. No interactive loop. No manual review of each step. Just a result.</p>
      <p>The problem is that "just a result" assumes the model's claimed output matches what actually landed on disk. In an interactive session, you can see each change. In a one-shot run, you have to trust the agent's summary.</p>
      <h2>Why Better Prompts Are Not Enough</h2>
      <p>The instinct is to solve this with better instructions. Tell the model exactly what to do. Add constraints to the system prompt. Use structured output to force a specific format.</p>
      <p>These help with intent clarity but they do not solve the verification problem. A model can claim to have written a file that it never touched. A structured output schema tells you what the model intended â€” not what the filesystem shows.</p>
      <h2>What One-Shot Execution Actually Needs</h2>
      <p>One-shot execution needs the same SWD pipeline as interactive chat: snapshot before, apply with intent validation, verify after, roll back on failure, write a receipt.</p>
      <ul>
        <li>The model proposes actions as structured output</li>
        <li>SWD validates each path and operation against the actual filesystem</li>
        <li>Writes are atomic: they either fully succeed with verification or do not commit</li>
        <li>A receipt records exactly what happened, with hashes and rollback status</li>
      </ul>
      <h2>Using Omni-Path for Scriptable One-Shot Runs</h2>
      <p>The <code>omni-path run</code> command is designed for this. Pass a task inline, from a file, or from stdin. The SWD boundary stays active. Memory, budget, and skill loading are all preserved.</p>
      <pre><code>omni-path run "refactor auth module to use async/await"
omni-path run --file TASK.md -s repo
cat task.txt | omni-path run --stdin</code></pre>
      <p>Add <code>--json</code> for machine-readable output suitable for CI pipelines. The result includes verified action counts, rejection counts, receipt path, and total token usage.</p>
    `
  },
  {
    id: 'github-pr-risk-surfaces',
    date: 'May 20, 2026',
    dateIso: '2026-05-20',
    readTime: '8 min read',
    title: 'The GitHub PR Surfaces AI Agents Should Never Change Quietly',
    desc: 'AI code review should care less about impressive summaries and more about the files that can change installs, CI, deploys, secrets, and command execution.',
    tags: ['GitHub', 'Security', 'CI'],
    content: `
      <div class="article-meta">
        <time>May 20, 2026</time>
        <span>Â·</span>
        <span>8 min read</span>
        <span>Â·</span>
        <span>GitHub Â· Security Â· CI</span>
      </div>
      <h1>The GitHub PR Surfaces AI Agents Should Never Change Quietly</h1>
      <p>AI code review should care less about impressive summaries and more about the files that can change installs, CI, deploys, secrets, and command execution.</p>
      <h2>The Problem with AI PR Summaries</h2>
      <p>Most AI code review tools generate summaries. They tell you what the PR does in plain language. They flag code quality issues, suggest improvements, and estimate complexity. What they rarely do is call out the specific files that matter most for security and operational risk.</p>
      <h2>The High-Risk Surfaces</h2>
      <p>There is a set of files in every repository that, when changed, can affect installs, deployments, secrets handling, CI behavior, and command execution. Changes to these files should always be explicit and reviewable:</p>
      <ul>
        <li><code>package.json</code>, <code>requirements.txt</code>, <code>go.mod</code> â€” dependency changes that affect what is installed</li>
        <li><code>.github/workflows/</code>, <code>Makefile</code>, <code>Dockerfile</code> â€” command execution surfaces</li>
        <li><code>.env.example</code>, secrets management configs â€” secrets handling changes</li>
        <li><code>nginx.conf</code>, deployment manifests â€” infrastructure that affects what runs in production</li>
        <li><code>CODEOWNERS</code>, branch protection rules â€” governance and access control</li>
      </ul>
      <h2>Why AI Agents Make This Harder</h2>
      <p>When a human engineer changes a CI workflow, they usually know why. When an AI agent does it as a side effect of a broader refactor, it may not appear in the agent's summary at all. The agent was asked to refactor authentication. It also updated a GitHub Actions workflow to add a new step. That change may never surface in the review.</p>
      <h2>How Omni-Path Handles Risk Surfaces</h2>
      <p>SWD's security defaults block writes to high-risk surfaces unless explicitly opted in. This means an AI agent cannot quietly modify your CI workflow, Dockerfile, or secrets configuration without you explicitly allowing that category of write.</p>
      <p>Receipts record every attempted write, including rejections. You can always see what the model tried to change and what was blocked.</p>
    `
  },
  {
    id: 'why-ai-coding-tools-hallucinate-file-paths',
    date: 'April 25, 2026',
    dateIso: '2026-04-25',
    readTime: '7 min read',
    title: 'Why AI Coding Tools Hallucinate File Paths (And How SWD Fixes It)',
    desc: "Every AI coding agent lies about files. They claim to write code that doesn't exist, modify files they never touched, and delete things that were never there. Here's why â€” and the protocol we built to stop it.",
    tags: ['SWD', 'Verification', 'Engineering'],
    content: `
      <div class="article-meta">
        <time>April 25, 2026</time>
        <span>Â·</span>
        <span>7 min read</span>
        <span>Â·</span>
        <span>SWD Â· Verification Â· Engineering</span>
      </div>
      <h1>Why AI Coding Tools Hallucinate File Paths (And How SWD Fixes It)</h1>
      <p>Every AI coding agent lies about files. They claim to write code that doesn't exist, modify files they never touched, and delete things that were never there. Here's why â€” and the protocol we built to stop it.</p>
      <h2>The Root Cause</h2>
      <p>Language models do not have access to your filesystem. They generate plausible file paths based on patterns in their training data and the context they have been given. When a model says it wrote to <code>src/utils/auth.ts</code>, it is making a prediction, not reporting an outcome.</p>
      <p>The model's internal representation of your project is a snapshot from the context window â€” which may be incomplete, outdated, or simply wrong. Any file action the model proposes is relative to this internal representation, not the actual disk state.</p>
      <h2>Three Common Failure Modes</h2>
      <ul>
        <li><strong>Path hallucination</strong>: The model writes to a path that does not exist or writes to the wrong file in a similarly-named directory.</li>
        <li><strong>Content drift</strong>: The model modifies a file based on an outdated version of its content, creating a diff that does not apply cleanly.</li>
        <li><strong>Phantom confirmation</strong>: The model reports that it wrote a file when no write actually occurred â€” the file action was part of the model's output but was never executed.</li>
      </ul>
      <h2>How SWD Eliminates These Failures</h2>
      <p>Strict Write Discipline treats the filesystem as the authority, not the model. Before any write is applied, the actual disk state is snapshotted. The model's proposed action is validated against this snapshot. If the model's assumed state does not match the actual state, the write is blocked and the real state is fed back for a correction turn.</p>
      <p>After every write, the result is hashed and compared to the intent. The write is only committed when the post-write hash matches what the model intended. This eliminates phantom confirmations: either the file exists and matches, or the write is rolled back and recorded as failed.</p>
    `
  },
  {
    id: 'multi-provider-ai-routing',
    date: 'April 25, 2026',
    dateIso: '2026-04-25',
    readTime: '6 min read',
    title: 'Multi-Provider AI Routing: Handling Provider Failures Without Losing the Session',
    desc: "What happens when a provider rate limits, stalls, or fails mid-session? Omni-Path can retry, score providers, and fall back to another configured provider instead of treating one API failure as the whole session.",
    tags: ['Orchestration', 'Multi-Provider', 'Reliability'],
    content: `
      <div class="article-meta">
        <time>April 25, 2026</time>
        <span>Â·</span>
        <span>6 min read</span>
        <span>Â·</span>
        <span>Orchestration Â· Multi-Provider Â· Reliability</span>
      </div>
      <h1>Multi-Provider AI Routing: Handling Provider Failures Without Losing the Session</h1>
      <p>What happens when a provider rate limits, stalls, or fails mid-session? Omni-Path can retry, score providers, and fall back to another configured provider instead of treating one API failure as the whole session.</p>
      <h2>The Problem with Single-Provider Dependence</h2>
      <p>AI coding sessions can be long and expensive. When a provider hits a rate limit halfway through a complex refactor, the common outcome is: session lost, context lost, progress lost. Start again.</p>
      <p>This is not a theoretical risk. Rate limits, timeouts, and model-level errors are normal operational events for any API at scale.</p>
      <h2>How Omni-Path Routes Between Providers</h2>
      <p>Omni-Path maintains a health score for each configured provider, updated in real time based on latency, error rate, and retry outcomes. When the active provider fails with a retryable error, the orchestrator evaluates the available fallback options and routes to the next-best provider instead of terminating the session.</p>
      <ul>
        <li><strong>Adaptive scoring</strong>: Each provider is scored on a rolling basis. Providers with recent failures score lower.</li>
        <li><strong>Exponential backoff</strong>: Failed requests are retried with backoff before considering a fallback.</li>
        <li><strong>Circuit breakers</strong>: Providers that fail repeatedly are temporarily removed from the rotation.</li>
        <li><strong>Stream watchdog</strong>: A 15-second timeout detects stalled streams and triggers a retry or fallback.</li>
      </ul>
      <h2>Session State Preservation</h2>
      <p>When the provider switches, Omni-Path preserves session state: conversation history, active skills, budget tracking, and the SWD boundary. The new provider picks up where the previous one left off, with full context.</p>
    `
  },
  {
    id: 'evaluating-coding-models-swd-boundary',
    date: 'April 25, 2026',
    dateIso: '2026-04-25',
    readTime: '7 min read',
    title: 'How to Evaluate Coding Models Behind an SWD Boundary',
    desc: "Model quality matters, but filesystem verification changes what you should measure: target accuracy, action schema adherence, correction behavior, latency, and cost.",
    tags: ['Evaluation', 'SWD', 'Providers'],
    content: `
      <div class="article-meta">
        <time>April 25, 2026</time>
        <span>Â·</span>
        <span>7 min read</span>
        <span>Â·</span>
        <span>Evaluation Â· SWD Â· Providers</span>
      </div>
      <h1>How to Evaluate Coding Models Behind an SWD Boundary</h1>
      <p>Model quality matters, but filesystem verification changes what you should measure: target accuracy, action schema adherence, correction behavior, latency, and cost.</p>
      <h2>Why Standard Benchmarks Are Not Enough</h2>
      <p>Standard coding benchmarks measure whether a model can solve a problem in isolation. Behind an SWD boundary, the relevant question is different: can the model produce file actions that are verifiable, correctly targeted, and schema-compliant â€” consistently, across a real repository, under budget constraints?</p>
      <h2>The Five Metrics That Matter</h2>
      <ul>
        <li><strong>Target accuracy</strong>: Does the model write to the correct path? Errors here trigger a correction turn, which costs tokens.</li>
        <li><strong>Schema adherence</strong>: Does the model produce well-formed action objects with all required fields? Malformed actions are rejected before they reach the filesystem.</li>
        <li><strong>Correction behavior</strong>: When the model receives a correction turn (real filesystem state re-injected), does it recover on the first attempt or loop? Recovery rate matters for budget efficiency.</li>
        <li><strong>Latency</strong>: Time-to-first-token and stream completion time both affect session duration, especially for long runs.</li>
        <li><strong>Cost per verified write</strong>: Token cost per successfully committed, verified file action is the most useful cost metric in practice.</li>
      </ul>
      <h2>Running Your Own Evaluation</h2>
      <p>omni-path receipts give you the data you need. Each receipt includes token counts, action counts (approved vs. rejected), correction turns, and per-file verification results. Running the same task across multiple providers with <code>--json</code> output lets you compare all five metrics directly.</p>
      <pre><code>omni-path run --file eval-task.md --provider anthropic --json > result-anthropic.json
omni-path run --file eval-task.md --provider openai --json > result-openai.json</code></pre>
    `
  }
];

function renderInsights() {
  const grid = document.getElementById('insightsGrid');
  if (!grid) return;
  grid.innerHTML = insightsData.map((article, i) => `
    <div class="insight-card fade-in" data-delay="${i % 3}" data-article="${article.id}" role="button" tabindex="0" aria-label="Read: ${article.title}">
      <div class="insight-card-meta">
        <time class="insight-date" datetime="${article.dateIso}">${article.date}</time>
        <span class="insight-dot"></span>
        <span class="insight-time">${article.readTime}</span>
      </div>
      <h2 class="insight-title">${article.title}</h2>
      <p class="insight-desc">${article.desc}</p>
      <div class="insight-tags">
        ${article.tags.map(t => `<span class="insight-tag">${t}</span>`).join('')}
      </div>
      <span class="insight-cta">Read article <span class="insight-arrow">â†’</span></span>
    </div>
  `).join('');

  // Attach article open listeners
  grid.querySelectorAll('.insight-card').forEach(card => {
    const openArticle = () => {
      const id = card.getAttribute('data-article');
      const article = insightsData.find(a => a.id === id);
      if (article) openArticleModal(article);
    };
    card.addEventListener('click', openArticle);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openArticle(); });
  });

  setTimeout(triggerFadeIns, 60);
}

// â”€â”€â”€ Article Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const articleModal = document.getElementById('articleModal');
const articleModalContent = document.getElementById('articleModalContent');
const articleCloseBtn = document.getElementById('articleCloseBtn');
const articleModalBackdrop = document.getElementById('articleModalBackdrop');

function openArticleModal(article) {
  if (!articleModal || !articleModalContent) return;
  articleModalContent.innerHTML = article.content;
  articleModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeArticleModal() {
  if (!articleModal) return;
  articleModal.classList.remove('open');
  document.body.style.overflow = '';
}

if (articleCloseBtn) articleCloseBtn.addEventListener('click', closeArticleModal);
if (articleModalBackdrop) articleModalBackdrop.addEventListener('click', closeArticleModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeArticleModal(); });

// â”€â”€â”€ Scroll: Nav elevation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  if (window.scrollY > 20) {
    nav.style.background = 'rgba(7,8,11,0.96)';
  } else {
    nav.style.background = 'rgba(7,8,11,0.88)';
  }
});

// ─── Initialize ────────────────────────────────────────────
showPage('home');

// ============================================
//  TEXT ANIMATION ENGINE
// ============================================

const HACK_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*<>/|[]{}';

// 1. Hack / Glitch Scramble
function hackText(element, opts) {
  if (!element) return;
  const duration = (opts && opts.duration) || 1400;
  const delay    = (opts && opts.delay)    || 0;
  const original = element.getAttribute('data-hack') || element.textContent;
  element.setAttribute('data-hack', original);
  const chars = original.split('');
  const totalSteps = chars.length * 8;
  const stepMs = Math.max(duration / totalSteps, 16);
  let step = 0;

  element.innerHTML = chars.map((c) =>
    '<span class="hack-char dim" data-orig="' + (c === ' ' ? '\u00A0' : c) + '">' + (c === ' ' ? '\u00A0' : '_') + '</span>'
  ).join('');
  const spans = element.querySelectorAll('.hack-char');

  setTimeout(function() {
    const iv = setInterval(function() {
      step++;
      const revealed = Math.floor(step / 8);
      spans.forEach(function(sp, i) {
        if (i < revealed) {
          sp.textContent = sp.dataset.orig;
          sp.classList.remove('scrambling', 'dim');
        } else if (i === revealed) {
          sp.textContent = HACK_CHARS[Math.floor(Math.random() * HACK_CHARS.length)];
          sp.classList.add('scrambling');
          sp.classList.remove('dim');
        } else {
          sp.textContent = Math.random() > 0.55 ? HACK_CHARS[Math.floor(Math.random() * HACK_CHARS.length)] : '_';
          sp.classList.add('dim');
          sp.classList.remove('scrambling');
        }
      });
      if (revealed >= chars.length) {
        clearInterval(iv);
        spans.forEach(function(sp) { sp.textContent = sp.dataset.orig; sp.classList.remove('scrambling', 'dim'); });
      }
    }, stepMs);
  }, delay);
}

// 2. Typewriter
function typewriterEffect(element, opts) {
  if (!element) return;
  const speed = (opts && opts.speed) || 45;
  const delay = (opts && opts.delay) || 0;
  const original = element.getAttribute('data-typewriter') || element.textContent;
  element.setAttribute('data-typewriter', original);
  element.textContent = '';
  element.classList.add('typewriter-el');
  let i = 0;
  setTimeout(function() {
    const iv = setInterval(function() {
      element.textContent += original[i]; i++;
      if (i >= original.length) {
        clearInterval(iv);
        element.classList.remove('typewriter-el');
        element.classList.add('typewriter-done');
      }
    }, speed);
  }, delay);
}

// 3. Slide-from-left IntersectionObserver
function initSlideLeft() {
  const obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.page.active .slide-left').forEach(function(el) { obs.observe(el); });
}

// 4. Section-title underline observer
function initSectionTitleAnim() {
  const obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.page.active .section-title-anim').forEach(function(el) { obs.observe(el); });
}

// 5. Boot hero animations
function runHeroAnimations() {
  // Subtitle — hack scramble
  var sub = document.querySelector('#page-home .hero-subtitle');
  if (sub) hackText(sub, { duration: 1100, delay: 500 });

  // Command — typewriter
  var cmd = document.querySelector('#page-home .cmd-text');
  if (cmd) typewriterEffect(cmd, { speed: 55, delay: 1100 });

  // Section labels — neon flicker class
  document.querySelectorAll('.section-label').forEach(function(el) { el.classList.add('neon-flicker'); });

  // Section titles — slide + underline
  document.querySelectorAll('#page-home .section-title').forEach(function(el) {
    el.classList.add('slide-left', 'section-title-anim');
  });

  // Path titles — staggered slide
  document.querySelectorAll('#page-home .path-title').forEach(function(el, i) {
    el.classList.add('slide-left');
    el.setAttribute('data-delay', String((i % 3) + 1));
  });

  // Feature h3 — staggered slide
  document.querySelectorAll('#page-home .feature-card h3').forEach(function(el, i) {
    el.classList.add('slide-left');
    el.setAttribute('data-delay', String((i % 3) + 1));
  });

  initSlideLeft();
  initSectionTitleAnim();
}

// 6. Glitch init for inner page titles
function initGlitchTitles() {
  document.querySelectorAll('.glitch-title').forEach(function(el) {
    if (!el.dataset.text) el.dataset.text = el.textContent.trim();
  });
}

// Re-observe on page switch
document.addEventListener('click', function() {
  requestAnimationFrame(function() { initSlideLeft(); initSectionTitleAnim(); });
});

// Boot on load
window.addEventListener('load', function() {
  runHeroAnimations();
  initGlitchTitles();
});
