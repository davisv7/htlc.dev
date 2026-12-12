---
title: "about"
date: 2026-12-11
---

<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">

<style>
  .resume {
    --sub: color-mix(in srgb, var(--foreground) 55%, transparent);
    --rule: color-mix(in srgb, var(--foreground) 22%, transparent);
    --tagline-bg: color-mix(in srgb, var(--accent) 10%, transparent);
    --mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
    font-family: var(--mono);
    font-size: 0.833em;
    line-height: 1.5;
  }
  .resume header { margin-bottom: 0.6em; }
  .resume h1 { font-size: 1.5em; font-weight: 700; margin: 0 0 0.2em 0; letter-spacing: 0.08em; }
  .resume #terminal-boot {
    font-family: var(--mono);
    color: var(--sub);
    font-size: 1em;
    margin: 0 0 0.8em 0;
    letter-spacing: 0;
    min-height: 1.5em;
  }
  .resume #terminal-boot .cursor {
    display: inline-block;
    width: 0.6ch;
    height: 0.9em;
    background: var(--foreground);
    vertical-align: middle;
    margin-left: 1px;
    margin-bottom: 0.1em;
    animation: resume-blink 1s step-end infinite;
  }
  @keyframes resume-blink { 50% { opacity: 0; } }
  .resume.js-loading > *:not(#terminal-boot) { opacity: 0; }
  .resume > *:not(#terminal-boot) { transition: opacity 400ms ease; }
  .resume > .print-link-row { transition: opacity 500ms ease 1500ms !important; margin: 0; }
  .resume .subtitle { font-size: 1em; color: var(--sub); margin-bottom: 0.4em; }
  .resume .subtitle::before { content: ":: "; color: var(--accent); }
  .resume .contact { color: var(--sub); font-size: 0.95em; margin-top: 0.5em; }
  .resume .contact span { display: block; }
  .resume .contact span::before { content: ":: "; color: var(--accent); }
  .resume .tagline { margin: 1em 0 0.8em 0; font-size: 1em; padding: 0.6em 0.8em; background: var(--tagline-bg); border-left: 3px solid var(--accent); }
  .resume h2 {
    display: flex;
    align-items: center;
    gap: 0.6em;
    font-size: 1em;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin: 1.5em 0 0.5em 0;
    color: var(--accent);
  }
  .resume h2::before,
  .resume h2::after {
    content: "";
    flex: 1;
    height: 0.35em;
    background:
      linear-gradient(var(--rule), var(--rule)) 0 0 / 100% 1px no-repeat,
      linear-gradient(var(--rule), var(--rule)) 0 100% / 100% 1px no-repeat;
  }
  .resume .role {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-top: 0.9em;
  }
  .resume .role .title { font-weight: 700; font-size: 1em; }
  .resume .role .title::before { content: "▸ "; color: var(--accent); }
  .resume .role .dates { color: var(--sub); font-size: 0.95em; }
  .resume .role .dates::before { content: "["; color: var(--sub); }
  .resume .role .dates::after { content: "]"; color: var(--sub); }
  .resume .role-sub {
    color: var(--sub);
    font-size: 0.95em;
    margin: 0.1em 0 0.3em 1.3em;
  }
  .resume ul { margin: 0.15em 0 0.3em 2em; padding: 0; list-style: none; }
  .resume li { margin: 0.2em 0; padding-left: 1em; position: relative; }
  .resume ul li:not(:empty)::before { content: "-"; position: absolute; left: 0; color: var(--accent); font-weight: 700; }
  .resume ul.plain { margin-left: 0; }
  .resume ul.plain li { padding-left: 1.3em; }
  .resume ul.plain li:not(:empty)::before { content: "▸"; left: 0; }
  .resume .pubs li { margin: 0.4em 0; }
  .resume .pubs .ptitle { font-weight: 500; }
  .resume .pubs .meta { color: var(--sub); font-size: 0.95em; }
  .resume .skills { display: grid; grid-template-columns: max-content 1fr; column-gap: 0.9em; row-gap: 0.25em; }
  .resume .skills p { display: contents; margin: 0; }
  .resume .skills .k { font-weight: 700; color: var(--accent); font-size: 0.9em; text-transform: uppercase; letter-spacing: 0.1em; }
  .resume .skills .k::before { content: "["; }
  .resume .skills .k::after { content: "]"; }
  .resume a { color: var(--accent); text-decoration: none; }
  .resume a:hover { text-decoration: underline; }
  .resume strong { color: var(--foreground); font-weight: 700; }
  .resume .print-link {
    display: block;
    width: max-content;
    margin: 0.3em auto 0.8em auto;
    color: var(--accent);
    font-size: 0.95em;
    text-decoration: none;
    border: 1px dashed color-mix(in srgb, var(--accent) 55%, transparent);
    padding: 0.35em 0.8em;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .resume .print-link:hover {
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    border-style: solid;
    text-decoration: none;
  }
  @media print {
    :root, :root[data-theme="dark"], :root[data-theme="light"] {
      --background: #fff;
      --foreground: #111;
      --accent: #a85a0c;
    }
    body { background: #fff; color: #111; }
    .resume h2::before, .resume h2::after { content: ""; }
    .print-link { display: none; }
  }
</style>

<div class="resume js-loading">

<div id="terminal-boot">$ <span id="typed"></span><span class="cursor"></span></div>

<header>
  <h1>Vincent Davis</h1>
  <div class="subtitle">Senior Software Engineer</div>
  <div class="contact">
    <span><a href="tel:+18288176193">+1 (828) 817-6193</a></span>
    <span><a href="mailto:vincentmdavis@protonmail.com">vincentmdavis@protonmail.com</a></span>
    <span><a href="https://github.com/davisv7">github.com/davisv7</a></span>
    <span>Rutherfordton, NC</span>
  </div>
</header>

<p class="tagline">
  Five years in payments and distributed systems, primarily on the Bitcoin Lightning Network. Built ML systems at Amboss that have since routed $16M+ in Lightning payments. Four research papers and one U.S. patent in applied ML for payment networks.
</p>

<p class="print-link-row"><a class="print-link" href="/about/one-pager.html" rel="nofollow">looking for the one-pager?</a></p>

<h2>Experience</h2>

<div class="role">
  <span class="title">Independent Software Engineer</span>
  <span class="dates">Sep 2026 – Present</span>
</div>
<div class="role-sub">Remote — building infrastructure for Bitcoin operators and LLM agent systems.</div>
<ul>
  <li>Built <strong>slice</strong>, a software factory that runs independent coding agents under systemd, with Nix builds, Vault-managed secrets, and inter-agent coordination over Matrix.</li>
  <li>Built <strong>rolph</strong>, a phone-farm SDK and web control panel for leasing USB-attached Android devices; supports scripted UI automation, screen capture, and parallel test execution.</li>
  <li>Released <a href="https://github.com/wactario/eddy"><strong>eddy</strong></a>, a free circular-rebalancing service for Lightning Network node operators.</li>
  <li>Wrote <strong>orbweaver</strong>, a daemon that probabilistically infers the destination of forwarded Lightning payments from local forwarding metadata.</li>
  <li>Studied hardware-wallet internals after the <a href="https://www.trmlabs.com/resources/blog/the-largest-hardware-wallet-exploit-of-2026-inside-the-usd-116-million-coldcard-hack">Cold Card incident</a> by porting Bitcoin wallet software to the <a href="https://github.com/davisv7/2DS-wallet">Nintendo 2DSXL</a>, <a href="https://github.com/davisv7/ti84-wallet">TI-84</a>, and <a href="https://github.com/lnbits/hardware-wallet/pull/35">Lilygo T-Display S3 AMOLED</a> (embedded C).</li>
</ul>

<div class="role">
  <span class="title">Paternity Leave</span>
  <span class="dates">Mar 2026 – Aug 2026</span>
</div>

<div class="role">
  <span class="title">Senior Data Scientist</span>
  <span class="dates">Jun 2023 – Feb 2026</span>
</div>
<div class="role-sub"><a href="https://amboss.tech/">Amboss Technologies</a> · Nashville, TN (Remote)</div>
<ul>
  <li>Owned <strong>Hydro</strong>, the decision engine behind <a href="https://amboss.tech/magma">Magma</a>'s autonomous channel sales. Automates inbound-channel selection, replacing the prior manual user-pick flow. Originally shipped as a standalone subscription product.</li>
  <li>Designed and shipped <strong>Intelligent Pathfinding</strong>, the routing engine Amboss uses to pay out sellers over the Lightning Network once a Magma channel sale's escrow releases.</li>
  <li>Built the decision layer inside <a href="https://amboss.tech/rails"><strong>Rails</strong></a>, Amboss's Lightning yield product: a declarative state machine coordinating liquidity operations across 21 subscriber nodes at $5.5M peak AUM.</li>
  <li>Implemented a GraphQL client that drove node automation, liquidity purchasing, and network simulations.</li>
  <li>Developed and operated Airflow pipelines for ETL, model retraining, and network-reliability simulations on sampled network state.</li>
</ul>

<div class="role">
  <span class="title">Software Developer</span>
  <span class="dates">Aug 2022 – Jun 2023</span>
</div>
<div class="role-sub"><a href="https://poweredbyibex.io/">IBEX</a> · Miami, FL (Remote)</div>
<ul>
  <li>Replaced a third-party on-chain payment processor with an in-house service (Bitcoin address generation, balance validation, transaction submission) days before the vendor shut down.</li>
  <li>Implemented Lightning Addresses.</li>
</ul>

<h2>Publications</h2>
<ul class="pubs">
  <li>
    V. Singh, M. Khanzadeh, <strong>V. Davis</strong>, H. Rush, E. Rossi, J. Shrader, P. Lio'.
    <span class="ptitle">Bayesian Binary Search.</span>
    <span class="meta"><em>Algorithms</em> (MDPI, peer-reviewed), <a href="https://doi.org/10.3390/a18080452">doi:10.3390/a18080452</a>, 2025. Statistical-learning + probabilistic ML framework for binary search; applied to Lightning channel probing.</span>
  </li>
  <li>
    <strong>V. Davis</strong>, E. Rossi, V. Singh.
    <span class="ptitle">Channel Balance Interpolation in the Lightning Network via Machine Learning.</span>
    <span class="meta">IEEE International Conference on Blockchain and Cryptocurrency (ICBC 2025), Pisa, Italy. arXiv:2405.12087. ML models predicting hidden channel balances from network features; +10% over baseline.</span>
  </li>
  <li>
    H. Rush, <strong>V. Davis</strong>, S. Antonelli, V. Singh, J. Shrader, E. Rossi.
    <span class="ptitle">MPFlow: Learning Budgeted Max-Flow Optimization on the Lightning Network with Deep Graph Reinforcement Learning.</span>
    <span class="meta">arXiv:2607.08703, 2026. Graph-RL for channel placement; deployed in production, routing $16M+ in cumulative payment volume.</span>
  </li>
  <li>
    <strong>V. Davis</strong>.
    <span class="ptitle">Learning a Scalable Algorithm for Improving Betweenness in the Lightning Network.</span>
    <span class="meta">4th International Conference on Blockchain Computing and Applications (BCCA 2022), San Antonio, TX, 2022. <a href="https://ieeexplore.ieee.org/document/9922233">ieeexplore.ieee.org/document/9922233</a>. Based on M.S. thesis.</span>
  </li>
</ul>

<h2>Patents</h2>
<ul class="pubs">
  <li>
    <strong>V. Davis</strong>, V. Singh, J. Shrader, A. Potdevin.
    <span class="ptitle">Techniques for Identifying Optimal Routing Paths for Performing Transactions Between Nodes.</span>
    <span class="meta">U.S. Patent <a href="https://patents.google.com/patent/US12732449B2/en">12,732,449 B2</a>, granted Sep 8, 2026. Assigned to Amboss Technologies Inc.</span>
  </li>
</ul>

<h2>Talks &amp; Presentations</h2>
<ul class="pubs">
  <li>
    <span class="ptitle">Exploring the Lightning Network with Memgraph.</span>
    <span class="meta">Presented at BitBlockBoom 2024 (<a href="https://www.youtube.com/watch?v=gjRjUlAWiMQ">video</a>), the Memgraph Community Call, July 2024 (<a href="https://www.youtube.com/watch?v=y_BllaL-QLQ">video</a>), and the Kansas City Lightning Summit, September 6, 2025 — updated with new case studies (<a href="https://www.youtube.com/watch?v=KUOQvxY7QvE">video</a>).</span>
  </li>
  <li>
    <span class="ptitle">Channel Balance Interpolation in the Lightning Network via Machine Learning.</span>
    <span class="meta">IEEE ICBC 2025, Pisa, Italy.</span>
  </li>
  <li>
    <span class="ptitle">Next-Gen Auto-Pilot for Lightning Nodes.</span>
    <span class="meta"><a href="https://btcpp.dev/ba24">bitcoin++ Buenos Aires 2024</a> (payments edition), Feb 22–24, 2024. Abstracting channel management and payment reliability via automated node operation.</span>
  </li>
  <li>
    <span class="ptitle">Learning a Scalable Algorithm for Improving Betweenness in the Lightning Network.</span>
    <span class="meta">Presented at BCCA 2022, San Antonio, TX (see Publications).</span>
  </li>
</ul>

<h2>Education</h2>

<div class="role">
  <span class="title">M.S. in Computer Science</span>
  <span class="dates">Aug 2019 – Dec 2022</span>
</div>
<div class="role-sub"><a href="https://www.uky.edu/">University of Kentucky</a> · Lexington, KY</div>
<ul>
  <li>GPA 3.89. Teaching Assistantship with full tuition + stipend; Google NACME TA (Summer 2021).</li>
  <li>Thesis: <em>Learning a Scalable Algorithm for Improving Betweenness in the Lightning Network</em> (published at IEEE BCCA 2022).</li>
</ul>

<div class="role">
  <span class="title"><a href="https://chaincode.com/">Chaincode Labs</a> — Lightning Seminar</span>
  <span class="dates">2020</span>
</div>
<div class="role-sub">Selective cohort-based program on Lightning Network protocol internals</div>

<div class="role">
  <span class="title">B.A. Computer Science · B.A. Mathematics</span>
  <span class="dates">Aug 2015 – May 2019</span>
</div>
<div class="role-sub"><a href="https://www.berea.edu/">Berea College</a> · Berea, KY</div>
<ul>
  <li>GPA 3.63. 4-year full-tuition scholarship ($100,000).</li>
  <li>Teaching assistant for three years (Aug 2016 – May 2019) across CS coursework.</li>
  <li>Entrepreneurship for the Public Good Fellow (selective summer fellowship).</li>
  <li>Honor societies: Pi Mu Epsilon (mathematics), Epsilon Pi Tau (technology), Mortar Board (senior honor society).</li>
</ul>

<h2>Skills</h2>
<div class="skills">
  <p><span class="k">Languages</span>Python, Go</p>
  <p><span class="k">Backend</span>FastAPI, Flask, gRPC, GraphQL, RabbitMQ, Redis, PostgreSQL, SQLite, S3</p>
  <p><span class="k">Data / ML</span>Pandas, NumPy, PyTorch, Deep Graph Library, Airflow, Memgraph</p>
  <p><span class="k">Infra</span>Linux, Docker, Nix, systemd, Vault, Datadog</p>
  <p><span class="k">Agents</span>LLM agent orchestration, harness engineering</p>
</div>

<h2>Community</h2>
<ul class="plain">
  <li>Treasurer and webmaster, <a href="https://rutherfordcountybeekeepers.com/">Rutherford County Beekeepers Association</a>.</li>
  <li>Member, Hopewell–Hollis Ruritan Club (rural civic service organization).</li>
</ul>

</div>

<script>
// Terminal boot animation
(() => {
  const text = 'whoami';
  const typed = document.getElementById('typed');
  const resume = document.querySelector('.resume');
  const reveal = () => {
    typed.textContent = text;
    resume.classList.remove('js-loading');
  };
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal();
    return;
  }
  let i = 0;
  const type = () => {
    if (i < text.length) {
      typed.textContent += text[i++];
      setTimeout(type, 70 + Math.random() * 90);
    } else {
      setTimeout(() => resume.classList.remove('js-loading'), 350);
    }
  };
  document.addEventListener('click', reveal, { once: true });
  setTimeout(type, 400);
})();
</script>
