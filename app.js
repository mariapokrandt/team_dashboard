const state = {
  data: null,
  activeTab: "overview",
  projectStatus: "aktiv",
  segmentMode: "active",
  skillQuery: "",
  profileQuery: "",
  profileSegment: "all",
  projectQuery: "",
  projectSegment: "all",
  projectCluster: "all",
};

const byId = (id) => document.getElementById(id);

const blockMeta = {
  people: { color: "#8ca5ff", soft: "#dce3ff", label: "People" },
  process: { color: "#46dcff", soft: "#c2f2ff", label: "Process" },
  platform: { color: "#ebff59", soft: "#f7ffc7", label: "Platform" },
  aiToolsKnowhow: { color: "#1fba77", soft: "#dbf4e2", label: "AI Tools & Knowhow" },
  businessDevelopment: { color: "#ff8db2", soft: "#ffdce7", label: "Business Development" },
};

const matrixClassByBlock = {
  people: "cat-people",
  process: "cat-process",
  platform: "cat-platform",
  aiToolsKnowhow: "cat-foundation",
  businessDevelopment: "cat-business",
};

const targetPictureConfig = {
  headline: "USP: Transformation Delivery - 3 P's People, Process & Platform",
  prePhaseLabel: "Strategy & Operating Model (Pre-Phase)",
  bridgeLabel: "Organisational Development / Change / Trafo Office",
  segmentLabel: "Segments / Cluster",
  segmentNote: "Schwerpunkte und Fokusbranchen in den Segmenten und Clustern ergeben sich durch teamspezifische Referenzen und Kompetenzen.",
  footnote: "1 Pre-Phase, 2 Products, 3 Foundation",
  columns: {
    people: ["Coaching", "Enablement", "Communication"],
    process: ["Process analysis & evaluation", "Process modelling", "Process automation"],
    platform: ["Platform governance", "Steuerungsmodell", "Steering"],
  },
  foundations: [
    { id: "aiToolsKnowhow", label: "AI-Capability" },
    { id: "businessDevelopment", label: "Business Development" },
  ],
};

const matrixTaxonomy = [
  {
    id: "people",
    label: "PEOPLE",
    blockId: "people",
    items: [
      { label: "Change & Transformation", keys: ["change", "transformation", "adkar", "prosci"] },
      { label: "Coaching & Enablement", keys: ["coaching", "enablement", "learning", "knowledge"] },
      { label: "Communication & Storyline", keys: ["kommunikation", "communication", "storytelling", "prasentation", "praesent", "slide"] },
      { label: "Stakeholder Management", keys: ["stakeholder", "high level stakeholder"] },
      { label: "Leadership & Organisation", keys: ["leadership", "organisation", "organisations", "paradox", "luhmann"] },
      { label: "Workshop Design & Moderation", keys: ["workshop", "moderation", "facilitation", "konzeption"] },
      { label: "Krisen- & Konfliktfaehigkeit", keys: ["krisen", "crisis", "conflict"] },
    ],
  },
  {
    id: "process",
    label: "PROCESS",
    blockId: "process",
    items: [
      { label: "Agile Frameworks (SAFe / Scrum / LeSS)", keys: ["safe", "scrum", "less", "scaled agile", "agile skalierung"] },
      { label: "Flight Levels", keys: ["flight level"] },
      { label: "Requirements & Analyse", keys: ["requirements", "anforderung", "business analyse", "business analysis"] },
      { label: "Product Discovery & Service Design", keys: ["product discovery", "service design", "design thinking", "product management", "ownership"] },
      { label: "Process Modelling & BPMN", keys: ["bpmn", "process modeling", "process modelling"] },
      { label: "Process Mining & Optimierung", keys: ["process mining", "celonis", "prozessoptim", "optimization", "optimierung"] },
      { label: "Automatisierung & RPA", keys: ["automatisierung", "automation", "rpa"] },
      { label: "Delivery Execution", keys: ["agiles projektmanagement", "projektdokumentation", "dokumentation", "kotlin"] },
    ],
  },
  {
    id: "platform",
    label: "PLATFORM",
    blockId: "platform",
    items: [
      { label: "Portfolio & Program Management", keys: ["lean portfolio", "portfolio", "programmmanagement", "project management", "projektmanagement", "pmi", "ipma"] },
      { label: "Operating Model Design", keys: ["operating model", "target operating model", "operating models"] },
      { label: "Data Platform & Architecture", keys: ["data platform", "data architecture", "enterprise architecture", "eam", "it roadmaps"] },
      { label: "Governance & Compliance", keys: ["governance", "compliance", "dsgvo", "gdpr", "digital sovereignty", "public sector"] },
      { label: "Cloud, Integration & Migration", keys: ["cloud", "integration", "migration", "legacy", "erp", "ot it"] },
      { label: "Data Management & Quality", keys: ["data governance", "data management", "data quality", "analytics", "kpi"] },
      { label: "Steuerungssysteme", keys: ["steuerung", "roadmap", "platform governance"] },
    ],
  },
  {
    id: "aiToolsKnowhow",
    label: "AI & TOOLS FOUNDATION",
    blockId: "aiToolsKnowhow",
    items: [
      { label: "LLM Tooling (ChatGPT / Claude / Copilot)", keys: ["chatgpt", "claude", "github copilot", "microsoft copilot", "copilot"] },
      { label: "Prompt & Context Engineering", keys: ["prompt", "context", "context engineering"] },
      { label: "RAG & Knowledge Retrieval", keys: ["rag", "vector", "retrieval"] },
      { label: "Agentic Workflows (n8n)", keys: ["agentic", "n8n", "agent readiness"] },
      { label: "AI Literacy & Enablement", keys: ["ai literacy", "ki enablement", "ai enablement"] },
      { label: "Collaboration Platforms", keys: ["sharepoint", "knowledge management"] },
      { label: "Responsible AI", keys: ["ai act", "compliance", "governance"] },
    ],
  },
  {
    id: "businessDevelopment",
    label: "BUSINESS DEVELOPMENT",
    blockId: "businessDevelopment",
    items: [
      { label: "Storytelling & Kommunikation", keys: ["storytelling", "kommunikation", "unternehmenskommunikation", "prasent", "slide"] },
      { label: "AI Strategy & PAICE", keys: ["ki strategie", "ai strategy", "paice", "applied ai strategy"] },
      { label: "Go-to-Market & Wachstum", keys: ["cross selling", "folgegeschaft", "neukunden", "marktpositionierung"] },
      { label: "Operating Model Positionierung", keys: ["operating model", "target operating model"] },
      { label: "OKR & Zielsysteme", keys: ["okr", "goal setting", "okr kpi", "kpi"] },
      { label: "Offer & Proposal Development", keys: ["angebot", "proposal", "business case"] },
      { label: "Account Development", keys: ["kunden", "account", "stakeholder"] },
    ],
  },
];

function escapeHtml(raw) {
  return String(raw || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(isoString) {
  if (!isoString) return "";
  const dt = new Date(isoString);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function slugifyForSearch(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss")
    .toLowerCase();
}

function normalizeSkillToken(value) {
  return slugifyForSearch(value).replace(/[^a-z0-9]/g, "");
}

function prettifySkillName(name) {
  return String(name || "")
    .replaceAll("-", " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function matrixCategoryClass(blockId) {
  return matrixClassByBlock[blockId] || "cat-people";
}

function projectHitsForMode(project, mode) {
  const primaryHit = project.primarySegments?.[mode];
  if (primaryHit?.segment) return [primaryHit];
  return [];
}

function segmentIllustration(segment) {
  const illustrations = state.data.assets.illustrations;
  const key = slugifyForSearch(segment);
  if (key.includes("unzugeordnet")) return "./assets/illu_dominos_exxeta.png";
  if (key.includes("automotive")) return "./assets/illu_mobility.png";
  if (key.includes("energy")) return "./assets/illu_energy.png";
  if (key.includes("finance")) return "./assets/illu_strategy.png";
  if (key.includes("public")) return "./assets/illu_team.png";
  if (key.includes("industry")) return "./assets/illu_lamp.png";
  if (key.includes("transport")) return "./assets/illu_hosting.png";
  return illustrations.projectAccent || illustrations.projects;
}

function clusterIllustration(segment, cluster) {
  const key = slugifyForSearch(`${segment} ${cluster}`);
  if (key.includes("unzugeordnet")) return "./assets/illu_dominos_exxeta.png";
  if (key.includes("insurance") || key.includes("sparkassen") || key.includes("asset") || key.includes("bank")) return "./assets/illu_strategy.png";
  if (key.includes("mobility") || key.includes("automotive") || key.includes("leasing") || key.includes("nutzfahrzeuge")) return "./assets/illu_mobility.png";
  if (key.includes("energy") || key.includes("erneuerbare") || key.includes("netz")) return "./assets/illu_energy.png";
  if (key.includes("health") || key.includes("public") || key.includes("partner")) return "./assets/illu_team.png";
  if (key.includes("transport") || key.includes("logistik") || key.includes("shipping")) return "./assets/illu_hosting.png";
  if (key.includes("governance") || key.includes("strategy")) return "./assets/illu_lamp.png";
  return segmentIllustration(segment);
}

function setAssets() {
  const assets = state.data.assets;
  byId("brand-logo").src = assets.logo;
  byId("group-photo").src = assets.groupPhoto;
  byId("illu-overview").src = assets.illustrations.overview;
  byId("illu-matrix").src = assets.illustrations.matrix;
  byId("illu-profiles").src = assets.illustrations.profiles;
  byId("illu-projects").src = assets.illustrations.projects;
  if (byId("illu-target-picture")) {
    byId("illu-target-picture").src = "./assets/exxeta_GrowingBig_positiv.png";
  }
  byId("meta-version").textContent = "SHARE";
  byId("meta-generated").textContent = `Datenstand: ${formatDate(state.data.meta.generatedAt)}`;
}

function initFeedbackFab() {
  const fab = byId("feedback-fab");
  if (!fab) return;

  let pointerId = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let moved = false;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  fab.addEventListener("pointerdown", (event) => {
    pointerId = event.pointerId;
    const rect = fab.getBoundingClientRect();
    dragOffsetX = event.clientX - rect.left;
    dragOffsetY = event.clientY - rect.top;
    moved = false;
    fab.classList.add("dragging");
    fab.setPointerCapture(pointerId);
  });

  fab.addEventListener("pointermove", (event) => {
    if (pointerId !== event.pointerId) return;

    const rect = fab.getBoundingClientRect();
    const nextLeft = clamp(event.clientX - dragOffsetX, 8, window.innerWidth - rect.width - 8);
    const nextTop = clamp(event.clientY - dragOffsetY, 8, window.innerHeight - rect.height - 8);

    fab.style.left = `${nextLeft}px`;
    fab.style.top = `${nextTop}px`;
    fab.style.right = "auto";
    fab.style.bottom = "auto";

    moved = true;
    event.preventDefault();
  });

  const stopDrag = (event) => {
    if (pointerId !== event.pointerId) return;
    pointerId = null;
    fab.classList.remove("dragging");
  };

  fab.addEventListener("pointerup", stopDrag);
  fab.addEventListener("pointercancel", stopDrag);

  fab.addEventListener("click", (event) => {
    if (moved) {
      event.preventDefault();
      moved = false;
    }
  });
}

function goToTab(tabId) {
  const tabButton = [...document.querySelectorAll(".tab-btn")].find((b) => b.dataset.tab === tabId);
  if (tabButton) tabButton.click();
}

function openProjectInProjectsTab(projectId) {
  const project = state.data.projects.find((p) => p.id === projectId);
  if (!project) return;

  goToTab("projects");
  state.projectQuery = project.name;
  const input = byId("project-search");
  if (input) input.value = project.name;
  renderProjects();
}

function blockScoreForEntity(entity, blockId, type) {
  if (blockId === "people" || blockId === "process" || blockId === "platform") {
    return Number(entity.pillars?.[blockId] || 0);
  }
  if (blockId === "aiToolsKnowhow" || blockId === "businessDevelopment") {
    return Number(entity.foundations?.[blockId] || 0);
  }
  if (type === "profile") {
    return Number(entity.pillars?.[blockId] || entity.foundations?.[blockId] || 0);
  }
  return 0;
}

function renderTargetPicture() {
  const board = byId("target-picture-board");
  const mapping = byId("target-mapping-grid");
  if (!board || !mapping) return;

  const blocks = ["people", "process", "platform", "aiToolsKnowhow", "businessDevelopment"];
  const topProfilesByBlock = new Map();
  const topProjectsByBlock = new Map();

  for (const blockId of blocks) {
    const topProfiles = [...state.data.profiles]
      .map((profile) => ({ profile, score: blockScoreForEntity(profile, blockId, "profile") }))
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score || a.profile.name.localeCompare(b.profile.name, "de"))
      .slice(0, 7);

    const topProjects = [...state.data.projects]
      .map((project) => ({ project, score: blockScoreForEntity(project, blockId, "project") }))
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score || a.project.name.localeCompare(b.project.name, "de"))
      .slice(0, 7);

    topProfilesByBlock.set(blockId, topProfiles);
    topProjectsByBlock.set(blockId, topProjects);
  }

  board.innerHTML = `
    <article class="target-picture-stage card">
      <div class="target-segment-row">
        <span>${escapeHtml(targetPictureConfig.segmentLabel)}</span>
        <span>${escapeHtml(targetPictureConfig.segmentLabel)}</span>
        <span>${escapeHtml(targetPictureConfig.segmentLabel)}</span>
      </div>

      <div class="target-prephase">${escapeHtml(targetPictureConfig.prePhaseLabel)}</div>

      <section class="target-core">
        <h3>${escapeHtml(targetPictureConfig.headline)}</h3>
        <div class="target-columns">
          <button class="target-bridge target-selectable" data-target-block="platform">${escapeHtml(targetPictureConfig.bridgeLabel)}</button>
          ${["people", "process", "platform"].map((blockId) => `
            <article class="target-column ${escapeHtml(blockId)} target-selectable" data-target-block="${escapeHtml(blockId)}">
              <h4>${escapeHtml(blockMeta[blockId].label)}</h4>
              <div class="target-pill-list">
                ${targetPictureConfig.columns[blockId].map((point) => `<button class="target-pill" data-target-block="${escapeHtml(blockId)}">${escapeHtml(point)}</button>`).join("")}
              </div>
            </article>
          `).join("")}
        </div>
        <p class="target-segment-note">${escapeHtml(targetPictureConfig.segmentNote)}</p>
      </section>

      <div class="target-foundations">
        ${targetPictureConfig.foundations.map((foundation) => `
          <button class="target-foundation" data-target-block="${escapeHtml(foundation.id)}">${escapeHtml(foundation.label)}</button>
        `).join("")}
      </div>

      <div class="target-footnote">${escapeHtml(targetPictureConfig.footnote)}</div>
    </article>
  `;

  mapping.innerHTML = blocks.map((blockId) => {
    const profiles = topProfilesByBlock.get(blockId) || [];
    const projects = topProjectsByBlock.get(blockId) || [];
    const label = blockMeta[blockId].label;
    return `
      <article class="target-map-card" id="target-map-${escapeHtml(blockId)}" data-block-id="${escapeHtml(blockId)}">
        <div class="target-map-head">
          <h4>${escapeHtml(label)}</h4>
          <span class="chip" style="background:${escapeHtml(blockMeta[blockId].soft)}">${profiles.length} Profile · ${projects.length} Projekte</span>
        </div>
        <div class="target-map-columns">
          <div>
            <h5>Profile</h5>
            <div class="target-link-list">
              ${profiles.length ? profiles.map((row) => `
                <button class="target-link-btn" data-profile-id="${escapeHtml(row.profile.id)}">
                  ${escapeHtml(row.profile.name)}
                </button>
              `).join("") : '<span class="chip">Keine Zuordnung</span>'}
            </div>
          </div>
          <div>
            <h5>Projekte</h5>
            <div class="target-link-list">
              ${projects.length ? projects.map((row) => `
                <button class="target-link-btn" data-project-id="${escapeHtml(row.project.id)}">
                  ${escapeHtml(row.project.name)}
                </button>
              `).join("") : '<span class="chip">Keine Zuordnung</span>'}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  function setTargetFocus(blockId) {
    const stage = mapping.closest("#tab-target-picture")?.querySelector(".target-picture-stage");
    if (!stage) return;
    const cards = [...mapping.querySelectorAll(".target-map-card")];
    const selectables = [...stage.querySelectorAll("[data-target-block]")];
    const next = blockId && stage.dataset.focusBlock === blockId ? "" : (blockId || "");

    stage.dataset.focusBlock = next;
    stage.classList.toggle("is-focused", Boolean(next));
    mapping.classList.toggle("is-focused", Boolean(next));

    for (const node of selectables) {
      node.classList.toggle("active", Boolean(next) && node.dataset.targetBlock === next);
    }
    for (const card of cards) {
      card.classList.toggle("active", Boolean(next) && card.dataset.blockId === next);
    }
  }

  for (const button of [...board.querySelectorAll("[data-target-block]")]) {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      setTargetFocus(button.dataset.targetBlock || "");
    });
  }

  for (const card of [...mapping.querySelectorAll(".target-map-card")]) {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-profile-id],[data-project-id]")) return;
      setTargetFocus(card.dataset.blockId || "");
    });
  }

  for (const button of [...mapping.querySelectorAll("[data-profile-id]")]) {
    button.addEventListener("click", () => {
      openProfile(button.dataset.profileId);
    });
  }

  for (const button of [...mapping.querySelectorAll("[data-project-id]")]) {
    button.addEventListener("click", () => openProjectInProjectsTab(button.dataset.projectId));
  }
}

function initTabs() {
  const tabButtons = [...document.querySelectorAll(".tab-btn")];
  for (const btn of tabButtons) {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      for (const item of tabButtons) item.classList.toggle("active", item === btn);
      for (const panel of [...document.querySelectorAll(".tab-panel")]) {
        panel.classList.toggle("active", panel.id === `tab-${state.activeTab}`);
      }
    });
  }
}

function miniBarChart(data, maxBars = 5) {
  const top = (data || []).slice(0, maxBars);
  if (!top.length) return '<div class="empty-state">Keine Zuordnung</div>';
  const max = Math.max(1, ...top.map((d) => d.count));
  const colors = ["#46dcff", "#8ca5ff", "#ebff59", "#ff8db2", "#1fba77"];

  const bars = top.map((d, i) => {
    const width = Math.max(8, Math.round((d.count / max) * 100));
    return `
      <div class="chart-legend-item">
        <span><span class="legend-dot" style="background:${colors[i % colors.length]}"></span>${escapeHtml(d.segment)}</span>
        <strong>${d.count}</strong>
      </div>
      <div style="height:8px;background:#f2f2f2;border-radius:999px;overflow:hidden;margin:2px 0 6px;">
        <span style="display:block;height:100%;width:${width}%;background:${colors[i % colors.length]};"></span>
      </div>
    `;
  }).join("");

  return `<div class="chart-wrap">${bars}</div>`;
}

function blockDistributionChart(summary) {
  const order = ["aiToolsKnowhow", "businessDevelopment", "people", "process", "platform"];
  const rows = order.map((id) => ({
    id,
    label: blockMeta[id].label,
    value: Number(summary[id] || 0),
    color: blockMeta[id].color,
  })).filter((r) => r.value > 0);

  if (!rows.length) return '<div class="empty-state">Keine Skill-Verteilung verfügbar</div>';
  const max = Math.max(1, ...rows.map((r) => r.value));

  return `
    <div class="chart-wrap">
      ${rows.map((row) => {
        const w = Math.max(10, Math.round((row.value / max) * 100));
        return `
          <div class="chart-legend-item">
            <span><span class="legend-dot" style="background:${row.color}"></span>${escapeHtml(row.label)}</span>
            <strong>${row.value}</strong>
          </div>
          <div style="height:8px;background:#f2f2f2;border-radius:999px;overflow:hidden;margin:2px 0 6px;">
            <span style="display:block;height:100%;width:${w}%;background:${row.color};"></span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderOverviewStats() {
  const s = state.data.summaries;
  const profiles = state.data.profiles;
  const illu = state.data.assets.illustrations;

  byId("card-team").innerHTML = `
    <h4>Teamgröße</h4>
    <img class="kpi-illu" src="${escapeHtml(illu.people)}" alt="People" />
    <p class="metric">${s.teamSize}</p>
    <div class="tiny-profiles">
      ${profiles.map((p) => `
        <button class="tiny-profile" data-profile-id="${escapeHtml(p.id)}" title="${escapeHtml(p.name)}">
          <img src="${escapeHtml(p.imagePath)}" alt="${escapeHtml(p.name)}" />
        </button>
      `).join("")}
    </div>
  `;

  byId("card-projects-total").innerHTML = `
    <h4>Projekte gesamt</h4>
    <img class="kpi-illu" src="${escapeHtml(illu.projects)}" alt="Projekte" />
    <p class="metric">${s.projectCount}</p>
    ${miniBarChart(s.projectBySegment.gesamt)}
  `;

  byId("card-projects-active").innerHTML = `
    <h4>Aktive Projekte</h4>
    <img class="kpi-illu" src="./assets/illu_mobility.png" alt="Aktive Projekte" />
    <p class="metric">${s.activeProjects}</p>
    ${miniBarChart(s.projectBySegment.aktiv)}
  `;

  byId("card-projects-archived").innerHTML = `
    <h4>Archivierte Projekte</h4>
    <img class="kpi-illu" src="./assets/illu_hosting.png" alt="Archivierte Projekte" />
    <p class="metric">${s.archivedProjects}</p>
    ${miniBarChart(s.projectBySegment.archiviert)}
  `;

  byId("card-skills-block").innerHTML = `
    <h4>Skills auf 5 Bausteine</h4>
    <img class="kpi-illu" src="./assets/illu_lamp.png" alt="Skill-Verteilung" />
    <p class="metric">${s.skillCount}</p>
    ${blockDistributionChart(s.skillBlockSummary)}
  `;

  for (const button of [...document.querySelectorAll(".tiny-profile")]) {
    button.addEventListener("click", () => openProfile(button.dataset.profileId));
  }
}

function renderBlockCards(containerId, blocks) {
  const container = byId(containerId);
  container.innerHTML = blocks.map((block) => `
    <article class="block-item ${escapeHtml(block.id)}">
      <img class="block-icon" src="${escapeHtml(block.illustration)}" alt="${escapeHtml(block.label)}" />
      <div>
        <h4>${escapeHtml(block.label)}</h4>
        <ul>
          ${(block.points || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>
      </div>
    </article>
  `).join("");
}

function renderTopSkills() {
  byId("top-skills").innerHTML = state.data.summaries.topSkills
    .slice(0, 16)
    .map((skill) => `<span class="chip">${escapeHtml(skill.name)} (${skill.count})</span>`)
    .join("");
}

function renderSegmentOverview() {
  const segmentData = state.data.summaries.segmentSummary.active || {};
  const entries = Object.entries(segmentData)
    .map(([segment, clusters]) => ({
      segment,
      clusters,
      projectCount: Object.values(clusters).reduce((acc, cur) => acc + Number(cur || 0), 0),
    }))
    .sort((a, b) => b.projectCount - a.projectCount || a.segment.localeCompare(b.segment, "de"));

  if (!entries.length) {
    byId("segments-active").innerHTML = '<div class="empty-state">Noch keine Segmentzuordnung gefunden.</div>';
    return;
  }

  byId("segments-active").innerHTML = entries.slice(0, 12).map((entry) => {
    const topClusters = Object.entries(entry.clusters)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([cluster, count]) => `${cluster} (${count})`)
      .join(" | ");

    return `
      <article class="segment-item">
        <strong>${escapeHtml(entry.segment)} – ${entry.projectCount} Projekt(e)</strong>
        <p>${escapeHtml(topClusters)}</p>
      </article>
    `;
  }).join("");
}

function profileSkillLevel(profile, column) {
  const needles = (column.matchTerms || [column.name])
    .map((term) => normalizeSkillToken(term))
    .filter(Boolean);
  const profileSkills = (profile.skills || []).map((s) => normalizeSkillToken(s));
  const profileInterests = (profile.interests || []).map((s) => normalizeSkillToken(s));

  let exactSkill = false;
  let partialSkill = false;
  for (const needle of needles) {
    for (const item of profileSkills) {
      if (!item || !needle) continue;
      if (item === needle) exactSkill = true;
      else if (item.includes(needle) || needle.includes(item)) partialSkill = true;
    }
  }

  if (exactSkill) return 3;

  const hasInterest = needles.some((needle) =>
    profileInterests.some((item) => item && needle && (item === needle || item.includes(needle) || needle.includes(item)))
  );

  if (partialSkill) return 2;
  if (hasInterest) return 1;
  return 0;
}

function buildMatrixColumns() {
  const allSkills = [...state.data.skills];
  const groups = matrixTaxonomy.map((groupDef) => {
    const blockSkills = allSkills.filter((skill) => skill.block === groupDef.blockId);

    const columns = groupDef.items.map((item) => ({
      id: `matrix-${groupDef.id}-${normalizeSkillToken(item.label)}`,
      name: item.label,
      block: groupDef.blockId,
      matchTerms: item.keys,
    }));

    const coveredSkillIds = new Set();
    for (const skill of blockSkills) {
      const skillToken = normalizeSkillToken(skill.name);
      const covered = columns.some((column) =>
        (column.matchTerms || []).some((term) => {
          const termToken = normalizeSkillToken(term);
          return termToken && (skillToken === termToken || skillToken.includes(termToken) || termToken.includes(skillToken));
        })
      );
      if (covered) coveredSkillIds.add(skill.id);
    }

    const uncoveredTerms = blockSkills
      .filter((skill) => !coveredSkillIds.has(skill.id))
      .map((skill) => skill.name);

    if (uncoveredTerms.length) {
      columns.push({
        id: `matrix-${groupDef.id}-other`,
        name: "Weitere relevante Skills",
        block: groupDef.blockId,
        matchTerms: uncoveredTerms,
      });
    }

    return {
      id: groupDef.id,
      label: groupDef.label,
      block: groupDef.blockId,
      columns: columns.slice(0, 10),
    };
  });

  return groups;
}

function renderSkillMatrix() {
  const query = slugifyForSearch(state.skillQuery);
  const groups = buildMatrixColumns();
  const groupedFiltered = groups.map((group) => ({
    ...group,
    columns: query
      ? group.columns.filter((column) => {
        const hay = slugifyForSearch([column.name, ...(column.matchTerms || [])].join(" "));
        return hay.includes(query);
      })
      : group.columns,
  }));

  const filteredSkills = groupedFiltered.flatMap((group) => group.columns.map((column) => ({ ...column, groupId: group.id, groupLabel: group.label })));

  if (!filteredSkills.length || !groupedFiltered.some((group) => group.columns.length)) {
    byId("skills-matrix").innerHTML = '<div class="empty-state">Keine Skills für den aktuellen Filter.</div>';
    return;
  }

  const headerGroups = groupedFiltered.map((group) => {
    if (!group.columns.length) return "";
    return `<th class="group ${matrixCategoryClass(group.block)}" colspan="${group.columns.length}">${escapeHtml(group.label)}</th>`;
  }).join("");

  const flatColumns = groupedFiltered.flatMap((group) => group.columns.map((column, idx) => ({
    ...column,
    groupId: group.id,
    groupBlock: group.block,
    isGroupStart: idx === 0,
    isGroupEnd: idx === group.columns.length - 1,
  })));

  const headerCols = flatColumns.map((column) => `
    <th class="col ${matrixCategoryClass(column.groupBlock)}${column.isGroupStart ? " group-start" : ""}${column.isGroupEnd ? " group-end" : ""}">
      <span class="col-inner">${escapeHtml(column.name)}</span>
    </th>
  `).join("");

  const rows = state.data.profiles
    .filter((p) => {
      if (!query) return true;
      const profileHay = slugifyForSearch([p.name, p.role, ...(p.skills || []), ...(p.interests || [])].join(" "));
      return profileHay.includes(query) || filteredSkills.some((column) => profileSkillLevel(p, column) > 0);
    })
    .map((profile) => {
      const cells = flatColumns.map((column) => {
        const lvl = profileSkillLevel(profile, column);
        return `<td class="cell${column.isGroupStart ? " group-start" : ""}${column.isGroupEnd ? " group-end" : ""}"><span class="lvl-dot lvl-${lvl}">●</span></td>`;
      }).join("");

      return `
        <tr>
          <td class="name" data-profile-id="${escapeHtml(profile.id)}">
            ${escapeHtml(profile.name)}
            <small>${escapeHtml(profile.role || "")}</small>
          </td>
          ${cells}
        </tr>
      `;
    }).join("");

  byId("skills-matrix").innerHTML = `
    <div class="matrix-scroll">
      <table class="matrix">
        <thead>
          <tr>
            <th class="group">Mitarbeiter</th>
            ${headerGroups}
          </tr>
          <tr>
            <th class="group">Name / Rolle</th>
            ${headerCols}
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>
    <div class="legend">
      <span><b class="lvl-dot lvl-3">●</b> Experte</span>
      <span><b class="lvl-dot lvl-2">●</b> Skill</span>
      <span><b class="lvl-dot lvl-1">●</b> Interesse</span>
      <span><b class="lvl-dot lvl-0">●</b> keine sichtbare Zuordnung</span>
    </div>
  `;

  for (const cell of [...document.querySelectorAll(".matrix td.name")]) {
    cell.addEventListener("click", () => {
      const id = cell.dataset.profileId;
      openProfile(id);
    });
  }
}

function openProfile(profileId) {
  const profile = state.data.profiles.find((p) => p.id === profileId);
  if (!profile) return;

  const drawer = byId("profile-drawer");
  const content = byId("drawer-content");

  const projects = profile.projectIds
    .map((pid) => state.data.projects.find((pr) => pr.id === pid))
    .filter(Boolean)
    .sort((a, b) => {
      const statusOrder = { aktiv: 0, archiviert: 1 };
      const aRank = statusOrder[a.status] ?? 2;
      const bRank = statusOrder[b.status] ?? 2;
      if (aRank !== bRank) return aRank - bRank;
      return a.name.localeCompare(b.name, "de");
    })
    .slice(0, 20);

  const skillChips = (profile.skills || []).slice(0, 16)
    .map((s) => `<span class="chip">${escapeHtml(s)}</span>`)
    .join("");

  content.innerHTML = `
    <div class="drawer-header">
      <img src="${escapeHtml(profile.imagePath)}" alt="${escapeHtml(profile.name)}" />
      <div>
        <h3>${escapeHtml(profile.name)}</h3>
        <p>${escapeHtml(profile.role || "")}</p>
      </div>
    </div>

    <section class="drawer-section">
      <h4>Kurzprofil</h4>
      <p>${escapeHtml(profile.summary || "Kein Kurzprofil vorhanden.")}</p>
    </section>

    <section class="drawer-section">
      <h4>Standort</h4>
      <p>${escapeHtml(profile.location || "Keine Standortangabe")}</p>
    </section>

    <section class="drawer-section">
      <h4>Top Skills</h4>
      <div class="chips-wrap">${skillChips || '<span class="chip">Keine Daten</span>'}</div>
    </section>

    <section class="drawer-section">
      <h4>Kontakt</h4>
      <p>${escapeHtml(profile.contact || "Keine Kontaktangabe")}</p>
    </section>

    <section class="drawer-section">
      <h4>Projekte</h4>
      <div class="drawer-project-list">
        ${projects.map((pr) => `<div class="drawer-project-item">${escapeHtml(pr.name)} <span class="status-pill ${escapeHtml(pr.status)}">${escapeHtml(pr.status)}</span></div>`).join("") || '<div class="drawer-project-item">Keine verknüpften Projekte</div>'}
      </div>
    </section>
  `;

  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  const drawer = byId("profile-drawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function profileCardBadges(profile) {
  const tags = [];
  const mainPillar = Object.entries(profile.pillars || {}).sort((a, b) => b[1] - a[1])[0]?.[0];
  const mainFoundation = Object.entries(profile.foundations || {}).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (mainPillar) tags.push(blockMeta[mainPillar].label);
  if (mainFoundation) tags.push(blockMeta[mainFoundation].label);
  return tags.map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join("");
}

function profileSegments(profileId) {
  const mode = state.segmentMode;
  const set = new Set();
  for (const project of state.data.projects) {
    if (!project.people.includes(profileId)) continue;
    const hits = projectHitsForMode(project, mode);
    for (const h of hits) if (h.segment) set.add(h.segment);
  }
  return [...set];
}

function renderProfiles() {
  const q = slugifyForSearch(state.profileQuery);
  const segmentFilter = state.profileSegment;

  const filtered = state.data.profiles.filter((profile) => {
    const hay = slugifyForSearch([profile.name, profile.role, ...(profile.skills || []), ...(profile.interests || [])].join(" "));
    if (q && !hay.includes(q)) return false;
    if (segmentFilter !== "all") {
      const segments = profileSegments(profile.id);
      if (!segments.includes(segmentFilter)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    byId("profile-grid").innerHTML = '<div class="empty-state">Keine Profile für den aktuellen Filter.</div>';
    return;
  }

  byId("profile-grid").innerHTML = filtered.map((profile) => `
    <article class="profile-card" data-profile-id="${escapeHtml(profile.id)}">
      <img src="${escapeHtml(profile.imagePath)}" alt="${escapeHtml(profile.name)}" />
      <div>
        <h4>${escapeHtml(profile.name)}</h4>
        <p>${escapeHtml(profile.role || "")}</p>
        <p>📍 ${escapeHtml(profile.location || "kein Standort")} · Aktive Projekte: ${profile.activeProjectCount || 0}</p>
        <div class="chips-wrap">
          ${(profile.topSkills || []).slice(0, 5).map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
        </div>
        <div class="badges">${profileCardBadges(profile)}</div>
      </div>
    </article>
  `).join("");

  for (const card of [...document.querySelectorAll(".profile-card")]) {
    card.addEventListener("click", () => openProfile(card.dataset.profileId));
  }
}

function collectSegmentsAndClusters(mode) {
  const segmentMap = new Map();
  for (const project of state.data.projects) {
    const hits = projectHitsForMode(project, mode);
    for (const hit of hits) {
      if (!segmentMap.has(hit.segment)) segmentMap.set(hit.segment, new Set());
      segmentMap.get(hit.segment).add(hit.cluster);
    }
  }
  return segmentMap;
}

function fillSegmentFilters() {
  const projectSegmentSel = byId("project-segment-filter");
  const profileSegmentSel = byId("profile-segment-filter");
  const segmentMap = collectSegmentsAndClusters(state.segmentMode);
  const segments = [...segmentMap.keys()].sort((a, b) => a.localeCompare(b, "de"));

  projectSegmentSel.innerHTML = '<option value="all">Alle Segmente</option>' +
    segments.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");

  profileSegmentSel.innerHTML = '<option value="all">Alle Segmente</option>' +
    segments.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");

  if (state.projectSegment !== "all" && !segments.includes(state.projectSegment)) state.projectSegment = "all";
  if (state.profileSegment !== "all" && !segments.includes(state.profileSegment)) state.profileSegment = "all";

  projectSegmentSel.value = state.projectSegment;
  profileSegmentSel.value = state.profileSegment;

  fillClusterFilter();
}

function fillClusterFilter() {
  const clusterSel = byId("project-cluster-filter");
  const clusters = new Set();

  for (const project of state.data.projects) {
    const hits = projectHitsForMode(project, state.segmentMode);
    for (const hit of hits) {
      if (state.projectSegment === "all" || state.projectSegment === hit.segment) clusters.add(hit.cluster);
    }
  }

  const sorted = [...clusters].sort((a, b) => a.localeCompare(b, "de"));
  clusterSel.innerHTML = '<option value="all">Alle Cluster</option>' +
    sorted.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");

  if (state.projectCluster !== "all" && !sorted.includes(state.projectCluster)) state.projectCluster = "all";
  clusterSel.value = state.projectCluster;
}

function renderProjects() {
  const q = slugifyForSearch(state.projectQuery);
  const mode = state.segmentMode;

  const projects = state.data.projects.filter((project) => {
    if (state.projectStatus !== "all" && project.status !== state.projectStatus) return false;

    const hay = slugifyForSearch([project.name, project.client, project.description, ...(project.tags || [])].join(" "));
    if (q && !hay.includes(q)) return false;

    const hits = projectHitsForMode(project, mode);
    if (state.projectSegment !== "all" && !hits.some((h) => h.segment === state.projectSegment)) return false;
    if (state.projectCluster !== "all" && !hits.some((h) => h.cluster === state.projectCluster)) return false;

    return true;
  });

  if (!projects.length) {
    byId("project-grid").innerHTML = '<div class="empty-state">Keine Projekte für den aktuellen Filter.</div>';
    return;
  }

  const statusOrder = { aktiv: 0, archiviert: 1 };
  const orderedProjects = [...projects].sort((a, b) => {
    if (state.projectStatus === "all") {
      const aRank = statusOrder[a.status] ?? 2;
      const bRank = statusOrder[b.status] ?? 2;
      if (aRank !== bRank) return aRank - bRank;
    }
    return a.name.localeCompare(b.name, "de");
  });

  const grouped = new Map();
  for (const project of orderedProjects) {
    const hits = projectHitsForMode(project, mode);
    if (!hits.length) {
      if (!grouped.has("Unzugeordnet")) grouped.set("Unzugeordnet", new Map());
      if (!grouped.get("Unzugeordnet").has("Ohne Cluster")) grouped.get("Unzugeordnet").set("Ohne Cluster", []);
      grouped.get("Unzugeordnet").get("Ohne Cluster").push(project);
      continue;
    }

    for (const hit of hits) {
      const segment = hit.segment || "Unzugeordnet";
      const cluster = hit.cluster || "Ohne Cluster";
      if (!grouped.has(segment)) grouped.set(segment, new Map());
      if (!grouped.get(segment).has(cluster)) grouped.get(segment).set(cluster, []);
      grouped.get(segment).get(cluster).push(project);
    }
  }

  const segmentHtml = [...grouped.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], "de"))
    .map(([segment, clusterMap]) => {
      const clusterHtml = [...clusterMap.entries()]
        .sort((a, b) => a[0].localeCompare(b[0], "de"))
        .map(([cluster, list]) => `
          <article class="cluster-block">
            <div class="cluster-head">
              <div class="cluster-head-main">
                <img class="cluster-illu" src="${escapeHtml(clusterIllustration(segment, cluster))}" alt="${escapeHtml(cluster)}" />
                <div>
                  <div class="cluster-kicker">${escapeHtml(segment)}</div>
                  <div class="cluster-title">${escapeHtml(cluster)}</div>
                </div>
              </div>
              <span class="chip">${list.length} Projekt(e)</span>
            </div>
            <div class="cluster-projects">
              ${list.map((project) => {
                const team = project.people
                  .map((pid) => state.data.profiles.find((p) => p.id === pid)?.name)
                  .filter(Boolean)
                  .slice(0, 4)
                  .join(" · ");
                return `
                  <article class="project-card">
                    <div class="project-top">
                      <h4>${escapeHtml(project.name)}</h4>
                      <span class="status-pill ${escapeHtml(project.status)}">${escapeHtml(project.status)}</span>
                    </div>
                    <p><strong>Kunde:</strong> ${escapeHtml(project.client || "Unbekannt")}</p>
                    <p>${escapeHtml(project.description || "")}</p>
                    <p><strong>Team:</strong> ${escapeHtml(team || "nicht zugeordnet")}</p>
                  </article>
                `;
              }).join("")}
            </div>
          </article>
        `).join("");

      const segmentCount = [...clusterMap.values()].reduce((acc, cur) => acc + cur.length, 0);
      return `
        <section class="segment-group">
          <div class="segment-head">
            <div class="segment-head-main">
              <img class="segment-head-illu" src="${escapeHtml(segmentIllustration(segment))}" alt="${escapeHtml(segment)}" />
              <div>
                <div class="segment-kicker">Segment</div>
                <h3>${escapeHtml(segment)}</h3>
              </div>
            </div>
            <span class="chip">${segmentCount} Projekt(e)</span>
          </div>
          <div class="cluster-wrap">${clusterHtml}</div>
        </section>
      `;
    }).join("");

  byId("project-grid").innerHTML = segmentHtml;
}

function renderOverviewSearch(queryRaw) {
  const query = slugifyForSearch(queryRaw);
  const container = byId("overview-search-results");
  if (!query) {
    container.innerHTML = "";
    return;
  }

  const personHits = state.data.profiles
    .filter((p) => slugifyForSearch([p.name, p.role, ...(p.skills || [])].join(" ")).includes(query))
    .slice(0, 8);

  const projectHits = state.data.projects
    .filter((p) => slugifyForSearch([p.name, p.client, ...(p.tags || [])].join(" ")).includes(query))
    .slice(0, 5);

  const rows = [];
  for (const person of personHits) {
    rows.push(`<div class="result-item" data-type="profile" data-id="${escapeHtml(person.id)}"><strong>${escapeHtml(person.name)}</strong><br /><small>${escapeHtml(person.role || "")}</small></div>`);
  }
  for (const project of projectHits) {
    rows.push(`<div class="result-item" data-type="project" data-id="${escapeHtml(project.id)}"><strong>${escapeHtml(project.name)}</strong><br /><small>${escapeHtml(project.client || "")}</small></div>`);
  }

  container.innerHTML = rows.join("") || '<div class="empty-state">Keine Treffer.</div>';

  for (const item of [...container.querySelectorAll(".result-item")]) {
    item.addEventListener("click", () => {
      const type = item.dataset.type;
      const id = item.dataset.id;
      if (type === "profile") {
        const tabButton = [...document.querySelectorAll(".tab-btn")].find((b) => b.dataset.tab === "profiles");
        if (tabButton) tabButton.click();
        openProfile(id);
      } else {
        const tabButton = [...document.querySelectorAll(".tab-btn")].find((b) => b.dataset.tab === "projects");
        if (tabButton) tabButton.click();
        state.projectQuery = state.data.projects.find((p) => p.id === id)?.name || "";
        byId("project-search").value = state.projectQuery;
        renderProjects();
      }
    });
  }
}

function registerEvents() {
  byId("drawer-close").addEventListener("click", closeDrawer);

  byId("skill-search").addEventListener("input", (event) => {
    state.skillQuery = event.target.value || "";
    renderSkillMatrix();
  });

  byId("profile-search").addEventListener("input", (event) => {
    state.profileQuery = event.target.value || "";
    renderProfiles();
  });

  byId("profile-segment-filter").addEventListener("change", (event) => {
    state.profileSegment = event.target.value || "all";
    renderProfiles();
  });

  byId("project-search").addEventListener("input", (event) => {
    state.projectQuery = event.target.value || "";
    renderProjects();
  });

  byId("project-segment-filter").addEventListener("change", (event) => {
    state.projectSegment = event.target.value || "all";
    fillClusterFilter();
    renderProjects();
  });

  byId("project-cluster-filter").addEventListener("change", (event) => {
    state.projectCluster = event.target.value || "all";
    renderProjects();
  });

  byId("overview-search").addEventListener("input", (event) => {
    renderOverviewSearch(event.target.value || "");
  });

  for (const btn of [...document.querySelectorAll(".toggle-btn[data-status]")]) {
    btn.addEventListener("click", () => {
      state.projectStatus = btn.dataset.status;
      for (const b of [...document.querySelectorAll(".toggle-btn[data-status]")]) {
        b.classList.toggle("active", b === btn);
      }
      renderProjects();
    });
  }

  for (const btn of [...document.querySelectorAll(".toggle-btn[data-mode]")]) {
    btn.addEventListener("click", () => {
      state.segmentMode = btn.dataset.mode;
      for (const b of [...document.querySelectorAll(".toggle-btn[data-mode]")]) {
        b.classList.toggle("active", b === btn);
      }
      fillSegmentFilters();
      renderProfiles();
      renderProjects();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawer();
  });
}

function boot() {
  setAssets();
  initTabs();
  renderOverviewStats();
  renderTargetPicture();
  renderBlockCards("pillar-grid", state.data.pillars);
  renderBlockCards("foundation-base", state.data.foundations);
  renderTopSkills();
  renderSegmentOverview();
  fillSegmentFilters();
  renderSkillMatrix();
  renderProfiles();
  renderProjects();
  registerEvents();
  initFeedbackFab();
}

if (window.__TEAM_PORTFOLIO_DATA) {
  state.data = window.__TEAM_PORTFOLIO_DATA;
  boot();
} else {
  const ts = Date.now();
  const candidateUrls = [
    `./data.json?ts=${ts}`,
  ];

  fetch(candidateUrls[0], { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((json) => {
      state.data = json;
      boot();
    })
    .catch((error) => {
      document.body.innerHTML = `<main style="padding:2rem;font-family:Arial,sans-serif"><h1>Dashboard konnte nicht geladen werden</h1><p>${escapeHtml(error.message)}</p><p>Bitte pruefen, ob data.js eingebunden ist oder data.json im gleichen Ordner liegt.</p></main>`;
    });
}
