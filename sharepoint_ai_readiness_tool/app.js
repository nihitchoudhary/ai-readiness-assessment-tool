const STORAGE_KEY = "sam-air-rd-assessment";

const MATURITY_OPTIONS = [
  { value: 0, label: "0 - Not started" },
  { value: 1, label: "1 - Ad hoc" },
  { value: 2, label: "2 - Emerging" },
  { value: 3, label: "3 - Defined" },
  { value: 4, label: "4 - Operational" },
  { value: 5, label: "5 - Scaled" },
];

const EVIDENCE_OPTIONS = [
  { value: "none", label: "No evidence", multiplier: 0.55 },
  { value: "partial", label: "Partial evidence", multiplier: 0.8 },
  { value: "validated", label: "Validated evidence", multiplier: 1 },
];

const PRIORITY_OPTIONS = ["High", "Medium", "Low"];

const DIMENSIONS = [
  {
    id: "strategy",
    title: "Strategy and Portfolio Alignment",
    weight: 0.16,
    description:
      "Tests whether R&D AI work is tied to explicit business outcomes, portfolio governance, and investment choices rather than isolated experimentation.",
    items: [
      {
        id: "strategy_use_cases",
        title: "Priority AI use cases are formally linked to R&D goals.",
        guidance:
          "Evidence could include a portfolio heatmap, OKRs, investment thesis, or approved initiative list.",
        recommendation:
          "Define a ranked AI use-case portfolio mapped to R&D objectives, expected value, and decision owners.",
        critical: true,
      },
      {
        id: "strategy_case",
        title: "Each initiative has a measurable value case and success metric.",
        guidance:
          "Look for baselines on cycle time, throughput, cost avoidance, quality, or knowledge reuse.",
        recommendation:
          "Standardize business cases for pilots with baseline metrics, success thresholds, and stop/go criteria.",
      },
      {
        id: "strategy_stage_gates",
        title: "AI projects pass through stage gates before scaling.",
        guidance:
          "Typical evidence: stage-gate criteria, architecture review board decisions, or pilot exit checklists.",
        recommendation:
          "Introduce stage gates covering risk, feasibility, data readiness, and adoption before wider rollout.",
      },
      {
        id: "strategy_funding",
        title: "Funding and sponsorship exist beyond proof-of-concept level.",
        guidance:
          "Validated evidence often includes named sponsors, budget lines, and delivery commitments.",
        recommendation:
          "Move successful pilots into funded roadmap commitments with executive sponsorship and delivery ownership.",
      },
    ],
  },
  {
    id: "data",
    title: "Data and Knowledge Foundations",
    weight: 0.17,
    description:
      "Measures whether R&D has usable, governed, and discoverable information assets for retrieval, model training, and evidence-backed decision support.",
    items: [
      {
        id: "data_inventory",
        title: "R&D data sources and knowledge repositories are inventoried and classified.",
        guidance:
          "Examples: experiment data catalog, document taxonomy, IP classification, retention labels.",
        recommendation:
          "Create an inventory of experimental, engineering, literature, and IP knowledge sources with ownership and sensitivity labels.",
        critical: true,
      },
      {
        id: "data_quality",
        title: "Critical datasets meet quality, lineage, and refresh standards.",
        guidance:
          "Validated evidence: data SLAs, lineage diagrams, remediation logs, and quality dashboards.",
        recommendation:
          "Add quality checks, lineage visibility, and refresh standards for the datasets feeding AI workflows.",
        critical: true,
      },
      {
        id: "data_retrieval",
        title: "Teams can retrieve trusted internal knowledge quickly for AI workflows.",
        guidance:
          "Evidence may include search relevance metrics, RAG corpus governance, and chunking/indexing standards.",
        recommendation:
          "Standardize retrieval pipelines for research notes, technical specs, and prior experiment outputs.",
      },
      {
        id: "data_access",
        title: "Access controls support collaboration without exposing sensitive IP.",
        guidance:
          "Look for role-based access control, approved sharing patterns, and exception handling.",
        recommendation:
          "Tighten access patterns for R&D knowledge while preserving safe collaboration and auditability.",
        critical: true,
      },
    ],
  },
  {
    id: "platform",
    title: "Platform, Architecture, and Integration",
    weight: 0.15,
    description:
      "Evaluates whether the department can move from prototypes to supported solutions with reusable platforms, integrations, and observability.",
    items: [
      {
        id: "platform_reference",
        title: "A reference architecture exists for approved AI patterns.",
        guidance:
          "Examples: approved stack for assistants, RAG, agentic orchestration, monitoring, and data boundaries.",
        recommendation:
          "Publish a reference architecture for approved AI patterns, model routing, and integration boundaries.",
      },
      {
        id: "platform_tools",
        title: "Teams use standardized tooling instead of fragmented one-off solutions.",
        guidance:
          "Evidence could include platform onboarding standards, reusable components, and approved vendors.",
        recommendation:
          "Consolidate on a supported toolchain for prompts, evaluation, deployment, and security controls.",
      },
      {
        id: "platform_integration",
        title: "AI solutions integrate with core R&D systems and workflows.",
        guidance:
          "Look for connectors into PLM, ELN/LIMS, source control, ticketing, or document repositories.",
        recommendation:
          "Prioritize integrations into the systems where researchers and engineers already work.",
        critical: true,
      },
      {
        id: "platform_observability",
        title: "Usage, cost, and operational performance are monitored.",
        guidance:
          "Validated evidence: telemetry dashboards, token/cost tracking, error logs, and service ownership.",
        recommendation:
          "Instrument AI services for usage, latency, output quality signals, and cost management.",
      },
    ],
  },
  {
    id: "governance",
    title: "Governance, Risk, and Security",
    weight: 0.19,
    description:
      "Checks whether R&D can use AI without exposing intellectual property, breaching policy, or shipping unreviewed behavior into production workflows.",
    items: [
      {
        id: "governance_policy",
        title: "There is an AI usage policy specific to R&D data and IP.",
        guidance:
          "Evidence includes approved policy language, acceptable-use guidance, and exception processes.",
        recommendation:
          "Issue an R&D-specific AI policy covering proprietary data, third-party tools, and approved usage boundaries.",
        critical: true,
      },
      {
        id: "governance_review",
        title: "Security, legal, and compliance reviews are built into the workflow.",
        guidance:
          "Look for intake forms, review SLAs, and decision records rather than informal sign-off.",
        recommendation:
          "Embed risk review into the delivery lifecycle with clear handoffs for security, legal, and compliance.",
        critical: true,
      },
      {
        id: "governance_evaluation",
        title: "Models and agents are evaluated for safety, quality, and failure modes.",
        guidance:
          "Validated evidence might include benchmark suites, red-team scenarios, or guardrail tests.",
        recommendation:
          "Create evaluation suites for hallucination risk, sensitive data leakage, and task-specific quality.",
        critical: true,
      },
      {
        id: "governance_audit",
        title: "Decision trails and audit records are retained for important outputs.",
        guidance:
          "Evidence may include prompt/version traceability, approval logs, and human-in-the-loop checkpoints.",
        recommendation:
          "Retain audit records for high-impact outputs, especially where AI informs design or regulatory decisions.",
      },
    ],
  },
  {
    id: "talent",
    title: "Talent, Operating Model, and Adoption",
    weight: 0.14,
    description:
      "Assesses whether capability exists beyond a small expert group and whether teams know how to work with AI responsibly.",
    items: [
      {
        id: "talent_roles",
        title: "Roles for product owner, technical lead, data owner, and risk owner are clear.",
        guidance:
          "Validated evidence: RACI, delivery roles, steering forum ownership, or service owner assignments.",
        recommendation:
          "Define minimum governance roles for every AI initiative so accountability is explicit.",
      },
      {
        id: "talent_training",
        title: "R&D staff have role-based AI training and working norms.",
        guidance:
          "Examples: prompt practices, secure data handling, evaluation habits, and escalation guidance.",
        recommendation:
          "Roll out role-based enablement for researchers, engineers, managers, and reviewers.",
      },
      {
        id: "talent_change",
        title: "Change management plans exist for workflow adoption.",
        guidance:
          "Evidence may include communications plans, champion networks, and measured adoption milestones.",
        recommendation:
          "Treat adoption as a delivery workstream with communications, champions, and user feedback loops.",
      },
      {
        id: "talent_community",
        title: "Knowledge-sharing mechanisms exist across teams.",
        guidance:
          "Look for reusable prompt libraries, design patterns, retrospectives, or community-of-practice forums.",
        recommendation:
          "Build a reusable internal playbook so successful practices are shared instead of rediscovered.",
      },
    ],
  },
  {
    id: "delivery",
    title: "Experimentation, Delivery, and Scale",
    weight: 0.19,
    description:
      "Validates whether the department can run disciplined experiments, compare outcomes, and industrialize successful AI patterns safely.",
    items: [
      {
        id: "delivery_pipeline",
        title: "Pilots follow a repeatable delivery lifecycle from idea to production.",
        guidance:
          "Examples: standardized discovery template, experiment review, deployment readiness checklist.",
        recommendation:
          "Implement a delivery lifecycle that covers discovery, prototype, evaluation, pilot, and scale decisions.",
        critical: true,
      },
      {
        id: "delivery_eval",
        title: "Experiments are benchmarked against human or legacy process baselines.",
        guidance:
          "Validated evidence includes test sets, acceptance thresholds, and side-by-side comparisons.",
        recommendation:
          "Benchmark AI performance against baseline workflows before declaring pilot success.",
        critical: true,
      },
      {
        id: "delivery_feedback",
        title: "User feedback and operational learning are fed back into the solution.",
        guidance:
          "Look for issue triage, output review loops, and versioned improvement cycles.",
        recommendation:
          "Set up structured feedback capture from scientists, engineers, and downstream stakeholders.",
      },
      {
        id: "delivery_scale",
        title: "Successful pilots have a scale-up plan with support and ownership.",
        guidance:
          "Evidence could include service ownership, target operating model, and budgeted scale plans.",
        recommendation:
          "Create an industrialization checklist covering support model, ownership, monitoring, and business adoption.",
      },
    ],
  },
];

const SAMPLE_STATE = {
  profile: {
    company: "Northwind Labs",
    department: "Research and Development",
    assessmentLead: "A. Singh",
    reviewDate: new Date().toISOString().slice(0, 10),
    reviewCadence: "Baseline",
    aiAmbition: "Knowledge acceleration",
    regulatedDomains: "Client IP, patent-sensitive research, export-controlled data",
    priorities:
      "Accelerate prior-art reviews, improve experiment planning, reduce repeated engineering analysis.",
  },
  responses: {
    strategy_use_cases: { maturity: 4, evidence: "validated", priority: "High", owner: "R&D PMO", notes: "Use-case portfolio approved in Q1 steering review." },
    strategy_case: { maturity: 3, evidence: "partial", priority: "High", owner: "Finance partner", notes: "Cycle time baseline exists for 2 of 5 pilots." },
    strategy_stage_gates: { maturity: 2, evidence: "partial", priority: "Medium", owner: "Architecture board", notes: "Pilot exit checklist drafted but not enforced." },
    strategy_funding: { maturity: 3, evidence: "validated", priority: "Medium", owner: "R&D director", notes: "Two initiatives funded beyond proof of concept." },
    data_inventory: { maturity: 2, evidence: "partial", priority: "High", owner: "Knowledge management", notes: "Inventory covers experiment logs but not file shares." },
    data_quality: { maturity: 2, evidence: "none", priority: "High", owner: "Data engineering", notes: "No formal lineage for literature corpus refresh." },
    data_retrieval: { maturity: 3, evidence: "partial", priority: "High", owner: "Applied AI team", notes: "Search works for design docs; weak relevance on lab notes." },
    data_access: { maturity: 4, evidence: "validated", priority: "High", owner: "Security engineering", notes: "RBAC and DLP enforced for approved repositories." },
    platform_reference: { maturity: 3, evidence: "partial", priority: "Medium", owner: "Enterprise architecture", notes: "Reference stack published for copilots only." },
    platform_tools: { maturity: 2, evidence: "none", priority: "Medium", owner: "Platform engineering", notes: "Three separate pilot stacks in use." },
    platform_integration: { maturity: 3, evidence: "partial", priority: "High", owner: "Integration team", notes: "Ticketing and source control linked; no PLM connector." },
    platform_observability: { maturity: 2, evidence: "partial", priority: "Medium", owner: "SRE", notes: "Cost dashboards exist; quality telemetry missing." },
    governance_policy: { maturity: 4, evidence: "validated", priority: "High", owner: "Security office", notes: "Approved AI policy with R&D annex released." },
    governance_review: { maturity: 3, evidence: "partial", priority: "High", owner: "Risk office", notes: "Risk review performed manually for new pilots." },
    governance_evaluation: { maturity: 2, evidence: "partial", priority: "High", owner: "Applied AI lead", notes: "Prompt tests exist; no red-team suite." },
    governance_audit: { maturity: 3, evidence: "partial", priority: "Medium", owner: "Platform engineering", notes: "Traceability captured in selected pilots only." },
    talent_roles: { maturity: 3, evidence: "validated", priority: "Medium", owner: "R&D leadership", notes: "Pilot charters include named owners." },
    talent_training: { maturity: 2, evidence: "partial", priority: "High", owner: "Learning team", notes: "Intro training launched but not role-based." },
    talent_change: { maturity: 2, evidence: "none", priority: "Medium", owner: "Transformation office", notes: "Adoption plans are informal." },
    talent_community: { maturity: 3, evidence: "partial", priority: "Low", owner: "Community of practice", notes: "Monthly forum and prompt library in SharePoint." },
    delivery_pipeline: { maturity: 3, evidence: "partial", priority: "High", owner: "Applied AI PM", notes: "Pipeline defined but not used consistently." },
    delivery_eval: { maturity: 2, evidence: "partial", priority: "High", owner: "Research ops", notes: "Benchmarking exists for summarization only." },
    delivery_feedback: { maturity: 3, evidence: "partial", priority: "Medium", owner: "Product operations", notes: "Post-pilot surveys and weekly issue review." },
    delivery_scale: { maturity: 2, evidence: "none", priority: "High", owner: "Service owner pending", notes: "No support model for scaled deployment." },
  },
};

const assessmentRoot = document.getElementById("assessment-root");
const roadmapRoot = document.getElementById("roadmap-root");
const template = document.getElementById("item-template");
const importInput = document.getElementById("import-file-input");

function createDefaultState() {
  const responses = {};
  DIMENSIONS.forEach((dimension) => {
    dimension.items.forEach((item) => {
      responses[item.id] = {
        maturity: 0,
        evidence: "none",
        priority: item.critical ? "High" : "Medium",
        owner: "",
        notes: "",
      };
    });
  });

  return {
    profile: {
      company: "",
      department: "Research and Development",
      assessmentLead: "",
      reviewDate: new Date().toISOString().slice(0, 10),
      reviewCadence: "Baseline",
      aiAmbition: "Operational efficiency",
      regulatedDomains: "",
      priorities: "",
    },
    responses,
  };
}

let state = loadState();

function cloneState(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultState();
    }

    const parsed = JSON.parse(raw);
    return mergeState(createDefaultState(), parsed);
  } catch (error) {
    return createDefaultState();
  }
}

function mergeState(baseState, importedState) {
  const merged = cloneState(baseState);
  if (importedState.profile) {
    Object.assign(merged.profile, importedState.profile);
  }

  if (importedState.responses) {
    Object.keys(merged.responses).forEach((key) => {
      if (importedState.responses[key]) {
        Object.assign(merged.responses[key], importedState.responses[key]);
      }
    });
  }

  return merged;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state, null, 2));
}

function getEvidenceMultiplier(value) {
  return EVIDENCE_OPTIONS.find((option) => option.value === value)?.multiplier ?? 0.55;
}

function calculateMetrics() {
  const dimensionScores = DIMENSIONS.map((dimension) => {
    const items = dimension.items.map((item) => {
      const response = state.responses[item.id];
      const evidenceMultiplier = getEvidenceMultiplier(response.evidence);
      const rawPercent = (Number(response.maturity) / 5) * 100;
      const validatedPercent = rawPercent * evidenceMultiplier;

      return {
        ...item,
        response,
        rawPercent,
        validatedPercent,
      };
    });

    const score =
      items.reduce((sum, item) => sum + item.validatedPercent, 0) /
      Math.max(items.length, 1);
    const evidenceConfidence =
      items.reduce((sum, item) => sum + getEvidenceMultiplier(item.response.evidence), 0) /
      Math.max(items.length, 1);

    return {
      ...dimension,
      items,
      score,
      evidenceConfidence,
    };
  });

  const overallScore = dimensionScores.reduce(
    (sum, dimension) => sum + dimension.score * dimension.weight,
    0
  );
  const confidenceScore =
    dimensionScores.reduce(
      (sum, dimension) => sum + dimension.evidenceConfidence * dimension.weight,
      0
    ) * 100;

  const allItems = dimensionScores.flatMap((dimension) =>
    dimension.items.map((item) => ({
      ...item,
      dimensionTitle: dimension.title,
      dimensionId: dimension.id,
    }))
  );

  const criticalGaps = allItems.filter(
    (item) => item.critical && (item.validatedPercent < 50 || Number(item.response.maturity) < 2)
  );

  const priorityActions = allItems
    .filter((item) => item.validatedPercent < 65)
    .sort((left, right) => {
      const leftRank = PRIORITY_OPTIONS.indexOf(left.response.priority);
      const rightRank = PRIORITY_OPTIONS.indexOf(right.response.priority);
      return leftRank - rightRank || left.validatedPercent - right.validatedPercent;
    });

  const strengths = [...allItems]
    .sort((left, right) => right.validatedPercent - left.validatedPercent)
    .slice(0, 3);

  const gaps = [...priorityActions].slice(0, 3);

  return {
    overallScore,
    confidenceScore,
    dimensionScores,
    allItems,
    criticalGaps,
    priorityActions,
    strengths,
    gaps,
  };
}

function getBand(score) {
  if (score >= 85) {
    return "Scaled";
  }
  if (score >= 70) {
    return "Operational";
  }
  if (score >= 55) {
    return "Structured";
  }
  if (score >= 40) {
    return "Emerging";
  }
  return "Ad hoc";
}

function buildAssessment() {
  assessmentRoot.innerHTML = "";

  DIMENSIONS.forEach((dimension) => {
    const card = document.createElement("section");
    card.className = "dimension-card";
    card.dataset.dimensionId = dimension.id;
    card.innerHTML = `
      <div class="dimension-card-header">
        <div>
          <h3>${dimension.title}</h3>
          <p>${dimension.description}</p>
        </div>
        <div class="dimension-score">
          <span class="mini-label">Weight ${(dimension.weight * 100).toFixed(0)}%</span>
          <strong id="score-${dimension.id}">0%</strong>
          <span id="band-${dimension.id}" class="muted-pill">Ad hoc</span>
        </div>
      </div>
      <div id="items-${dimension.id}" class="items-shell"></div>
    `;

    const itemsShell = card.querySelector(`#items-${dimension.id}`);

    dimension.items.forEach((item) => {
      const fragment = template.content.cloneNode(true);
      const article = fragment.querySelector(".assessment-item");
      article.dataset.itemId = item.id;

      fragment.querySelector(".item-title").textContent = item.title;
      fragment.querySelector(".item-guidance").textContent = item.guidance;
      fragment.querySelector(".item-badge").textContent = item.critical ? "Critical control" : "Standard control";

      const maturitySelect = fragment.querySelector(".maturity-select");
      MATURITY_OPTIONS.forEach((option) => {
        const el = document.createElement("option");
        el.value = option.value;
        el.textContent = option.label;
        maturitySelect.appendChild(el);
      });

      const evidenceSelect = fragment.querySelector(".evidence-select");
      EVIDENCE_OPTIONS.forEach((option) => {
        const el = document.createElement("option");
        el.value = option.value;
        el.textContent = option.label;
        evidenceSelect.appendChild(el);
      });

      const prioritySelect = fragment.querySelector(".priority-select");
      PRIORITY_OPTIONS.forEach((option) => {
        const el = document.createElement("option");
        el.value = option;
        el.textContent = option;
        prioritySelect.appendChild(el);
      });

      maturitySelect.name = `${item.id}-maturity`;
      evidenceSelect.name = `${item.id}-evidence`;
      prioritySelect.name = `${item.id}-priority`;

      const ownerInput = fragment.querySelector(".owner-input");
      ownerInput.name = `${item.id}-owner`;
      const notesInput = fragment.querySelector(".notes-input");
      notesInput.name = `${item.id}-notes`;

      itemsShell.appendChild(fragment);
    });

    assessmentRoot.appendChild(card);
  });
}

function fillProfile() {
  Object.entries(state.profile).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
}

function fillResponses() {
  Object.entries(state.responses).forEach(([itemId, response]) => {
    const article = document.querySelector(`[data-item-id="${itemId}"]`);
    if (!article) {
      return;
    }

    article.querySelector(".maturity-select").value = String(response.maturity);
    article.querySelector(".evidence-select").value = response.evidence;
    article.querySelector(".priority-select").value = response.priority;
    article.querySelector(".owner-input").value = response.owner;
    article.querySelector(".notes-input").value = response.notes;
  });
}

function syncProfileFromForm() {
  Object.keys(state.profile).forEach((key) => {
    const field = document.getElementById(key);
    if (field) {
      state.profile[key] = field.value;
    }
  });
}

function syncResponsesFromForm() {
  Object.keys(state.responses).forEach((itemId) => {
    const article = document.querySelector(`[data-item-id="${itemId}"]`);
    if (!article) {
      return;
    }

    state.responses[itemId] = {
      maturity: Number(article.querySelector(".maturity-select").value),
      evidence: article.querySelector(".evidence-select").value,
      priority: article.querySelector(".priority-select").value,
      owner: article.querySelector(".owner-input").value.trim(),
      notes: article.querySelector(".notes-input").value.trim(),
    };
  });
}

function renderDashboard() {
  const metrics = calculateMetrics();
  const overallScore = Math.round(metrics.overallScore);
  const confidenceScore = Math.round(metrics.confidenceScore);
  const band = getBand(overallScore);

  document.getElementById("dashboard-score").textContent = `${overallScore}%`;
  document.getElementById("dashboard-band").textContent = band;
  document.getElementById("dashboard-confidence").textContent = `Evidence confidence ${confidenceScore}%`;
  document.getElementById("critical-gaps-count").textContent = String(metrics.criticalGaps.length);
  document.getElementById("validated-controls-count").textContent = String(
    metrics.allItems.filter((item) => item.response.evidence === "validated").length
  );
  document.getElementById("priority-actions-count").textContent = String(
    metrics.priorityActions.slice(0, 6).length
  );
  document.getElementById("maturity-band").textContent = `${band} readiness`;
  document.getElementById("overall-score").textContent = `Overall score: ${overallScore}%`;

  metrics.dimensionScores.forEach((dimension) => {
    const score = Math.round(dimension.score);
    const scoreElement = document.getElementById(`score-${dimension.id}`);
    const bandElement = document.getElementById(`band-${dimension.id}`);
    if (scoreElement) {
      scoreElement.textContent = `${score}%`;
    }
    if (bandElement) {
      bandElement.textContent = getBand(score);
    }
  });

  renderDimensionSummary(metrics.dimensionScores);
  renderInsights("strengths-list", metrics.strengths, "Strongest evidence-backed controls have not emerged yet.");
  renderInsights("gaps-list", metrics.gaps, "No major gaps detected based on the current scoring.");
  renderRoadmap(metrics.priorityActions);
}

function renderDimensionSummary(dimensionScores) {
  const host = document.getElementById("dimension-summary");
  host.innerHTML = "";

  dimensionScores.forEach((dimension) => {
    const wrapper = document.createElement("div");
    wrapper.className = "dimension-bar";
    wrapper.innerHTML = `
      <div class="dimension-bar-top">
        <span>${dimension.title}</span>
        <span>${Math.round(dimension.score)}%</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${Math.max(dimension.score, 4)}%"></div>
      </div>
    `;
    host.appendChild(wrapper);
  });
}

function renderInsights(listId, items, emptyMessage) {
  const host = document.getElementById(listId);
  host.innerHTML = "";

  if (!items.length) {
    const li = document.createElement("li");
    li.textContent = emptyMessage;
    host.appendChild(li);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.dimensionTitle}: ${item.title} (${Math.round(item.validatedPercent)}%)`;
    host.appendChild(li);
  });
}

function renderRoadmap(priorityActions) {
  const phases = {
    "0-90 days": priorityActions
      .filter((item) => item.response.priority === "High")
      .slice(0, 4),
    "3-6 months": priorityActions
      .filter((item) => item.response.priority !== "Low")
      .slice(4, 8),
    "6-12 months": priorityActions.slice(8, 12),
  };

  roadmapRoot.innerHTML = "";

  const columns = document.createElement("div");
  columns.className = "roadmap-columns";

  Object.entries(phases).forEach(([phase, items]) => {
    const card = document.createElement("article");
    card.className = "roadmap-card";
    const listMarkup = items.length
      ? `<ul>${items
          .map(
            (item) =>
              `<li><strong>${item.dimensionTitle}</strong><br>${item.recommendation}</li>`
          )
          .join("")}</ul>`
      : `<p class="empty-state">No actions assigned to this window based on the current assessment.</p>`;

    card.innerHTML = `<h3>${phase}</h3>${listMarkup}`;
    columns.appendChild(card);
  });

  roadmapRoot.appendChild(columns);
}

function handleFormChange() {
  syncProfileFromForm();
  syncResponsesFromForm();
  saveState();
  renderDashboard();
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = state.profile.reviewDate || new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `sam-air-rd-${date}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      state = mergeState(createDefaultState(), parsed);
      saveState();
      fillProfile();
      fillResponses();
      renderDashboard();
    } catch (error) {
      window.alert("The selected file is not a valid SAM-AIR assessment export.");
    }
  };
  reader.readAsText(file);
}

function loadSample() {
  state = mergeState(createDefaultState(), SAMPLE_STATE);
  saveState();
  fillProfile();
  fillResponses();
  renderDashboard();
}

function resetAssessment() {
  state = createDefaultState();
  saveState();
  fillProfile();
  fillResponses();
  renderDashboard();
}

function initializeEvents() {
  document.getElementById("profile-form").addEventListener("input", handleFormChange);
  assessmentRoot.addEventListener("input", handleFormChange);
  assessmentRoot.addEventListener("change", handleFormChange);

  document.getElementById("save-button").addEventListener("click", () => {
    handleFormChange();
    window.alert("Assessment saved in this browser.");
  });
  document.getElementById("export-button").addEventListener("click", downloadJson);
  document
    .getElementById("import-trigger-button")
    .addEventListener("click", () => importInput.click());
  importInput.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) {
      importJson(file);
    }
    importInput.value = "";
  });
  document.getElementById("load-sample-button").addEventListener("click", loadSample);
  document.getElementById("reset-button").addEventListener("click", resetAssessment);
  document
    .getElementById("print-report-button")
    .addEventListener("click", () => window.print());
}

function init() {
  buildAssessment();
  fillProfile();
  fillResponses();
  initializeEvents();
  renderDashboard();
}

init();
