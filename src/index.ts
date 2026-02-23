const PORT = parseInt(process.env.PORT || "3000");

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>superhigh.dev — AST-Aware Codebase Intelligence for LLMs</title>
  <meta name="description" content="A technique for large-scale LLM-driven development: AST-aware fusion of supergraph + superflows + superschema into semantic domain blocks.">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🔮</text></svg>">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');

    :root {
      --bg: #09090b;
      --surface: #111113;
      --border: #1e1e22;
      --border-bright: #2a2a30;
      --fg: #e4e4e7;
      --fg2: #a1a1aa;
      --fg3: #52525b;
      --violet: #a78bfa;
      --violet-dim: #7c3aed;
      --violet-bg: rgba(167,139,250,0.06);
      --violet-border: rgba(167,139,250,0.15);
      --cyan: #67e8f9;
      --cyan-dim: #22d3ee;
      --green: #4ade80;
      --amber: #fbbf24;
      --pink: #f472b6;
      --red: #f87171;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }

    body {
      font-family: 'Inter', -apple-system, sans-serif;
      background: var(--bg);
      color: var(--fg);
      line-height: 1.6;
      overflow-x: hidden;
    }

    .mono { font-family: 'IBM Plex Mono', monospace; }

    .container { max-width: 900px; margin: 0 auto; padding: 0 24px; }

    /* ═══ Nav ═══ */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(9,9,11,0.85);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
      height: 52px;
      display: flex; align-items: center; justify-content: center;
      padding: 0 24px;
    }
    nav .inner {
      max-width: 900px; width: 100%;
      display: flex; align-items: center; justify-content: space-between;
    }
    .logo {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 16px; font-weight: 700;
      color: var(--fg); text-decoration: none;
    }
    .logo span { color: var(--violet); }
    nav a { color: var(--fg3); text-decoration: none; font-size: 13px; }
    nav a:hover { color: var(--fg2); }
    .nav-links { display: flex; gap: 24px; align-items: center; }

    /* ═══ Hero ═══ */
    .hero {
      padding: 140px 0 80px;
      text-align: center;
    }
    .badge {
      display: inline-block;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px; font-weight: 500;
      color: var(--violet);
      background: var(--violet-bg);
      border: 1px solid var(--violet-border);
      padding: 4px 14px;
      border-radius: 100px;
      margin-bottom: 28px;
      letter-spacing: 0.5px;
    }
    h1 {
      font-size: clamp(36px, 5vw, 56px);
      font-weight: 700;
      letter-spacing: -1.5px;
      line-height: 1.1;
      margin-bottom: 20px;
    }
    h1 .grad {
      background: linear-gradient(135deg, var(--violet), var(--cyan));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero-sub {
      font-size: 17px; color: var(--fg2);
      max-width: 620px; margin: 0 auto 40px;
      line-height: 1.7;
    }

    /* ═══ Diagram ═══ */
    .diagram-wrap {
      max-width: 720px; margin: 0 auto 80px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
    }
    .diagram-bar {
      display: flex; align-items: center; gap: 8px;
      padding: 10px 16px;
      background: rgba(0,0,0,0.3);
      border-bottom: 1px solid var(--border);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px; color: var(--fg3);
    }
    .diagram-dots { display: flex; gap: 5px; }
    .diagram-dots span { width: 10px; height: 10px; border-radius: 50%; }
    .diagram-dots .r { background: #ef4444; }
    .diagram-dots .y { background: #eab308; }
    .diagram-dots .g { background: #22c55e; }
    .diagram-body {
      padding: 28px 24px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 13px;
      line-height: 1.7;
      color: var(--fg2);
      white-space: pre;
      overflow-x: auto;
    }
    .d-v { color: var(--violet); }
    .d-c { color: var(--cyan); }
    .d-g { color: var(--green); }
    .d-a { color: var(--amber); }
    .d-p { color: var(--pink); }
    .d-r { color: var(--red); }
    .d-w { color: var(--fg); }
    .d-d { color: var(--fg3); }

    /* ═══ Section ═══ */
    section { padding: 80px 0; }
    .section-label {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px; font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--violet);
      margin-bottom: 12px;
    }
    h2 {
      font-size: clamp(24px, 3vw, 36px);
      font-weight: 700;
      letter-spacing: -0.5px;
      margin-bottom: 12px;
    }
    .section-desc {
      font-size: 16px; color: var(--fg2);
      max-width: 600px;
      margin-bottom: 48px;
      line-height: 1.7;
    }

    /* ═══ The Problem ═══ */
    .problem-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }
    .problem-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 24px;
    }
    .problem-card .label {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px; font-weight: 600;
      margin-bottom: 8px;
      letter-spacing: 0.5px;
    }
    .problem-card h3 {
      font-size: 16px; font-weight: 600;
      margin-bottom: 8px;
    }
    .problem-card p { font-size: 13px; color: var(--fg2); line-height: 1.6; }
    .c-cyan .label { color: var(--cyan); }
    .c-green .label { color: var(--green); }
    .c-amber .label { color: var(--amber); }

    /* ═══ Superlink ═══ */
    .fusion-box {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 32px;
      margin-bottom: 24px;
    }
    .fusion-box h3 {
      font-size: 18px; font-weight: 600;
      margin-bottom: 16px;
      display: flex; align-items: center; gap: 10px;
    }
    .fusion-box h3 .icon { font-size: 22px; }
    .fusion-box p { font-size: 14px; color: var(--fg2); line-height: 1.7; }
    .fusion-box .highlight {
      color: var(--violet);
      font-weight: 600;
    }

    /* ═══ Domain block example ═══ */
    .domain-example {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      overflow: hidden;
      margin: 32px 0;
    }
    .domain-header {
      padding: 12px 20px;
      background: rgba(167,139,250,0.05);
      border-bottom: 1px solid var(--border);
      font-family: 'IBM Plex Mono', monospace;
      font-size: 13px;
      font-weight: 600;
      color: var(--violet);
    }
    .domain-body {
      padding: 20px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12.5px;
      line-height: 1.8;
      color: var(--fg2);
    }

    /* ═══ How It Works ═══ */
    .steps {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }
    .step {
      display: flex; gap: 20px;
      align-items: flex-start;
    }
    .step-n {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 14px; font-weight: 700;
      color: var(--violet);
      min-width: 28px;
      height: 28px;
      display: flex; align-items: center; justify-content: center;
      border: 1px solid var(--violet-border);
      border-radius: 6px;
      background: var(--violet-bg);
    }
    .step h3 { font-size: 16px; font-weight: 600; margin-bottom: 4px; }
    .step p { font-size: 14px; color: var(--fg2); line-height: 1.6; }

    /* ═══ Code ═══ */
    .code-section { text-align: center; }
    .code-block {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 24px;
      text-align: left;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 13px;
      line-height: 1.8;
      color: var(--fg2);
      max-width: 500px;
      margin: 32px auto 0;
    }

    /* ═══ Result ═══ */
    .result-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-top: 32px;
    }
    .result-card {
      padding: 20px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
    }
    .result-card .num {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 28px; font-weight: 700;
      margin-bottom: 4px;
    }
    .result-card .num.violet { color: var(--violet); }
    .result-card .num.cyan { color: var(--cyan); }
    .result-card .num.green { color: var(--green); }
    .result-card .num.amber { color: var(--amber); }
    .result-card p { font-size: 13px; color: var(--fg2); }

    /* ═══ CTA ═══ */
    .cta {
      text-align: center;
      padding: 100px 0;
      border-top: 1px solid var(--border);
    }
    .cta h2 { margin-bottom: 12px; }
    .cta p { font-size: 16px; color: var(--fg2); margin-bottom: 32px; }
    .btn {
      display: inline-block;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 14px; font-weight: 600;
      padding: 12px 28px;
      border-radius: 8px;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-primary {
      background: var(--violet-dim);
      color: #fff;
      border: 1px solid var(--violet);
    }
    .btn-primary:hover { background: var(--violet); transform: translateY(-1px); }
    .btn-ghost {
      background: transparent;
      color: var(--fg);
      border: 1px solid var(--border);
      margin-left: 12px;
    }
    .btn-ghost:hover { border-color: var(--fg3); }

    /* ═══ Footer ═══ */
    footer {
      padding: 32px 0;
      border-top: 1px solid var(--border);
      text-align: center;
      font-size: 12px;
      color: var(--fg3);
    }
    footer a { color: var(--fg3); text-decoration: none; }
    footer a:hover { color: var(--fg2); }

    @media (max-width: 700px) {
      .problem-grid { grid-template-columns: 1fr; }
      .result-grid { grid-template-columns: 1fr; }
      .hero { padding: 110px 0 60px; }
      .diagram-body { font-size: 11px; }
    }
  </style>
</head>
<body>

<nav>
  <div class="inner">
    <a href="/" class="logo">super<span>high</span>.dev</a>
    <div class="nav-links">
      <a href="#problem">Problem</a>
      <a href="#technique">Technique</a>
      <a href="#how">How It Works</a>
      <a href="https://github.com/99-cooking/superhigh.dev" target="_blank">GitHub</a>
    </div>
  </div>
</nav>

<div class="container">

  <section class="hero">
    <div class="badge">AST-AWARE CODEBASE INTELLIGENCE</div>
    <h1>Stop feeding LLMs<br><span class="grad">flat file dumps.</span></h1>
    <p class="hero-sub">superhigh fuses your module graph, API flows, and data schemas into semantic domain blocks — giving LLMs structured, high-density context instead of disconnected lists.</p>

    <div class="diagram-wrap">
      <div class="diagram-bar">
        <div class="diagram-dots"><span class="r"></span><span class="y"></span><span class="g"></span></div>
        superlink.txt — domain: guilds
      </div>
      <div class="diagram-body">
<span class="d-v">╔══ DOMAIN: guilds ══════════════════════════════════╗</span>
<span class="d-d">│</span>
<span class="d-d">│</span> <span class="d-c">ENDPOINTS</span>
<span class="d-d">│</span>  POST  /guilds                <span class="d-d">→ createGuild</span>
<span class="d-d">│</span>  GET   /guilds/:id            <span class="d-d">→ getGuild</span>
<span class="d-d">│</span>  PATCH /guilds/:id            <span class="d-d">→ updateGuild</span>
<span class="d-d">│</span>  Hook  onGuildCreated         <span class="d-d">→ provisioning</span>
<span class="d-d">│</span>
<span class="d-d">│</span> <span class="d-g">MODULES</span>  <span class="d-d">(via AST import graph)</span>
<span class="d-d">│</span>  guild.routes.ts  <span class="d-d">→</span> guild.controller.ts  <span class="d-d">→</span> guild.model.ts
<span class="d-d">│</span>  guild.service.ts <span class="d-d">→</span> guild.repository.ts
<span class="d-d">│</span>
<span class="d-d">│</span> <span class="d-a">SCHEMAS</span>
<span class="d-d">│</span>  GuildSchema        <span class="d-d">(Zod)</span>
<span class="d-d">│</span>  guilds             <span class="d-d">(Drizzle table)</span>
<span class="d-d">│</span>  guild:*            <span class="d-d">(Redis pattern)</span>
<span class="d-d">│</span>  GuildResponse      <span class="d-d">(TS type)</span>
<span class="d-d">│</span>
<span class="d-v">╚════════════════════════════════════════════════════╝</span></div>
    </div>
  </section>

  <!-- Problem -->
  <section id="problem">
    <div class="section-label">The Problem</div>
    <h2>Three views. Zero connection.</h2>
    <p class="section-desc">Existing codebase audit tools produce complementary but disconnected outputs. LLMs get flat lists with no semantic grouping.</p>

    <div class="problem-grid">
      <div class="problem-card c-cyan">
        <div class="label">SUPERGRAPH</div>
        <h3>Module Dependencies</h3>
        <p>Package-level dependency graph. Knows which modules import what — but nothing about APIs or data.</p>
      </div>
      <div class="problem-card c-green">
        <div class="label">SUPERFLOWS</div>
        <h3>API Endpoints</h3>
        <p>Routes, operations, hooks, middleware chains. Knows the surface area — but not the implementation graph.</p>
      </div>
      <div class="problem-card c-amber">
        <div class="label">SUPERSCHEMA</div>
        <h3>Data Layer</h3>
        <p>Zod schemas, Drizzle tables, Redis keys, TypeScript types. Knows the shape — but not where it's used.</p>
      </div>
    </div>
  </section>

  <!-- Technique -->
  <section id="technique">
    <div class="section-label">The Technique</div>
    <h2>Superlink: AST-aware domain fusion</h2>
    <p class="section-desc">Superlink reads the AST import graph from each package's <code class="mono" style="color:var(--violet)">map.json</code>, groups everything by semantic domain, and produces one unified context block per domain.</p>

    <div class="fusion-box">
      <h3><span class="icon">🔗</span> The Fusion</h3>
      <p>Each package's <code class="mono highlight">map.json</code> contains an <code class="mono highlight">internalDeps</code> field — the actual import edges within that package: route → controller → model. Superlink follows these edges to place every module in its <span class="highlight">true semantic domain</span> rather than guessing from file names. Schemas, tables, and Redis keys are matched to the same domain via name-prefix heuristics.</p>
    </div>

    <div class="fusion-box">
      <h3><span class="icon">📦</span> 1 Block Per Domain</h3>
      <p>Instead of 3 separate flat lists (graph + flows + schema), you get <span class="highlight">1 structured block per domain</span>: endpoints → modules → schemas → tables → redis. Lower <span class="highlight">Kolmogorov complexity</span>, better LLM context efficiency. The model sees the full picture of each domain in one read.</p>
    </div>

    <div class="result-grid">
      <div class="result-card">
        <div class="num violet">3 → 1</div>
        <p>Three disconnected views fused into one semantic map</p>
      </div>
      <div class="result-card">
        <div class="num cyan">~60%</div>
        <p>Reduction in context tokens for domain-specific queries</p>
      </div>
      <div class="result-card">
        <div class="num green">AST</div>
        <p>Real import edges, not filename heuristics</p>
      </div>
      <div class="result-card">
        <div class="num amber">Zero</div>
        <p>Manual annotation needed — fully automatic from source</p>
      </div>
    </div>
  </section>

  <!-- How It Works -->
  <section id="how">
    <div class="section-label">Process</div>
    <h2>How it works</h2>
    <p class="section-desc">Four steps from raw codebase to LLM-optimized context.</p>

    <div class="steps">
      <div class="step">
        <div class="step-n">1</div>
        <div>
          <h3>Audit</h3>
          <p>Run the three source scripts to generate <code class="mono" style="color:var(--violet)">map.json</code> per package, <code class="mono" style="color:var(--cyan)">superflows.json</code>, and <code class="mono" style="color:var(--amber)">superschema.json</code>.</p>
        </div>
      </div>
      <div class="step">
        <div class="step-n">2</div>
        <div>
          <h3>Parse AST Edges</h3>
          <p>Read <code class="mono" style="color:var(--violet)">internalDeps</code> from each map.json — the actual import graph within each package. Route → controller → model edges.</p>
        </div>
      </div>
      <div class="step">
        <div class="step-n">3</div>
        <div>
          <h3>Domain Clustering</h3>
          <p>Group modules by following import chains. Match schemas, tables, and Redis keys to domains via name-prefix heuristics. Each cluster = one semantic domain.</p>
        </div>
      </div>
      <div class="step">
        <div class="step-n">4</div>
        <div>
          <h3>Emit Superlink</h3>
          <p>Write <code class="mono" style="color:var(--violet)">superlink.txt</code> — one structured block per domain with endpoints, modules, schemas, tables, and Redis keys. Ready for LLM context injection.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Usage -->
  <section class="code-section">
    <div class="section-label">Usage</div>
    <h2>One command</h2>
    <div class="code-block">
      <span style="color:var(--fg3)"># Generate from existing audit data</span><br>
      <span style="color:var(--green)">$</span> <span style="color:var(--fg)">bun superlink.ts</span><br><br>
      <span style="color:var(--fg3)"># Re-run all source scripts first</span><br>
      <span style="color:var(--green)">$</span> <span style="color:var(--fg)">bun superlink.ts</span> <span style="color:var(--amber)">--fresh</span><br><br>
      <span style="color:var(--fg3)"># Custom output path</span><br>
      <span style="color:var(--green)">$</span> <span style="color:var(--fg)">bun superlink.ts</span> <span style="color:var(--amber)">--out</span> context/superlink.txt
    </div>
  </section>

  <!-- CTA -->
  <section class="cta">
    <h2>Give your LLM the full picture.</h2>
    <p>Stop losing context to flat file dumps. Start thinking in domains.</p>
    <a href="https://github.com/99-cooking/superhigh.dev" target="_blank" class="btn btn-primary">View on GitHub</a>
    <a href="#technique" class="btn btn-ghost">Read the Paper</a>
  </section>

  <footer>
    <p>superhigh.dev &mdash; AST-aware codebase intelligence &mdash; <a href="https://github.com/99-cooking/superhigh.dev">GitHub</a></p>
  </footer>

</div>

</body>
</html>`;

Bun.serve({
  port: PORT,
  fetch(req) {
    return new Response(HTML, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  },
});

console.log("superhigh.dev running on port " + PORT);
