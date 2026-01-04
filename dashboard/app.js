const modules = [
  {
    id: "mcp-foundations",
    title: "MCP Foundations",
    category: "foundation",
    level: "Beginner",
    duration: "25 min",
    summary: "Understand MCP primitives, roles, and data flow between LLMs and SOC tooling.",
    objectives: [
      "Identify MCP roles (client, server, tool)",
      "Map telemetry sources to MCP tools",
      "Document trust boundaries",
    ],
  },
  {
    id: "soc-assistant",
    title: "Build the MCP SOC Assistant",
    category: "build",
    level: "Intermediate",
    duration: "45 min",
    summary: "Design tool schemas, enrich detections, and build playbook responses.",
    objectives: [
      "Author schemas for detection enrichment",
      "Connect to alert feeds",
      "Create response playbooks",
    ],
  },
  {
    id: "context-hygiene",
    title: "Context Hygiene & Data Minimization",
    category: "govern",
    level: "Intermediate",
    duration: "30 min",
    summary: "Segment sensitive telemetry, redact secrets, and define data retention rules.",
    objectives: [
      "Classify telemetry tiers",
      "Redact PII/secrets",
      "Set context TTL",
    ],
  },
  {
    id: "attack-surface",
    title: "MCP Attack Surface Mapping",
    category: "attack",
    level: "Intermediate",
    duration: "35 min",
    summary: "Enumerate tool permissions, data flows, and external integrations.",
    objectives: [
      "Inventory tool exposure",
      "Analyze tool chaining",
      "Define abuse cases",
    ],
  },
  {
    id: "prompt-injection",
    title: "Prompt Injection & Tool Abuse",
    category: "attack",
    level: "Advanced",
    duration: "40 min",
    summary: "Craft multi-step attacks against MCP toolchains and LLM prompts.",
    objectives: [
      "Build malicious payloads",
      "Escalate tool permissions",
      "Detect exfiltration",
    ],
  },
  {
    id: "guardrails",
    title: "Guardrails & Policy Enforcement",
    category: "defend",
    level: "Intermediate",
    duration: "35 min",
    summary: "Implement schema validation, approvals, and rate controls.",
    objectives: [
      "Add allowlists & deny rules",
      "Add approval gates",
      "Create risk scoring",
    ],
  },
  {
    id: "observability",
    title: "Observability & Forensics",
    category: "defend",
    level: "Intermediate",
    duration: "30 min",
    summary: "Instrument tool calls, log provenance, and build an audit trail.",
    objectives: [
      "Capture tool traces",
      "Build forensic timelines",
      "Set alerting thresholds",
    ],
  },
  {
    id: "secure-mcp",
    title: "Secure MCP Deployment",
    category: "govern",
    level: "Advanced",
    duration: "40 min",
    summary: "Deploy hardened MCP servers with auth, segmentation, and compliance checks.",
    objectives: [
      "Apply strong authN/Z",
      "Segment environments",
      "Align with governance",
    ],
  },
];

const labData = {
  blueprint: [
    "Define telemetry sources (SIEM, EDR, CloudTrail)",
    "Publish MCP tool schemas",
    "Run detection enrichment workflow",
    "Review evidence collection",
  ],
  injection: [
    "Seed the LLM with an adversarial prompt",
    "Trigger unsafe tool invocation",
    "Observe exfiltration path",
    "Apply schema validation to block",
  ],
  abuse: [
    "Enumerate privileged tools",
    "Chain tool calls to escalate",
    "Simulate data exfil",
    "Add approval gates and retries",
  ],
};

const terminalSteps = [
  "$ mcp guardrails --enable schema-validation",
  "[+] Schema validation enabled",
  "[+] 5 risky tool calls blocked",
  "$ mcp telemetry --trace 10",
  "[+] Tool traces exported to audit trail",
];

const modulesContainer = document.getElementById("modules");
const progressFill = document.getElementById("progressFill");
const progressValue = document.getElementById("progressValue");
const filters = document.querySelectorAll(".filter");
const searchInput = document.getElementById("moduleSearch");
const labButtons = document.querySelectorAll("[data-lab]");
const labStatus = document.getElementById("labStatus");
const labChecklist = document.getElementById("labChecklist");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const terminalOutput = document.getElementById("terminalOutput");

const state = {
  filter: "all",
  search: "",
  completed: new Set(),
};

const renderModules = () => {
  const filtered = modules.filter((module) => {
    const matchesFilter = state.filter === "all" || module.category === state.filter;
    const matchesSearch = module.title.toLowerCase().includes(state.search);
    return matchesFilter && matchesSearch;
  });

  modulesContainer.innerHTML = "";
  filtered.forEach((module) => {
    const card = document.createElement("article");
    card.className = "module-card";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = `${module.level} · ${module.duration}`;

    const title = document.createElement("h3");
    title.textContent = module.title;

    const summary = document.createElement("p");
    summary.textContent = module.summary;

    const list = document.createElement("ul");
    module.objectives.forEach((objective) => {
      const item = document.createElement("li");
      item.textContent = objective;
      list.appendChild(item);
    });

    const checkboxLabel = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = state.completed.has(module.id);
    checkbox.addEventListener("change", () => toggleCompletion(module.id));
    checkboxLabel.appendChild(checkbox);
    checkboxLabel.append("Mark as complete");

    card.append(badge, title, summary, list, checkboxLabel);
    modulesContainer.appendChild(card);
  });

  updateProgress();
};

const toggleCompletion = (id) => {
  if (state.completed.has(id)) {
    state.completed.delete(id);
  } else {
    state.completed.add(id);
  }
  updateProgress();
};

const updateProgress = () => {
  const total = modules.length;
  const completed = state.completed.size;
  const percent = Math.round((completed / total) * 100);
  progressFill.style.width = `${percent}%`;
  progressValue.textContent = `${percent}% complete`;
};

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((button) => button.classList.remove("active"));
    filter.classList.add("active");
    state.filter = filter.dataset.filter;
    renderModules();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value.trim().toLowerCase();
  renderModules();
});

labButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const labKey = button.dataset.lab;
    const tasks = labData[labKey];
    labStatus.textContent = `Active lab: ${button.closest("article").querySelector("h3").textContent}`;
    labChecklist.innerHTML = "";
    tasks.forEach((task) => {
      const item = document.createElement("li");
      item.textContent = task;
      labChecklist.appendChild(item);
    });
  });
});

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(quizForm);
  let score = 0;
  if (answers.get("q1") === "b") score += 1;
  if (answers.get("q2") === "b") score += 1;
  if (answers.get("q3") === "b") score += 1;

  quizResult.textContent = `You scored ${score}/3. ${score === 3 ? "Ready for live labs." : "Review the modules and try again."}`;
});

const startPath = document.getElementById("startPath");
const openLab = document.getElementById("openLab");

startPath.addEventListener("click", () => {
  document.getElementById("learning-path").scrollIntoView({ behavior: "smooth" });
});

openLab.addEventListener("click", () => {
  document.getElementById("labs").scrollIntoView({ behavior: "smooth" });
});

const playTerminal = () => {
  let stepIndex = 0;
  setInterval(() => {
    if (stepIndex >= terminalSteps.length) {
      stepIndex = 0;
      terminalOutput.textContent = "$ mcp scan --profile soc-assistant\n[+] 12 tools registered\n[+] 4 telemetry connectors live\n[!] 2 risky tools flagged for review";
      return;
    }
    terminalOutput.textContent += `\n${terminalSteps[stepIndex]}`;
    stepIndex += 1;
  }, 4000);
};

renderModules();
playTerminal();
