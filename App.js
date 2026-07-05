// KNOWLEDGEGRAPH AI — MOCK ENTERPRISE DATABASE
const MockDatabase = {
  employees: [
    {
      id: "emp-1",
      name: "Sarah Jenkins",
      role: "Lead Cloud Architect",
      email: "sarah.j@enterprise.ai",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      skills: ["AWS", "Kubernetes", "Multi-region Failover", "Terraform", "Security Auditing"],
      expertiseScore: 96,
      knowledgeRiskScore: 92,
      isSPOF: true,
      spofReason: "Sole engineer with credentials and deep deployment knowledge of the Multi-Region AWS Kubernetes Failover setup and payment gateway sync workflows.",
      currentTasks: [
        "Migrate cluster to EKS v1.30",
        "Perform quarterly security audit",
        "Document disaster recovery process"
      ],
      manager: "Marcus Vance (VP Eng)",
      team: "Platform Architecture",
      documentsCreated: ["doc-101", "doc-105"],
      meetingsAttended: ["meet-201", "meet-203"],
      projectsConnected: ["proj-1"]
    },
    {
      id: "emp-2",
      name: "Alex Rivera",
      role: "Senior Backend Engineer",
      email: "alex.r@enterprise.ai",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      skills: ["Go", "gRPC", "PostgreSQL", "Kafka", "Payment Integration"],
      expertiseScore: 89,
      knowledgeRiskScore: 84,
      isSPOF: true,
      spofReason: "Only engineer maintaining the legacy Stripe connector and merchant billing settlement system (Project Ledger).",
      currentTasks: [
        "Optimize SQL indexes for billing queries",
        "Integrate Apple Pay API",
        "Resolve latency spike on webhook receiver"
      ],
      manager: "Marcus Vance (VP Eng)",
      team: "Core Platform",
      documentsCreated: ["doc-102", "doc-106"],
      meetingsAttended: ["meet-202"],
      projectsConnected: ["proj-1", "proj-2"]
    },
    {
      id: "emp-3",
      name: "Elena Rostova",
      role: "Product Director",
      email: "elena.r@enterprise.ai",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      skills: ["Product Roadmap", "Stakeholder Management", "UX Strategy", "Agile Methodologies"],
      expertiseScore: 92,
      knowledgeRiskScore: 35,
      isSPOF: false,
      currentTasks: [
        "Finalize roadmap for Project Atlas Q3 deliverables",
        "Conduct user feedback interviews for next-gen search UI",
        "Align budget with leadership"
      ],
      manager: "Diana Prince (Chief Product Officer)",
      team: "Product Management",
      documentsCreated: ["doc-103"],
      meetingsAttended: ["meet-201", "meet-202"],
      projectsConnected: ["proj-1", "proj-3"]
    },
    {
      id: "emp-4",
      name: "David Kim",
      role: "DevOps Engineer",
      email: "david.k@enterprise.ai",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      skills: ["Docker", "GitHub Actions", "ArgoCD", "Python", "Monitoring (Datadog)"],
      expertiseScore: 78,
      knowledgeRiskScore: 48,
      isSPOF: false,
      currentTasks: [
        "Automate preview environments for Frontend PRs",
        "Update Docker base images to alpine v3.20",
        "Configure Datadog alerts for HTTP 5xx responses"
      ],
      manager: "Sarah Jenkins (Lead Cloud Architect)",
      team: "Platform Architecture",
      documentsCreated: ["doc-104"],
      meetingsAttended: ["meet-201", "meet-203"],
      projectsConnected: ["proj-1"]
    },
    {
      id: "emp-5",
      name: "Marcus Vance",
      role: "VP of Engineering",
      email: "marcus.v@enterprise.ai",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      skills: ["System Architecture", "Leadership", "Technical Strategy", "Resource Planning"],
      expertiseScore: 95,
      knowledgeRiskScore: 25,
      isSPOF: false,
      currentTasks: [
        "Approve quarterly cloud budget",
        "Conduct 1-on-1s with tech leads",
        "Review architectural designs for multi-tenant migration"
      ],
      manager: "Thomas Anderson (CTO)",
      team: "Engineering Leadership",
      documentsCreated: [],
      meetingsAttended: ["meet-201", "meet-203"],
      projectsConnected: ["proj-1", "proj-2", "proj-3"]
    },
    {
      id: "emp-6",
      name: "Sophia Martinez",
      role: "Senior Frontend Engineer",
      email: "sophia.m@enterprise.ai",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      skills: ["React Native", "TypeScript", "TailwindCSS", "Next.js", "State Management"],
      expertiseScore: 87,
      knowledgeRiskScore: 52,
      isSPOF: false,
      currentTasks: [
        "Implement glassmorphism cards in mobile dashboard",
        "Fix touch gesture latency in graph visualizer",
        "Set up standard linting configurations"
      ],
      manager: "Marcus Vance (VP Eng)",
      team: "Core Experience",
      documentsCreated: ["doc-108"],
      meetingsAttended: ["meet-201"],
      projectsConnected: ["proj-1", "proj-3"]
    }
  ],

  documents: [
    {
      id: "doc-101",
      title: "Kubernetes Multi-Region Setup Guide v2.pdf",
      type: "PDF",
      summary: "Comprehensive step-by-step instructions for deploying and configuring our Kubernetes cluster across AWS us-east-1 and eu-west-1. Detailed section on Route53 latency routing, EKS cluster syncing, and backup restore schedules.",
      topics: ["Infrastructure", "AWS", "EKS", "Kubernetes", "Disaster Recovery"],
      tags: ["Active", "Verified", "Infrastructure"],
      ownerId: "emp-1",
      ownerName: "Sarah Jenkins",
      uploadDate: "2026-05-15",
      size: "4.2 MB",
      version: "2.4",
      versions: [
        { version: "2.4", date: "2026-05-15", author: "Sarah Jenkins", comment: "Updated Helm charts configuration and cert-manager configs." },
        { version: "2.0", date: "2026-02-10", author: "Sarah Jenkins", comment: "Initial rewrite for multi-region setup guidelines." }
      ],
      isOutdated: false,
      isDuplicate: false,
      aiRecommendations: ["Update credentials links to SSM Parameter Store", "Share with DevOps team for cross-training"]
    },
    {
      id: "doc-102",
      title: "Payment Gateway Authentication Specs.docx",
      type: "Word",
      summary: "Technical specifications explaining JWT token signing and OAuth2 protocols between our core microservices and the Stripe/Adyen gateways. Covers webhook authentication, key rotation, and HMAC verification.",
      topics: ["Security", "API", "Billing", "Auth", "Stripe"],
      tags: ["Active", "API Specs", "Finance"],
      ownerId: "emp-2",
      ownerName: "Alex Rivera",
      uploadDate: "2026-06-01",
      size: "1.8 MB",
      version: "1.2",
      versions: [
        { version: "1.2", date: "2026-06-01", author: "Alex Rivera", comment: "Added Adyen integration signature verifications." },
        { version: "1.0", date: "2026-01-15", author: "Alex Rivera", comment: "Initial release." }
      ],
      isOutdated: false,
      isDuplicate: false,
      aiRecommendations: ["Add sequence diagrams for OAuth2 flows", "Perform security review before Q3 launch"]
    },
    {
      id: "doc-103",
      title: "Project Atlas Q3 Roadmap.pptx",
      type: "PowerPoint",
      summary: "Executive roadmap slide deck for Project Atlas, outlining primary objectives, key features (graph search, semantic indexer, app sync), timelines, risk factors, and department resource allocations.",
      topics: ["Roadmap", "Project Atlas", "Milestones", "Product Strategy"],
      tags: ["Roadmap", "Product", "Executive"],
      ownerId: "emp-3",
      ownerName: "Elena Rostova",
      uploadDate: "2026-06-20",
      size: "8.5 MB",
      version: "1.0",
      versions: [
        { version: "1.0", date: "2026-06-20", author: "Elena Rostova", comment: "Roadmap finalized with leadership." }
      ],
      isOutdated: false,
      isDuplicate: false,
      aiRecommendations: ["Sync timeline changes with Jira epics", "Invite engineering team to review resource allocation slides"]
    },
    {
      id: "doc-104",
      title: "Legacy Kubernetes Deployment Guide (OLD).pdf",
      type: "PDF",
      summary: "Old tutorial outlining legacy configurations for single-cluster Kubernetes setups on AWS. Uses deprecated API versions and contains outdated credential links.",
      topics: ["Infrastructure", "EKS", "Kubernetes"],
      tags: ["Outdated", "Infrastructure"],
      ownerId: "emp-4",
      ownerName: "David Kim",
      uploadDate: "2024-03-12",
      size: "3.1 MB",
      version: "1.0",
      versions: [
        { version: "1.0", date: "2024-03-12", author: "David Kim", comment: "Initial old version." }
      ],
      isOutdated: true,
      outdatedReason: "Superceded by K8s Multi-Region Setup Guide v2.pdf. Uses outdated API versions (apps/v1beta1) and references decommissioned staging server clusters.",
      isDuplicate: false,
      aiRecommendations: ["Mark document as ARCHIVED", "Add redirect header to Kubernetes Multi-Region Setup Guide v2.pdf"]
    },
    {
      id: "doc-105",
      title: "Disaster Recovery Draft.txt",
      type: "Text",
      summary: "Draft text detailing cluster failover actions, including manual DB switchover scripts, DNS routing swaps, and testing drills.",
      topics: ["Disaster Recovery", "Infrastructure", "EKS"],
      tags: ["Draft", "Infrastructure"],
      ownerId: "emp-1",
      ownerName: "Sarah Jenkins",
      uploadDate: "2026-07-02",
      size: "24 KB",
      version: "0.1",
      versions: [{ version: "0.1", date: "2026-07-02", author: "Sarah Jenkins", comment: "Raw brainstorming text." }],
      isOutdated: false,
      isDuplicate: true,
      duplicateOf: "doc-101",
      duplicateReason: "Matches 82% content similarity with 'Kubernetes Multi-Region Setup Guide v2.pdf' under the Disaster Recovery Section.",
      aiRecommendations: ["Merge contents with official DR Document v2", "Delete duplicate draft to reduce clutter"]
    }
  ],

  meetings: [
    {
      id: "meet-201",
      title: "Project Atlas Architecture Kickoff",
      date: "2026-06-29",
      duration: "45 mins",
      summary: "Launch of Project Atlas. The architecture was finalized to use Neo4j AuraDB as the graph database, deployed inside AWS private VPC, and powered by Expo React Native frontend.",
      decisions: [
        "Use Neo4j AuraDB as primary Knowledge Graph Database.",
        "Deploy the backend services on AWS EKS using private subnets.",
        "Use Expo Router/React Native for cross-platform app shell."
      ],
      actionItems: [
        { description: "Deploy Neo4j AuraDB dev cluster on AWS EKS", assigneeName: "Sarah Jenkins", dueDate: "2026-07-10", status: "In Progress" },
        { description: "Set up CI/CD workflows on GitHub repository", assigneeName: "David Kim", dueDate: "2026-07-12", status: "Pending" },
        { description: "Initialize Expo mobile application repository and configure styling", assigneeName: "Sophia Martinez", dueDate: "2026-07-08", status: "Completed" }
      ],
      linkedProjectId: "proj-1",
      linkedProjectName: "Project Atlas",
      transcript: [
        { time: "00:05", speaker: "Elena Rostova", text: "Welcome everyone. Today we are launching Project Atlas, our Living Company Brain. We need to align on databases." },
        { time: "02:15", speaker: "Sarah Jenkins", text: "From an infrastructure standpoint, Neo4j AuraDB is perfectly suited for building the knowledge graph. We will deploy it inside our private AWS VPC." },
        { time: "08:30", speaker: "Marcus Vance", text: "Agreed. Sarah will set up EKS networking, and Sophia will handle React Native and standard Expo bundling." },
        { time: "15:45", speaker: "David Kim", text: "I'll create the automated CI/CD pipeline on GitHub Actions to deploy to staging." }
      ]
    },
    {
      id: "meet-202",
      title: "Payment gateway key rotation & settlement review",
      date: "2026-07-01",
      duration: "30 mins",
      summary: "Discussion on rotating payment credentials and migration to HashiCorp Vault. Highlights key risks surrounding manual release pipelines due to resource constraints.",
      decisions: [
        "Migrate Stripe and Adyen secret keys to HashiCorp Vault by Q3.",
        "Alex Rivera to manually oversee the first automated credential rotation."
      ],
      actionItems: [
        { description: "Migrate merchant secret keys to HashiCorp Vault", assigneeName: "Alex Rivera", dueDate: "2026-07-15", status: "In Progress" },
        { description: "Document Stripe webhooks callback error-handling flow", assigneeName: "Alex Rivera", dueDate: "2026-07-20", status: "Pending" }
      ],
      linkedProjectId: "proj-2",
      linkedProjectName: "Project Ledger",
      transcript: [
        { time: "01:20", speaker: "Alex Rivera", text: "We need to rotate Stripe private keys. Currently, they are stored in SSM. I am moving them to HashiCorp Vault." },
        { time: "06:10", speaker: "Elena Rostova", text: "How does this affect the settlement timing for merchants? Will payouts delay?" },
        { time: "08:45", speaker: "Alex Rivera", text: "No, key rotation is instant. But since I am the only one who knows the scheduler code, I should run it manually first." }
      ]
    }
  ],

  projects: [
    {
      id: "proj-1",
      name: "Project Atlas",
      codeName: "ATLAS",
      description: "Company-wide initiative to organize knowledge, people, documents, and relationships into an interactive Neo4j knowledge graph powered by AI models.",
      members: ["emp-1", "emp-3", "emp-4", "emp-5", "emp-6"],
      repos: ["github.com/enterprise/atlas-core-backend", "github.com/enterprise/atlas-mobile-expo"],
      docs: ["doc-101", "doc-103", "doc-105"],
      meetings: ["meet-201"],
      healthScore: 88,
      openTasks: 14,
      risks: [
        "Infrastructure is heavily dependent on Sarah Jenkins (SPOF Cloud Architect).",
        "Integration timeline with Confluence APIs is tight."
      ],
      decisions: [
        "Approved Neo4j AuraDB Cloud cluster implementation.",
        "Decided to build mobile client in Expo React Native."
      ],
      dependencies: "Depends on payment gateway stable APIs from Project Ledger for premium billing features."
    },
    {
      id: "proj-2",
      name: "Project Ledger",
      codeName: "LEDGER",
      description: "Re-architecture of the merchant billing settlement scheduler, core payment gateway webhooks, and ledger database schemas.",
      members: ["emp-2", "emp-5"],
      repos: ["github.com/enterprise/ledger-billing-processor"],
      docs: ["doc-102"],
      meetings: ["meet-202"],
      healthScore: 45,
      openTasks: 22,
      risks: [
        "Alex Rivera is the ONLY developer on the ledger billing system.",
        "Documentation coverage is currently under 30% for webhook endpoints.",
        "Outdated dependency packages are raising critical security flags."
      ],
      decisions: [
        "Migrate billing keys to Vault.",
        "Schedule legacy Stripe microservice sunset for Q4."
      ],
      dependencies: "Core platform blocker. Essential for all active merchant processing projects."
    },
    {
      id: "proj-3",
      name: "Project Horizon",
      codeName: "HORIZON",
      description: "Design revamp and layout overhauls for external user dashboards, optimizing usability and client onboarding flows.",
      members: ["emp-3", "emp-6"],
      repos: ["github.com/enterprise/horizon-nextjs-dashboard"],
      docs: [],
      meetings: [],
      healthScore: 95,
      openTasks: 5,
      risks: [
        "No current blocker risks. Design assets are signed off."
      ],
      decisions: [
        "Use TailwindCSS and Next.js App Router for frontend core structures."
      ],
      dependencies: "None. Autonomous frontend implementation."
    }
  ],

  graphData: {
    nodes: [
      { id: "dept-1", label: "Platform Eng", type: "department", val: 30, details: "Platform architecture and infrastructure automation." },
      { id: "dept-2", label: "Core Experience", type: "department", val: 25, details: "Design, mobile client, and frontend architectures." },
      { id: "dept-3", label: "Product Mgt", type: "department", val: 20, details: "Roadmaps, stakeholder alignment, and product specifications." },
      { id: "emp-1", label: "Sarah Jenkins", type: "employee", val: 24, details: "Lead Cloud Architect (SPOF)" },
      { id: "emp-2", label: "Alex Rivera", type: "employee", val: 24, details: "Senior Backend Developer (SPOF)" },
      { id: "emp-3", label: "Elena Rostova", type: "employee", val: 20, details: "Product Director" },
      { id: "emp-4", label: "David Kim", type: "employee", val: 18, details: "DevOps Engineer" },
      { id: "emp-6", label: "Sophia Martinez", type: "employee", val: 18, details: "Senior Frontend Engineer" },
      { id: "proj-1", label: "Project Atlas", type: "project", val: 28, details: "AI Company Brain Project" },
      { id: "proj-2", label: "Project Ledger", type: "project", val: 26, details: "Billing & Settlement Revamp" },
      { id: "proj-3", label: "Project Horizon", type: "project", val: 22, details: "Next-gen Web Dashboard" },
      { id: "doc-101", label: "K8s Multi-Region Guide", type: "document", val: 15, details: "AWS deployment guidelines" },
      { id: "doc-102", label: "Payment Auth Specs", type: "document", val: 15, details: "Webhook JWT signatures specifications" },
      { id: "doc-103", label: "Atlas Q3 Roadmap", type: "document", val: 15, details: "Roadmap slide deck" },
      { id: "meet-201", label: "Atlas Kickoff Sync", type: "meeting", val: 16, details: "Project Atlas initial architecture" },
      { id: "meet-202", label: "Settlement Review", type: "meeting", val: 16, details: "Key rotation planning session" },
      { id: "tech-1", label: "Neo4j AuraDB", type: "database", val: 18, details: "Graph database engine housing Project Atlas relations." },
      { id: "tech-2", label: "Stripe Webhook API", type: "api", val: 18, details: "Stripe settlement API hooks." }
    ],
    links: [
      { source: "emp-1", target: "dept-1", type: "Reports To" },
      { source: "emp-4", target: "emp-1", type: "Reports To" },
      { source: "emp-2", target: "dept-1", type: "Reports To" },
      { source: "emp-6", target: "dept-2", type: "Reports To" },
      { source: "emp-3", target: "dept-3", type: "Reports To" },
      { source: "emp-1", target: "proj-1", type: "Worked On" },
      { source: "emp-4", target: "proj-1", type: "Worked On" },
      { source: "emp-6", target: "proj-1", type: "Worked On" },
      { source: "emp-3", target: "proj-1", type: "Worked On" },
      { source: "emp-2", target: "proj-2", type: "Worked On" },
      { source: "emp-6", target: "proj-3", type: "Worked On" },
      { source: "emp-3", target: "proj-3", type: "Worked On" },
      { source: "emp-1", target: "doc-101", type: "Created" },
      { source: "emp-2", target: "doc-102", type: "Created" },
      { source: "emp-3", target: "doc-103", type: "Created" },
      { source: "doc-101", target: "proj-1", type: "Updated" },
      { source: "doc-103", target: "proj-1", type: "Updated" },
      { source: "doc-102", target: "proj-2", type: "Updated" },
      { source: "meet-201", target: "proj-1", type: "Connected To" },
      { source: "meet-202", target: "proj-2", type: "Connected To" },
      { source: "proj-1", target: "tech-1", type: "Uses" },
      { source: "proj-2", target: "tech-2", type: "Uses" },
      { source: "proj-1", target: "proj-2", type: "Depends On" }
    ]
  },

  aiInsights: {
    knowledgeGaps: [
      { id: "gap-1", title: "Adyen Integration Webhook Fallback", description: "No documentation available covering payment webhook failure modes or retry strategies. Moderate risk.", severity: "warning" },
      { id: "gap-2", title: "SSO Key Rotation Manual Override", description: "No documentation on emergency bypass procedures if Okta service experiences outage. High risk.", severity: "danger" }
    ],
    duplicates: [
      { id: "dup-1", docName: "Disaster Recovery Draft.txt", duplicateOf: "Kubernetes Multi-Region Setup Guide v2.pdf", matchPercentage: 82, owner: "Sarah Jenkins" }
    ],
    overloadedEmployees: [
      { id: "ol-1", employeeName: "Sarah Jenkins", openTasks: 3, connectedProjects: 1, spofAlert: true, riskIndex: "Critical" },
      { id: "ol-2", employeeName: "Alex Rivera", openTasks: 3, connectedProjects: 2, spofAlert: true, riskIndex: "High" }
    ],
    skillDistribution: [
      { skill: "Kubernetes", count: 2, level: "Advanced" },
      { skill: "Go Language", count: 1, level: "Advanced (SPOF)" },
      { skill: "React Native", count: 2, level: "Intermediate" },
      { skill: "Neo4j AuraDB", count: 1, level: "Basic" }
    ]
  },

  connectedApps: [
    { id: "app-slack", name: "Slack", status: "Synced", syncTime: "2 mins ago", docsImported: 452, icon: "message-square" },
    { id: "app-teams", name: "Microsoft Teams", status: "Synced", syncTime: "1 hour ago", docsImported: 120, icon: "message-circle" },
    { id: "app-github", name: "GitHub", status: "Synced", syncTime: "5 mins ago", docsImported: 89, icon: "git-branch" },
    { id: "app-jira", name: "Jira", status: "Synced", syncTime: "12 mins ago", docsImported: 312, icon: "check-square" },
    { id: "app-notion", name: "Notion", status: "Syncing", syncTime: "In progress...", docsImported: 58, icon: "book-open" },
    { id: "app-drive", name: "Google Drive", status: "Synced", syncTime: "30 mins ago", docsImported: 1450, icon: "file-text" },
    { id: "app-confluence", name: "Confluence", status: "Disconnected", syncTime: "Never", docsImported: 0, icon: "compass" }
  ],

  notifications: [
    { id: "notif-1", type: "risk", title: "Critical Knowledge Risk Detected", message: "Only one employee (Sarah Jenkins) maintains deployment control configs for EKS Multi-Region setup.", time: "10 mins ago", unread: true },
    { id: "notif-2", type: "duplicate", title: "Duplicate File Uploaded", message: "Disaster Recovery Draft.txt matches 82% of Kubernetes Multi-Region Setup Guide v2.pdf.", time: "1 hour ago", unread: true }
  ],
  
  logs: [
    { time: '09:42:01', service: 'Neo4j Commit', msg: 'Updated 26 node connections for Sarah Jenkins' },
    { time: '09:40:15', service: 'Slack Webhook', msg: 'Successfully parsed 12 messages from channel #deployments' },
    { time: '09:35:10', service: 'OCR Ingress', msg: 'Finished OCR ingestion for Kubernetes Setup Guide' }
  ]
};

// Global App States
let appActiveView = 'dashboard';
let activeDocTab = 'ALL';
let activeUploadProgressInterval = null;
let activeMeetingTimerInterval = null;
let activeWaveformIntervals = [];

// Initialize Page
window.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();
  
  // Start Splash transition
  setTimeout(() => {
    switchAuthScreen('login');
  }, 2200);

  // Populate Lists
  populateDashboardRisks();
  populateDashboardActivity();
  populateNotificationsDropdown();
  populateDocumentsList();
  populateMeetingsList();
  populateEmployeesList();
  populateProjectsList();
  populateConnectedApps();
  populateAdminLogs();
  renderInsights();
});

// View Router
function switchSection(sectionId) {
  // Hide dropdowns
  document.querySelectorAll('.dropdown-panel').forEach(d => d.classList.remove('active'));
  
  // Toggle Active menus
  document.querySelectorAll('.menu-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('onclick').includes(sectionId)) {
      item.classList.add('active');
    }
  });

  // Toggle sections
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.classList.remove('active');
  });
  
  const targetSection = document.getElementById(`${sectionId}-section`);
  if (targetSection) {
    targetSection.classList.add('active');
    appActiveView = sectionId;
    
    // Custom trigger hooks
    if (sectionId === 'graph') {
      setTimeout(initKnowledgeGraph, 50);
    }
  }
}

function switchAuthScreen(screen) {
  document.querySelectorAll('.auth-flow-screen').forEach(s => s.style.display = 'none');
  
  if (screen === 'main') {
    document.getElementById('auth-overlay').classList.add('hidden');
  } else {
    document.getElementById('auth-overlay').classList.remove('hidden');
    document.getElementById(`${screen}-screen`).style.display = 'block';
  }
}

function handleAuthSubmit(type) {
  if (type === 'forgot') {
    const emailVal = document.getElementById('forgot-email').value;
    alert(`A recovery authentication token has been sent to ${emailVal || 'your email'}.`);
    switchAuthScreen('login');
  } else {
    switchAuthScreen('main');
    switchSection('dashboard');
  }
}

function handleDeauthorize() {
  switchAuthScreen('login');
}

// Dropdowns
function toggleDropdown(id) {
  const panel = document.getElementById(id);
  const isOpen = panel.classList.contains('active');
  document.querySelectorAll('.dropdown-panel').forEach(p => p.classList.remove('active'));
  if (!isOpen) {
    panel.classList.add('active');
  }
}

// Notification lists POPULATION
function populateNotificationsDropdown() {
  const container = document.getElementById('notif-dropdown-list');
  const badge = document.getElementById('notif-badge');
  if (!container) return;

  if (MockDatabase.notifications.length === 0) {
    badge.style.display = 'none';
    container.innerHTML = `
      <div style="text-align: center; padding: 24px 0; color: var(--text-dim); font-size: 12px;">
        <i data-lucide="check" style="color: var(--accent-color); width: 24px; margin-bottom: 8px;"></i>
        <p>All systems synced cleanly.</p>
      </div>
    `;
    lucide.createIcons({ attrs: { class: 'lucide-custom' } });
    return;
  }

  badge.style.display = 'flex';
  badge.innerText = MockDatabase.notifications.length;

  container.innerHTML = MockDatabase.notifications.map(notif => {
    let icon = 'bell';
    let color = 'var(--primary-color)';
    let bg = 'rgba(139,92,246,0.1)';
    if (notif.type === 'risk') { color = 'var(--danger-color)'; bg = 'rgba(239,68,68,0.1)'; icon = 'alert-triangle'; }
    if (notif.type === 'duplicate') { color = 'var(--warning-color)'; bg = 'rgba(245,158,11,0.1)'; icon = 'layers'; }
    
    return `
      <div class="notif-dropdown-item" onclick="handleNotificationRouting('${notif.type}')">
        <div class="notif-dropdown-icon" style="background: ${bg}; color: ${color};">
          <i data-lucide="${icon}" style="width: 14px; height: 14px;"></i>
        </div>
        <div class="notif-dropdown-meta">
          <div class="notif-dropdown-title">${notif.title}</div>
          <div class="notif-dropdown-desc">${notif.message}</div>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function clearNotifications() {
  MockDatabase.notifications = [];
  populateNotificationsDropdown();
}

function handleNotificationRouting(type) {
  document.getElementById('notif-dropdown').classList.remove('active');
  if (type === 'risk') {
    switchSection('profiles');
    inspectEmployee('emp-1');
  } else if (type === 'duplicate') {
    switchSection('docs');
    switchDocTab('DUPLICATES', document.querySelectorAll('.tab-btn')[2]);
    inspectDocument('doc-105');
  }
}

// Dashboard details
function populateDashboardRisks() {
  const container = document.getElementById('dashboard-risk-list');
  const countBadge = document.getElementById('risk-count');
  if (!container) return;

  const spofs = MockDatabase.employees.filter(emp => emp.isSPOF);
  countBadge.innerText = `${spofs.length} High Risks`;

  container.innerHTML = spofs.map(emp => `
    <div class="risk-alert-card critical">
      <div class="risk-card-header">
        <img src="${emp.avatar}" class="risk-avatar" alt="${emp.name}">
        <div class="risk-card-meta">
          <div class="risk-card-name">${emp.name}</div>
          <div class="risk-card-role">${emp.role} • ${emp.team}</div>
        </div>
        <div class="risk-score-badge">${emp.knowledgeRiskScore}% SPOF</div>
      </div>
      <div class="risk-card-body">
        ${emp.spofReason}
      </div>
      <div class="risk-card-footer">
        <div class="risk-mitigation">Action: Shadow training recommended</div>
        <button class="risk-profile-btn" onclick="switchSection('profiles'); inspectEmployee('${emp.id}')">View Profile</button>
      </div>
    </div>
  `).join('');
}

function populateDashboardActivity() {
  const container = document.getElementById('dashboard-activity-list');
  if (!container) return;

  container.innerHTML = `
    <div class="notif-dropdown-item" style="cursor: default;">
      <div class="notif-dropdown-icon" style="background: rgba(59,130,246,0.1); color: var(--secondary-color);">
        <i data-lucide="edit-3" style="width: 14px;"></i>
      </div>
      <div class="notif-dropdown-meta">
        <div class="notif-dropdown-title">Sarah Jenkins updated setup document</div>
        <div class="notif-dropdown-desc">Kubernetes Multi-Region setup Guide v2.pdf • 2 hours ago</div>
      </div>
    </div>
    <div class="notif-dropdown-item" style="cursor: default;">
      <div class="notif-dropdown-icon" style="background: rgba(16,185,129,0.1); color: var(--accent-color);">
        <i data-lucide="message-square" style="width: 14px;"></i>
      </div>
      <div class="notif-dropdown-meta">
        <div class="notif-dropdown-title">Slack Sync Completed</div>
        <div class="notif-dropdown-desc">Parsed channel #ops-deployments • 4 hours ago</div>
      </div>
    </div>
    <div class="notif-dropdown-item" style="cursor: default;">
      <div class="notif-dropdown-icon" style="background: rgba(139,92,246,0.1); color: var(--primary-color);">
        <i data-lucide="mic" style="width: 14px;"></i>
      </div>
      <div class="notif-dropdown-meta">
        <div class="notif-dropdown-title">Meeting transcript compiled</div>
        <div class="notif-dropdown-desc">Stripe Key rotation sync • Yesterday</div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// Global search redirection
function executeGlobalSearch() {
  const input = document.getElementById('global-search-input');
  if (!input.value.trim()) return;
  const q = input.value;
  input.value = '';
  switchSection('chat');
  handleSendChatMessage(q);
}

function quickSearchExample(val) {
  const cleanQ = val.replace(/"/g, '');
  switchSection('chat');
  handleSendChatMessage(cleanQ);
}

// AI Copilot Chat simulator
const chatLog = document.getElementById('chat-log');
const chatInput = document.getElementById('chat-input');
const chatSendBtn = document.getElementById('chat-send-btn');

if (chatInput) {
  chatInput.addEventListener('input', () => {
    chatSendBtn.disabled = !chatInput.value.trim();
  });
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submitChatMessage();
  });
}

// Initialize chat log welcome bubble
if (chatLog) {
  chatLog.innerHTML = `
    <div class="chat-bubble-wrapper ai">
      <div class="ai-icon-bubble"><i data-lucide="sparkles" style="width:14px;"></i></div>
      <div class="bubble-content-block">
        <div class="chat-bubble">
          Hello! I am your Living Company Brain AI assistant. I index and synchronize knowledge across Slack, Teams, GitHub, Jira, Confluence, and internal documents. Ask me anything about engineering architecture, deployment pipelines, team allocations, or decisions.
        </div>
      </div>
    </div>
  `;
}

function submitChatMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = '';
  chatSendBtn.disabled = true;
  handleSendChatMessage(text);
}

function handleSendChatMessage(query) {
  // Append User message
  chatLog.innerHTML += `
    <div class="chat-bubble-wrapper user">
      <div class="bubble-content-block">
        <div class="chat-bubble">${query}</div>
      </div>
    </div>
  `;
  chatLog.scrollTop = chatLog.scrollHeight;

  // Append Thinking state
  const thinkingId = `think-${Date.now()}`;
  chatLog.innerHTML += `
    <div class="chat-bubble-wrapper ai" id="${thinkingId}">
      <div class="ai-icon-bubble"><i data-lucide="sparkles" style="width:14px;"></i></div>
      <div class="bubble-content-block">
        <div class="chat-bubble thinking-bubble">
          <div class="indicator-dot" style="background: var(--primary-color); width: 6px; height: 6px; animation: glowPulse 1s infinite;"></div>
          <span class="thinking-text">Cross-referencing VPC indexing layers...</span>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
  chatLog.scrollTop = chatLog.scrollHeight;

  // Simulate thinking lag
  setTimeout(() => {
    const thinkBubble = document.getElementById(thinkingId);
    if (thinkBubble) thinkBubble.remove();
    
    let answerText = "";
    let confidence = 70;
    let citations = [];
    let docs = [];
    let emps = [];
    let followups = [];

    const normQ = query.toLowerCase();

    if (normQ.includes('deployment') || normQ.includes('pipeline') || normQ.includes('kubernetes') || normQ.includes('eks')) {
      answerText = "Our deployment pipeline builds via GitHub Actions and deploys directly to AWS EKS (Elastic Kubernetes Service) clusters located in us-east-1 and eu-west-1. The active disaster recovery setups, cert-manager configs, and DNS latency routers are configured inside a Terraform schema.";
      confidence = 96;
      citations = ["Confluence: Infrastructure Guide v2.pdf", "GitHub: atlas-core-backend/.github/workflows/deploy.yml"];
      docs = ["doc-101"];
      emps = ["emp-1", "emp-4"];
      followups = ["How do we recover from a primary region AWS outage?", "Review EKS cluster scaling limitations."];
    } else if (normQ.includes('atlas') || normQ.includes('project atlas')) {
      answerText = "Project Atlas is our organization's high-priority initiative to compile cross-department intelligence into a unified graph powered by Neo4j AuraDB. Key deliverables for Q3 include establishing automated syncing hooks with Confluence and Google Drive APIs.";
      confidence = 91;
      citations = ["Slides: Project Atlas Q3 Roadmap.pptx", "Meeting Transcript: Atlas Architecture Kickoff"];
      docs = ["doc-103", "doc-101"];
      emps = ["emp-3", "emp-6", "emp-1"];
      followups = ["Who is the product lead for Project Atlas?", "What graph database model are we implementing?"];
    } else if (normQ.includes('payment') || normQ.includes('authenticate') || normQ.includes('stripe') || normQ.includes('ledger')) {
      answerText = "Merchant payment webhooks and settlement APIs are handled within Project Ledger. The endpoints verify signed OAuth2/JWT signatures. Key rotations are currently moving from SSM parameter store into HashiCorp Vault.";
      confidence = 88;
      citations = ["Jira: LEDGER-312 Webhook Key Rotation", "Word Doc: Payment Gateway Specs.docx"];
      docs = ["doc-102"];
      emps = ["emp-2", "emp-5"];
      followups = ["What was decided during Wednesday's meeting on payments?", "List open vulnerabilities in Project Ledger."];
    } else {
      answerText = `Based on a cross-analysis of Slack history, Confluence wikis, and active repositories, I found details on "${query}". The records link multiple active projects and employees.`;
      confidence = 75;
      citations = ["Slack: #engineering-sync logs"];
      docs = ["doc-101"];
      emps = ["emp-5"];
      followups = ["Search Confluence wikis for similar topics.", "Who is the primary contact for this feature?"];
    }

    const docItems = docs.map(id => {
      const d = MockDatabase.documents.find(item => item.id === id);
      if (!d) return '';
      return `<a href="#" class="ref-doc-btn" onclick="switchSection('docs'); inspectDocument('${d.id}')"><i data-lucide="file-text" style="color:#EC4899; width: 12px;"></i>${d.title}</a>`;
    }).join('');

    const empItems = emps.map(id => {
      const e = MockDatabase.employees.find(item => item.id === id);
      if (!e) return '';
      return `<a href="#" class="owner-chip" onclick="switchSection('profiles'); inspectEmployee('${e.id}')"><img src="${e.avatar}" alt="">${e.name.split(' ')[0]}</a>`;
    }).join('');

    const citItems = citations.map(cit => `<div class="evidence-line"><i data-lucide="corner-down-right"></i><span>${cit}</span></div>`).join('');

    const followItems = followups.map(f => `<button class="followup-btn" onclick="handleSendChatMessage('${f}')"><i data-lucide="compass"></i><span>${f}</span></button>`).join('');

    chatLog.innerHTML += `
      <div class="chat-bubble-wrapper ai">
        <div class="ai-icon-bubble"><i data-lucide="sparkles" style="width:14px;"></i></div>
        <div class="bubble-content-block">
          <div class="chat-bubble">${answerText}</div>
          
          <div class="glass-card ai-meta-card">
            <div class="ai-confidence-row">
              <div><i data-lucide="award" style="color:var(--accent-color); width:12px; margin-right:4px;"></i>Confidence Score: <span>${confidence}%</span></div>
              <button class="read-aloud-btn" onclick="triggerVoiceOutput()"><i data-lucide="volume-2" style="width:12px;"></i>Read Aloud</button>
            </div>
            
            ${docItems ? `
              <div class="ai-meta-section">
                <div class="ai-meta-lbl">Reference Sources</div>
                ${docItems}
              </div>
            ` : ''}
            
            ${empItems ? `
              <div class="ai-meta-section">
                <div class="ai-meta-lbl">Knowledge Owners</div>
                <div class="owner-chip-row">${empItems}</div>
              </div>
            ` : ''}
            
            ${citItems ? `
              <div class="ai-meta-section">
                <div class="ai-meta-lbl">Evidence Trail</div>
                ${citItems}
              </div>
            ` : ''}
            
            ${followItems ? `
              <div class="ai-meta-section">
                <div class="ai-meta-lbl">Suggested Follow-up</div>
                ${followItems}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
    chatLog.scrollTop = chatLog.scrollHeight;
  }, 1400);
}

// Voice overlays simulation
function startVoiceInputModal() {
  document.getElementById('voice-input-modal').classList.add('active');
  const wave = document.getElementById('voice-input-waveform');
  animateWaveform(wave);
  
  setTimeout(() => {
    document.getElementById('voice-modal-title').innerText = '"How does our deployment pipeline work?"';
  }, 1800);

  setTimeout(() => {
    closeVoiceInputModal();
    handleSendChatMessage("How does our deployment pipeline work?");
  }, 3200);
}

function closeVoiceInputModal() {
  document.getElementById('voice-input-modal').classList.remove('active');
  document.getElementById('voice-modal-title').innerText = 'Listening to vocal inputs...';
  clearWaveforms();
}

function triggerVoiceOutput() {
  document.getElementById('voice-output-modal').classList.add('active');
  const wave = document.getElementById('voice-output-waveform');
  animateWaveform(wave);
  setTimeout(closeVoiceOutputModal, 4000);
}

function closeVoiceOutputModal() {
  document.getElementById('voice-output-modal').classList.remove('active');
  clearWaveforms();
}

function animateWaveform(container) {
  container.innerHTML = [...Array(15)].map(() => `<div class="waveform-bar animating"></div>`).join('');
  
  const timer = setInterval(() => {
    container.querySelectorAll('.waveform-bar').forEach(bar => {
      bar.style.height = `${Math.floor(Math.random() * 32 + 6)}px`;
    });
  }, 120);
  activeWaveformIntervals.push(timer);
}

function clearWaveforms() {
  activeWaveformIntervals.forEach(t => clearInterval(t));
  activeWaveformIntervals = [];
}

// Interactive SVG Knowledge Graph
let graphScale = 0.85;
let graphPan = { x: 50, y: 50 };
let physicsNodes = [];
let physicsLinks = [];
let draggedNode = null;
let selectedNodeId = null;
let animationFrameId = null;

function initKnowledgeGraph() {
  const container = document.getElementById('graph-canvas-container');
  const svg = document.getElementById('graph-svg');
  if (!container || !svg) return;

  // Clear SVG contents
  svg.innerHTML = '';

  const width = container.clientWidth;
  const height = container.clientHeight;

  // Set up nodes coordinates if empty
  if (physicsNodes.length === 0) {
    physicsNodes = MockDatabase.graphData.nodes.map((node, index) => {
      const angle = (index / MockDatabase.graphData.nodes.length) * 2 * Math.PI;
      const radius = 140 + Math.random() * 30;
      return {
        ...node,
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: 0,
        vy: 0
      };
    });

    physicsLinks = MockDatabase.graphData.links.map(link => ({ ...link }));
  }

  // Create SVG drawing elements
  const gContainer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  gContainer.setAttribute('id', 'graph-g-container');
  svg.appendChild(gContainer);

  // Event handlers for Panning and dragging
  let isPanning = false;
  let startX, startY;

  svg.addEventListener('mousedown', (e) => {
    // Check if clicked a node
    const target = e.target;
    if (target.classList.contains('node-circle')) {
      const nodeId = target.getAttribute('data-node-id');
      draggedNode = physicsNodes.find(n => n.id === nodeId);
      selectedNodeId = nodeId;
      inspectNodeDetails(nodeId);
      updateGraphDraw();
      return;
    }

    isPanning = true;
    startX = e.clientX - graphPan.x;
    startY = e.clientY - graphPan.y;
  });

  svg.addEventListener('mousemove', (e) => {
    if (draggedNode) {
      // Invert zoom coordinate
      const rect = svg.getBoundingClientRect();
      const clickX = (e.clientX - rect.left - graphPan.x) / graphScale;
      const clickY = (e.clientY - rect.top - graphPan.y) / graphScale;
      draggedNode.x = clickX;
      draggedNode.y = clickY;
      draggedNode.vx = 0;
      draggedNode.vy = 0;
      return;
    }

    if (isPanning) {
      graphPan.x = e.clientX - startX;
      graphPan.y = e.clientY - startY;
      updateGraphTransform();
    }
  });

  svg.addEventListener('mouseup', () => {
    isPanning = false;
    draggedNode = null;
  });

  svg.addEventListener('mouseleave', () => {
    isPanning = false;
    draggedNode = null;
  });

  // Run Physics Loop
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  
  const kRepulsion = 380;
  const kAttraction = 0.045;
  const desiredLength = 80;
  const kGravity = 0.02;
  const friction = 0.8;

  function tick() {
    const center = { x: width / 2, y: height / 2 };

    // Repulsion
    for (let i = 0; i < physicsNodes.length; i++) {
      let n1 = physicsNodes[i];
      for (let j = i + 1; j < physicsNodes.length; j++) {
        let n2 = physicsNodes[j];
        let dx = n2.x - n1.x;
        let dy = n2.y - n1.y;
        if (dx === 0) dx = 0.1;
        let dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 1) dist = 1;
        let force = kRepulsion / (dist * dist);
        if (force > 5) force = 5;
        let fx = (dx / dist) * force;
        let fy = (dy / dist) * force;

        if (n1 !== draggedNode) { n1.vx -= fx; n1.vy -= fy; }
        if (n2 !== draggedNode) { n2.vx += fx; n2.vy += fy; }
      }
    }

    // Attraction
    physicsLinks.forEach(link => {
      const sourceNode = physicsNodes.find(n => n.id === link.source);
      const targetNode = physicsNodes.find(n => n.id === link.target);
      if (sourceNode && targetNode) {
        let dx = targetNode.x - sourceNode.x;
        let dy = targetNode.y - sourceNode.y;
        if (dx === 0) dx = 0.1;
        let dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 1) dist = 1;
        let force = kAttraction * (dist - desiredLength);
        let fx = (dx / dist) * force;
        let fy = (dy / dist) * force;

        if (sourceNode !== draggedNode) { sourceNode.vx += fx; sourceNode.vy += fy; }
        if (targetNode !== draggedNode) { targetNode.vx -= fx; targetNode.vy -= fy; }
      }
    });

    // Gravity, Damp and update position
    physicsNodes.forEach(node => {
      if (node === draggedNode) return;
      let dx = center.x - node.x;
      let dy = center.y - node.y;
      let dist = Math.sqrt(dx*dx + dy*dy);
      if (dist > 1) {
        let force = kGravity * dist;
        node.vx += (dx / dist) * force;
        node.vy += (dy / dist) * force;
      }

      node.vx *= friction;
      node.vy *= friction;
      node.x += node.vx;
      node.y += node.vy;
    });

    updateGraphDraw();
    animationFrameId = requestAnimationFrame(tick);
  }

  tick();
  updateGraphTransform();
}

function updateGraphTransform() {
  const g = document.getElementById('graph-g-container');
  if (g) {
    g.setAttribute('transform', `translate(${graphPan.x}, ${graphPan.y}) scale(${graphScale})`);
  }
}

function adjustGraphZoom(factor) {
  graphScale = Math.max(0.3, Math.min(2.0, graphScale * factor));
  updateGraphTransform();
}

function resetGraphView() {
  graphScale = 0.85;
  graphPan = { x: 50, y: 50 };
  updateGraphTransform();
  selectedNodeId = null;
  document.getElementById('inspector-content').style.display = 'none';
  document.getElementById('inspector-placeholder').style.display = 'flex';
}

function filterGraphNodes() {
  const searchInput = document.getElementById('graph-search');
  const filterText = searchInput.value.toLowerCase();
  
  document.querySelectorAll('.graph-node-group').forEach(group => {
    const label = group.getAttribute('data-node-label').toLowerCase();
    if (label.includes(filterText)) {
      group.style.opacity = '1.0';
    } else {
      group.style.opacity = '0.15';
    }
  });
}

function inspectNodeDetails(nodeId) {
  const node = physicsNodes.find(n => n.id === nodeId);
  if (!node) return;

  document.getElementById('inspector-placeholder').style.display = 'none';
  const container = document.getElementById('inspector-content');
  container.style.display = 'block';

  let typeColor = 'var(--primary-color)';
  if (node.type === 'project') typeColor = 'var(--secondary-color)';
  if (node.type === 'meeting') typeColor = 'var(--accent-color)';
  if (node.type === 'document') typeColor = '#EC4899';
  if (node.type === 'database' || node.type === 'api') typeColor = '#06B6D4';

  let viewProfileBtn = '';
  if (node.type === 'employee') {
    viewProfileBtn = `<button class="primary-btn" onclick="switchSection('profiles'); inspectEmployee('${node.id}')"><i data-lucide="user"></i>View Full Profile</button>`;
  } else if (node.type === 'project') {
    viewProfileBtn = `<button class="primary-btn" style="background:var(--secondary-color); box-shadow: 0 4px 14px rgba(59,130,246,0.3);" onclick="switchSection('projects'); inspectProject('${node.id}')"><i data-lucide="briefcase"></i>Project Overview</button>`;
  } else if (node.type === 'document') {
    viewProfileBtn = `<button class="primary-btn" style="background:#EC4899; box-shadow: 0 4px 14px rgba(236,72,153,0.3);" onclick="switchSection('docs'); inspectDocument('${node.id}')"><i data-lucide="file-text"></i>View Document</button>`;
  }

  // Trace immediate connected neighbors in database
  const connectedLinks = physicsLinks.filter(l => l.source === nodeId || l.target === nodeId || (l.source.id === nodeId) || (l.target.id === nodeId));
  const neighborsHtml = connectedLinks.map(link => {
    const sId = typeof link.source === 'object' ? link.source.id : link.source;
    const tId = typeof link.target === 'object' ? link.target.id : link.target;
    const neighborId = sId === nodeId ? tId : sId;
    const neighborNode = physicsNodes.find(n => n.id === neighborId);
    if (!neighborNode) return '';
    return `
      <div class="list-item" style="padding: 8px; margin-bottom: 4px;" onclick="inspectNodeDetails('${neighborNode.id}'); selectedNodeId='${neighborNode.id}';">
        <i data-lucide="corner-down-right" style="width: 12px; color: var(--text-dim);"></i>
        <div style="flex:1;">
          <div style="font-size: 11px; font-weight: 600; color: #FFFFFF;">${neighborNode.label}</div>
          <div style="font-size: 9px; color: var(--text-dim); margin-top:2px;">${link.type}</div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="detail-panel-header">
      <div class="app-logo-bg" style="background: rgba(255,255,255,0.02); color: ${typeColor}; border-color: ${typeColor};">
        <i data-lucide="${node.type === 'employee' ? 'user' : node.type === 'project' ? 'briefcase' : node.type === 'meeting' ? 'mic' : 'file-text'}"></i>
      </div>
      <div>
        <div class="detail-panel-title">${node.label}</div>
        <div class="detail-panel-sub" style="color: ${typeColor}; text-transform: uppercase; font-weight: 700; font-size: 9px; letter-spacing: 0.5px;">${node.type}</div>
      </div>
    </div>
    <div class="detail-section-divider" style="margin-top: 0; padding-top: 0; border: none;">
      <div class="detail-section-title">AI Briefing</div>
      <p class="detail-body-text" style="font-size: 12px; line-height: 16px;">${node.details}</p>
    </div>
    
    ${neighborsHtml ? `
      <div class="detail-section-divider">
        <div class="detail-section-title">Direct Graph Connections</div>
        <div style="display:flex; flex-direction:column; gap:4px;">${neighborsHtml}</div>
      </div>
    ` : ''}
    
    ${viewProfileBtn ? `<div style="margin-top:20px;">${viewProfileBtn}</div>` : ''}
  `;
  lucide.createIcons();
}

function getNodeColor(type) {
  switch (type) {
    case 'employee': return 'var(--primary-color)';
    case 'project': return 'var(--secondary-color)';
    case 'meeting': return 'var(--accent-color)';
    case 'department': return 'var(--warning-color)';
    case 'document': return '#EC4899';
    case 'database': return '#06B6D4';
    case 'api': return '#A855F7';
    default: return '#64748B';
  }
}

function updateGraphDraw() {
  const g = document.getElementById('graph-g-container');
  if (!g) return;

  // Clear G container
  g.innerHTML = '';

  // Draw Links
  physicsLinks.forEach(link => {
    const sNode = physicsNodes.find(n => n.id === link.source);
    const tNode = physicsNodes.find(n => n.id === link.target);
    if (!sNode || !tNode) return;

    const highlight = !selectedNodeId || (selectedNodeId === sNode.id || selectedNodeId === tNode.id);

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', sNode.x);
    line.setAttribute('y1', sNode.y);
    line.setAttribute('x2', tNode.x);
    line.setAttribute('y2', tNode.y);
    line.setAttribute('stroke', highlight ? 'var(--secondary-color)' : 'rgba(255,255,255,0.06)');
    line.setAttribute('stroke-width', highlight ? '1.5' : '0.8');
    line.setAttribute('opacity', highlight ? '0.45' : '0.1');
    g.appendChild(line);
  });

  // Draw Nodes
  physicsNodes.forEach(node => {
    const color = getNodeColor(node.type);
    const isSelected = selectedNodeId === node.id;
    const opacity = !selectedNodeId || isNodeNeighbor(selectedNodeId, node.id) ? '1.0' : '0.25';
    const radius = isSelected ? 16 : 12;

    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', 'graph-node-group');
    group.setAttribute('data-node-label', node.label);
    group.setAttribute('style', `opacity: ${opacity}; transition: opacity 0.2s;`);

    // Outer glow for selection
    if (isSelected) {
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.setAttribute('cx', node.x);
      ring.setAttribute('cy', node.y);
      ring.setAttribute('r', radius + 6);
      ring.setAttribute('fill', 'transparent');
      ring.setAttribute('stroke', color);
      ring.setAttribute('stroke-width', '1.5');
      ring.setAttribute('stroke-dasharray', '3,3');
      group.appendChild(ring);
    }

    // Node Circle
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('class', 'node-circle');
    circle.setAttribute('data-node-id', node.id);
    circle.setAttribute('cx', node.x);
    circle.setAttribute('cy', node.y);
    circle.setAttribute('r', radius);
    circle.setAttribute('fill', color);
    if (isSelected) {
      circle.setAttribute('stroke', '#FFFFFF');
      circle.setAttribute('stroke-width', '1.5');
    }
    circle.setAttribute('style', 'cursor: pointer;');
    group.appendChild(circle);

    // Node Label
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', node.x);
    text.setAttribute('y', node.y + radius + 14);
    text.setAttribute('fill', isSelected ? '#FFFFFF' : 'var(--text-muted)');
    text.setAttribute('font-size', '10px');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-weight', isSelected ? '700' : '500');
    text.textContent = node.label;
    group.appendChild(text);

    g.appendChild(group);
  });
}

function isNodeNeighbor(sId, tId) {
  if (sId === tId) return true;
  return physicsLinks.some(l => 
    (l.source === sId && l.target === tId) || 
    (l.target === sId && l.source === sId) ||
    (l.source.id === sId && l.target.id === tId)
  );
}

// Document center management
function populateDocumentsList() {
  const container = document.getElementById('doc-list-container');
  if (!container) return;

  const filtered = MockDatabase.documents.filter(doc => {
    if (activeDocTab === 'OUTDATED') return doc.isOutdated;
    if (activeDocTab === 'DUPLICATES') return doc.isDuplicate;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-list">
        <p class="empty-text">No documentation files fit this filter.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(doc => {
    let badgeHtml = '';
    if (doc.isOutdated) badgeHtml = `<span class="item-badge danger">Outdated</span>`;
    if (doc.isDuplicate) badgeHtml = `<span class="item-badge warning">Duplicate</span>`;
    
    return `
      <div class="list-item" id="doc-item-${doc.id}" onclick="inspectDocument('${doc.id}')">
        <div class="list-item-icon ${doc.isOutdated ? 'outdated' : ''}">
          <i data-lucide="file-text"></i>
        </div>
        <div class="list-item-meta">
          <div class="list-item-title">${doc.title}</div>
          <div class="list-item-subtitle">${doc.ownerName} • ${doc.uploadDate}</div>
        </div>
        ${badgeHtml}
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function switchDocTab(tab, btn) {
  activeDocTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  populateDocumentsList();
}

function filterDocumentsList() {
  const text = document.getElementById('doc-search').value.toLowerCase();
  document.querySelectorAll('#doc-list-container .list-item').forEach(item => {
    const title = item.querySelector('.list-item-title').innerText.toLowerCase();
    if (title.includes(text)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

function inspectDocument(docId) {
  const doc = MockDatabase.documents.find(d => d.id === docId);
  if (!doc) return;

  document.querySelectorAll('#doc-list-container .list-item').forEach(item => item.classList.remove('active'));
  const activeItem = document.getElementById(`doc-item-${docId}`);
  if (activeItem) activeItem.classList.add('active');

  document.getElementById('doc-placeholder').style.display = 'none';
  const content = document.getElementById('doc-details-content');
  content.style.display = 'block';

  let alertHtml = '';
  if (doc.isOutdated) {
    alertHtml = `
      <div class="alert-panel danger">
        <i data-lucide="alert-triangle"></i>
        <div>
          <strong>Outdated documentation Alert:</strong> ${doc.outdatedReason}
        </div>
      </div>
    `;
  } else if (doc.isDuplicate) {
    alertHtml = `
      <div class="alert-panel warning">
        <i data-lucide="layers"></i>
        <div style="flex:1;">
          <strong>Duplicate Index Alert:</strong> ${doc.duplicateReason}
          <br>
          <button class="merge-action-btn" onclick="mergeDuplicates('${doc.id}', '${doc.duplicateOf}')">Consolidate Index</button>
        </div>
      </div>
    `;
  }

  const topicsHtml = doc.topics.map(t => `<span class="detail-topic-chip">${t}</span>`).join('');
  const tagsHtml = doc.tags.map(t => `<span class="detail-tag-chip">${t}</span>`).join('');

  const recommendationsHtml = doc.aiRecommendations.map(rec => `
    <div class="detail-recommend-row">
      <i data-lucide="check"></i>
      <span>${rec}</span>
    </div>
  `).join('');

  const versionsHtml = doc.versions.map(ver => `
    <div class="history-row">
      <div>
        <span class="history-version">v${ver.version} • ${ver.author}</span>
        <div class="history-desc">"${ver.comment}"</div>
      </div>
      <span class="history-date">${ver.date}</span>
    </div>
  `).join('');

  content.innerHTML = `
    <div class="detail-panel-header">
      <i class="detail-panel-icon" data-lucide="file-text"></i>
      <div>
        <div class="detail-panel-title">${doc.title}</div>
        <div class="detail-panel-sub">${doc.size} • Version ${doc.version}</div>
      </div>
    </div>
    
    ${alertHtml}

    <div class="detail-section-divider" style="margin-top:0; padding-top:0; border:none;">
      <div class="detail-section-title">AI Document Summary</div>
      <p class="detail-body-text">${doc.summary}</p>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Topics & Tags</div>
      <div class="detail-chip-row">${topicsHtml} ${tagsHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">AI Recommendations</div>
      <div>${recommendationsHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Version History</div>
      <div>${versionsHtml}</div>
    </div>
  `;
  lucide.createIcons();
}

function mergeDuplicates(duplicateId, originalId) {
  alert(`Merging duplicate nodes. File ${duplicateId} deleted from indices. Original ${originalId} updated.`);
  MockDatabase.documents = MockDatabase.documents.filter(d => d.id !== duplicateId);
  
  // log update
  MockDatabase.logs.unshift({ time: new Date().toLocaleTimeString(), service: 'Deduplication', msg: `Merged redundant draft nodes of ${duplicateId} into parent` });
  populateAdminLogs();
  
  populateDocumentsList();
  inspectDocument(originalId);
}

// Upload Simulator modal
function openUploadModal() {
  document.getElementById('upload-modal').classList.add('active');
  document.getElementById('upload-form-inputs').style.display = 'block';
  document.getElementById('upload-progress-box').style.display = 'none';
  document.getElementById('upload-file-name').value = '';
}

function closeUploadModal() {
  document.getElementById('upload-modal').classList.remove('active');
  if (activeUploadProgressInterval) clearInterval(activeUploadProgressInterval);
}

function startSimulatedUpload() {
  const nameInput = document.getElementById('upload-file-name');
  if (!nameInput.value.trim()) return;

  const fileName = nameInput.value;
  document.getElementById('upload-form-inputs').style.display = 'none';
  document.getElementById('upload-progress-box').style.display = 'block';

  let progress = 0;
  const fill = document.getElementById('upload-progress-fill');
  const pct = document.getElementById('upload-progress-pct');
  const step = document.getElementById('upload-progress-step');

  activeUploadProgressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 8 + 3);
    if (progress > 100) progress = 100;

    fill.style.width = `${progress}%`;
    pct.innerText = `${progress}%`;

    if (progress < 25) {
      step.innerText = "Uploading file streams...";
    } else if (progress < 55) {
      step.innerText = "Extracting OCR text layers...";
    } else if (progress < 80) {
      step.innerText = "Verifying duplicate indexes...";
    } else {
      step.innerText = "Indexing Neo4j graph nodes...";
    }

    if (progress === 100) {
      clearInterval(activeUploadProgressInterval);
      setTimeout(() => {
        // Add new document
        const newDoc = {
          id: `doc-${Date.now()}`,
          title: fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`,
          type: "PDF",
          summary: "Automatically synthesized by KnowledgeGraph AI OCR pipeline. Contains details on staging secrets and vault encryption integrations.",
          topics: ["Security", "Staging", "Vault"],
          tags: ["Synced", "Ingested"],
          ownerId: "emp-3",
          ownerName: "Elena Rostova",
          uploadDate: new Date().toISOString().split('T')[0],
          size: "1.4 MB",
          version: "1.0",
          versions: [{ version: "1.0", date: "Just now", author: "Elena Rostova", comment: "OCR Uploaded and synced." }],
          isOutdated: false,
          isDuplicate: false,
          aiRecommendations: ["Mark security level as private", "Establish backup failover rules document link"]
        };

        MockDatabase.documents.unshift(newDoc);
        
        // Append log
        MockDatabase.logs.unshift({ time: new Date().toLocaleTimeString(), service: 'OCR Ingress', msg: `Completed file parsing for ${newDoc.title}` });
        populateAdminLogs();
        
        // Add graph node
        MockDatabase.graphData.nodes.push({
          id: newDoc.id,
          label: newDoc.title.split('.')[0],
          type: 'document',
          val: 15,
          details: newDoc.summary
        });
        
        // Add link
        MockDatabase.graphData.links.push({
          source: 'emp-3',
          target: newDoc.id,
          type: 'Created'
        });

        // Clear graph variables to force re-render
        physicsNodes = [];
        
        populateDocumentsList();
        closeUploadModal();
        inspectDocument(newDoc.id);
      }, 600);
    }
  }, 150);
}

// Meeting Intelligence
function populateMeetingsList() {
  const container = document.getElementById('meetings-list-container');
  if (!container) return;

  container.innerHTML = MockDatabase.meetings.map(meet => `
    <div class="list-item" id="meet-item-${meet.id}" onclick="inspectMeeting('${meet.id}')">
      <div class="list-item-icon" style="background: rgba(16,185,129,0.1); color: var(--accent-color);">
        <i data-lucide="mic"></i>
      </div>
      <div class="list-item-meta">
        <div class="list-item-title">${meet.title}</div>
        <div class="list-item-subtitle">${meet.date} • ${meet.duration}</div>
      </div>
      <i data-lucide="chevron-right" style="color: var(--text-dim); width: 14px;"></i>
    </div>
  `).join('');
  lucide.createIcons();
}

function inspectMeeting(meetId) {
  const meet = MockDatabase.meetings.find(m => m.id === meetId);
  if (!meet) return;

  document.querySelectorAll('#meetings-list-container .list-item').forEach(item => item.classList.remove('active'));
  const activeItem = document.getElementById(`meet-item-${meetId}`);
  if (activeItem) activeItem.classList.add('active');

  document.getElementById('meeting-placeholder').style.display = 'none';
  const content = document.getElementById('meeting-details-content');
  content.style.display = 'block';

  let projectLinkHtml = '';
  if (meet.linkedProjectId) {
    projectLinkHtml = `
      <a href="#" class="meeting-project-link" onclick="switchSection('projects'); inspectProject('${meet.linkedProjectId}')">
        <i data-lucide="link"></i> Linked Project: ${meet.linkedProjectName}
      </a>
    `;
  }

  const decisionsHtml = meet.decisions.map(dec => `
    <div class="meeting-bullet-row">
      <i data-lucide="sparkles"></i>
      <span>${dec}</span>
    </div>
  `).join('');

  const checklistHtml = meet.actionItems.map(item => `
    <div class="checklist-card">
      <i data-lucide="check-square"></i>
      <div>
        <div style="font-weight: 600; color: #FFFFFF;">${item.description}</div>
        <div class="checklist-assignee">Assignee: ${item.assigneeName} • Due: ${item.dueDate}</div>
      </div>
      <span class="checklist-status">${item.status}</span>
    </div>
  `).join('');

  const transcriptHtml = meet.transcript.map(seg => `
    <div style="margin-bottom: 8px;">
      <span style="font-weight: 700; color: #FFFFFF; font-size: 11px;">${seg.speaker} <span style="color: var(--text-dim); font-size: 9px;">(${seg.time})</span></span>
      <p style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${seg.text}</p>
    </div>
  `).join('');

  content.innerHTML = `
    <div class="detail-panel-header">
      <i class="detail-panel-icon" data-lucide="mic" style="color: var(--accent-color);"></i>
      <div>
        <div class="detail-panel-title">${meet.title}</div>
        <div class="detail-panel-sub">${meet.date} • ${meet.duration}</div>
      </div>
    </div>

    ${projectLinkHtml}

    <div class="detail-section-divider" style="margin-top:0; padding-top:0; border:none;">
      <div class="detail-section-title">AI Briefing</div>
      <p class="detail-body-text">${meet.summary}</p>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Decisions Detected</div>
      <div>${decisionsHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Checklist Actions</div>
      <div>${checklistHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Transcript Segments</div>
      <div style="max-height: 200px; overflow-y: auto; padding-right: 6px;">${transcriptHtml}</div>
    </div>
  `;
  lucide.createIcons();
}

// Meeting Recording Simulator
function openMeetingModal() {
  document.getElementById('meeting-modal').classList.add('active');
  const wave = document.getElementById('meeting-waveform');
  animateWaveform(wave);
  
  let sec = 0;
  const timer = document.getElementById('meeting-timer');
  const transcriptBox = document.getElementById('meeting-live-transcript');

  const scripts = [
    "Elena: Let's discuss the Stripe webhook failures in the ledger microservice.",
    "Alex: Yes, I noticed latency spiked up to 8 seconds during payouts yesterday.",
    "Sarah: That's a scaling issue on EKS database connection pools. We should scale EKS replica limits.",
    "Elena: Understood. Alex, can you optimize PG database indices, and Sarah, please update the EKS failover parameters?"
  ];

  transcriptBox.innerText = 'Initializing audio recorder stream...';

  activeMeetingTimerInterval = setInterval(() => {
    sec++;
    const minStr = Math.floor(sec / 60).toString().padStart(2, '0');
    const secStr = (sec % 60).toString().padStart(2, '0');
    timer.innerText = `${minStr}:${secStr}`;

    // print transcripts
    const textIdx = Math.floor(sec / 2);
    if (textIdx < scripts.length) {
      transcriptBox.innerHTML += `<br><strong>${scripts[textIdx].split(': ')[0]}:</strong> ${scripts[textIdx].split(': ')[1]}`;
      transcriptBox.scrollTop = transcriptBox.scrollHeight;
    }
  }, 1000);
}

function stopSimulatedMeeting() {
  clearInterval(activeMeetingTimerInterval);
  clearWaveforms();
  document.getElementById('meeting-modal').classList.remove('active');

  // add new compiled meeting
  const newMeet = {
    id: `meet-${Date.now()}`,
    title: "Stripe Webhook & Ingress Sync",
    date: new Date().toISOString().split('T')[0],
    duration: "10 secs (Demo)",
    summary: "Focus on diagnosing webhooks response delays. Agreed to tune relational indexes in PostgreSQL ledger container and increase AWS EKS failover capacity ratios.",
    decisions: [
      "Tune Postgres database indices for payment webhooks.",
      "Increase staging EKS horizontal scaling ratios."
    ],
    actionItems: [
      { description: "Tune pg pool connections and webhook callback parameters", assigneeName: "Alex Rivera", dueDate: "2026-07-14", status: "Pending" },
      { description: "Update AWS scaling configs to limit ingress latency spikes", assigneeName: "Sarah Jenkins", dueDate: "2026-07-16", status: "Pending" }
    ],
    linkedProjectId: "proj-2",
    linkedProjectName: "Project Ledger",
    transcript: [
      { time: "00:01", speaker: "Elena Rostova", text: "Let's discuss the Stripe webhook failures in the ledger microservice." },
      { time: "00:03", speaker: "Alex Rivera", text: "Yes, I noticed latency spiked up to 8 seconds during payouts yesterday." },
      { time: "00:05", speaker: "Sarah Jenkins", text: "That's a scaling issue on EKS database connection pools. We should scale EKS replica limits." }
    ]
  };

  MockDatabase.meetings.unshift(newMeet);
  
  // log
  MockDatabase.logs.unshift({ time: new Date().toLocaleTimeString(), service: 'Voice Analytics', msg: `Compiled audio summary for ${newMeet.title}` });
  populateAdminLogs();

  // add graph node
  MockDatabase.graphData.nodes.push({
    id: newMeet.id,
    label: newMeet.title.split(' ')[0],
    type: 'meeting',
    val: 16,
    details: newMeet.summary
  });
  MockDatabase.graphData.links.push({
    source: 'proj-2',
    target: newMeet.id,
    type: 'Connected To'
  });
  
  physicsNodes = [];

  populateMeetingsList();
  inspectMeeting(newMeet.id);
}

// Workforce capability list
function populateEmployeesList() {
  const container = document.getElementById('employees-list-container');
  if (!container) return;

  container.innerHTML = MockDatabase.employees.map(emp => {
    let badgeHtml = '';
    if (emp.isSPOF) badgeHtml = `<span class="item-badge danger">SPOF</span>`;

    return `
      <div class="list-item" id="emp-item-${emp.id}" onclick="inspectEmployee('${emp.id}')">
        <img src="${emp.avatar}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;">
        <div class="list-item-meta">
          <div class="list-item-title">${emp.name}</div>
          <div class="list-item-subtitle">${emp.role}</div>
        </div>
        ${badgeHtml}
        <i data-lucide="chevron-right" style="color: var(--text-dim); width: 14px;"></i>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function filterEmployeesList() {
  const text = document.getElementById('employee-search').value.toLowerCase();
  document.querySelectorAll('#employees-list-container .list-item').forEach(item => {
    const name = item.querySelector('.list-item-title').innerText.toLowerCase();
    const role = item.querySelector('.list-item-subtitle').innerText.toLowerCase();
    if (name.includes(text) || role.includes(text)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

function inspectEmployee(empId) {
  const emp = MockDatabase.employees.find(e => e.id === empId);
  if (!emp) return;

  document.querySelectorAll('#employees-list-container .list-item').forEach(item => item.classList.remove('active'));
  const activeItem = document.getElementById(`emp-item-${empId}`);
  if (activeItem) activeItem.classList.add('active');

  document.getElementById('employee-placeholder').style.display = 'none';
  const content = document.getElementById('employee-details-content');
  content.style.display = 'block';

  let spofHtml = '';
  if (emp.isSPOF) {
    spofHtml = `
      <div class="profile-spof-alert">
        <i data-lucide="alert-triangle"></i>
        <div>
          <div class="profile-spof-title">Single Point of Failure Exposure</div>
          <p>${emp.spofReason}</p>
        </div>
      </div>
    `;
  }

  const skillsHtml = emp.skills.map(s => `<span class="detail-tag-chip" style="background:rgba(139,92,246,0.05); border-color:rgba(139,92,246,0.18); color:#A78BFA;">${s}</span>`).join('');
  
  const tasksHtml = emp.currentTasks.map(t => `
    <div style="display:flex; align-items:flex-start; gap:8px; font-size:12px; color:var(--text-muted); margin-bottom:6px;">
      <i data-lucide="check-square" style="color:var(--primary-color); width:12px; margin-top:2px;"></i>
      <span>${t}</span>
    </div>
  `).join('');

  const projectsHtml = emp.projectsConnected.map(projId => {
    const proj = MockDatabase.projects.find(p => p.id === projId);
    if (!proj) return '';
    return `
      <div class="list-item" style="padding: 8px; margin-bottom: 4px;" onclick="switchSection('projects'); inspectProject('${proj.id}')">
        <i data-lucide="briefcase" style="width:14px; color:var(--secondary-color);"></i>
        <div style="flex:1;">
          <div style="font-size:11px; font-weight:600; color:#FFFFFF;">${proj.name}</div>
        </div>
        <i data-lucide="chevron-right" style="width:12px;"></i>
      </div>
    `;
  }).join('');

  const docsHtml = emp.documentsCreated.map(docId => {
    const doc = MockDatabase.documents.find(d => d.id === docId);
    if (!doc) return '';
    return `
      <div class="list-item" style="padding: 8px; margin-bottom: 4px;" onclick="switchSection('docs'); inspectDocument('${doc.id}')">
        <i data-lucide="file-text" style="width:14px; color:#EC4899;"></i>
        <div style="flex:1; min-width:0;">
          <div style="font-size:11px; font-weight:600; color:#FFFFFF; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${doc.title}</div>
        </div>
        <i data-lucide="chevron-right" style="width:12px;"></i>
      </div>
    `;
  }).join('');

  content.innerHTML = `
    <div class="profile-meta-block">
      <img src="${emp.avatar}" class="profile-avatar-large" alt="${emp.name}">
      <div>
        <div class="profile-name-large">${emp.name}</div>
        <div class="profile-role-large">${emp.role}</div>
        <div class="profile-org-large">${emp.team} • manager: ${emp.manager}</div>
      </div>
    </div>

    ${spofHtml}

    <div class="profile-stats-row">
      <div class="profile-stat-box">
        <div class="profile-stat-val" style="color:var(--accent-color);">${emp.expertiseScore}/100</div>
        <div class="profile-stat-lbl">Expertise Score</div>
      </div>
      <div class="profile-stat-box" style="${emp.isSPOF ? 'border-color:rgba(239,68,68,0.25);' : ''}">
        <div class="profile-stat-val" style="${emp.isSPOF ? 'color:var(--danger-color);' : ''}">${emp.knowledgeRiskScore}%</div>
        <div class="profile-stat-lbl">Attrition Risk</div>
      </div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Core Skills</div>
      <div class="detail-chip-row">${skillsHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Active Workload</div>
      <div>${tasksHtml}</div>
    </div>

    ${projectsHtml ? `
      <div class="detail-section-divider">
        <div class="detail-section-title">Assigned Projects</div>
        <div>${projectsHtml}</div>
      </div>
    ` : ''}

    ${docsHtml ? `
      <div class="detail-section-divider">
        <div class="detail-section-title">Created Documents</div>
        <div>${docsHtml}</div>
      </div>
    ` : ''}
  `;
  lucide.createIcons();
}

// Projects listings
function populateProjectsList() {
  const container = document.getElementById('projects-list-container');
  if (!container) return;

  container.innerHTML = MockDatabase.projects.map(proj => {
    let healthColor = 'var(--accent-color)';
    if (proj.healthScore < 80) healthColor = 'var(--warning-color)';
    if (proj.healthScore < 60) healthColor = 'var(--danger-color)';

    return `
      <div class="list-item" id="proj-item-${proj.id}" onclick="inspectProject('${proj.id}')">
        <div class="list-item-icon" style="background:rgba(255,255,255,0.02); border:1px solid ${healthColor}; color:${healthColor};">
          <i data-lucide="briefcase"></i>
        </div>
        <div class="list-item-meta">
          <div class="list-item-title">${proj.name}</div>
          <div class="list-item-subtitle">${proj.codeName} • ${proj.openTasks} Active Tasks</div>
        </div>
        <div class="app-status-badge" style="background:${healthColor}12; border:1px solid ${healthColor}; color:${healthColor};">${proj.healthScore}%</div>
        <i data-lucide="chevron-right" style="color: var(--text-dim); width: 14px;"></i>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function filterProjectsList() {
  const text = document.getElementById('project-search').value.toLowerCase();
  document.querySelectorAll('#projects-list-container .list-item').forEach(item => {
    const title = item.querySelector('.list-item-title').innerText.toLowerCase();
    const code = item.querySelector('.list-item-subtitle').innerText.toLowerCase();
    if (title.includes(text) || code.includes(text)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

function inspectProject(projId) {
  const proj = MockDatabase.projects.find(p => p.id === projId);
  if (!proj) return;

  document.querySelectorAll('#projects-list-container .list-item').forEach(item => item.classList.remove('active'));
  const activeItem = document.getElementById(`proj-item-${projId}`);
  if (activeItem) activeItem.classList.add('active');

  document.getElementById('project-placeholder').style.display = 'none';
  const content = document.getElementById('project-details-content');
  content.style.display = 'block';

  let healthColor = 'var(--accent-color)';
  let healthLabel = 'Stable Health';
  if (proj.healthScore < 80) { healthColor = 'var(--warning-color)'; healthLabel = 'Moderate Alert'; }
  if (proj.healthScore < 60) { healthColor = 'var(--danger-color)'; healthLabel = 'Critical exposure'; }

  const membersHtml = proj.members.map(empId => {
    const emp = MockDatabase.employees.find(e => e.id === empId);
    if (!emp) return '';
    return `
      <div class="owner-chip" style="margin-bottom: 4px; cursor: pointer;" onclick="switchSection('profiles'); inspectEmployee('${emp.id}')">
        <img src="${emp.avatar}" alt="">
        <span style="font-size:10px; color:#FFFFFF;">${emp.name}</span>
      </div>
    `;
  }).join('');

  const reposHtml = proj.repos.map(repo => `
    <div style="display:flex; align-items:center; gap:8px; font-size:12px; color:var(--text-muted); margin-bottom:6px;">
      <i data-lucide="git-branch" style="color:var(--secondary-color); width:12px;"></i>
      <span>${repo}</span>
    </div>
  `).join('');

  const risksHtml = proj.risks.map(r => `
    <div style="display:flex; align-items:flex-start; gap:8px; font-size:12px; color:var(--text-muted); margin-bottom:6px;">
      <i data-lucide="alert-triangle" style="color:var(--danger-color); width:12px; margin-top:2px;"></i>
      <span style="line-height:16px;">${r}</span>
    </div>
  `).join('');

  const decisionsHtml = proj.decisions.map(d => `
    <div class="meeting-bullet-row">
      <i data-lucide="play" style="color:var(--accent-color); width:8px; margin-top:4px;"></i>
      <span>${d}</span>
    </div>
  `).join('');

  content.innerHTML = `
    <div class="detail-panel-header">
      <div class="app-logo-bg" style="border:1.5px solid ${healthColor}; color:${healthColor}; background:rgba(255,255,255,0.02);">
        <i data-lucide="briefcase"></i>
      </div>
      <div>
        <div class="detail-panel-title">${proj.name} (${proj.codeName})</div>
        <div class="detail-panel-sub" style="color:${healthColor}; font-weight:700; text-transform:uppercase; font-size:9px;">${healthLabel} • Health ${proj.healthScore}%</div>
      </div>
    </div>

    <div class="detail-section-divider" style="margin-top:0; padding-top:0; border:none;">
      <div class="detail-section-title">Objective Description</div>
      <p class="detail-body-text">${proj.description}</p>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Team Allocation</div>
      <div class="owner-chip-row">${membersHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Linked Repositories</div>
      <div>${reposHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Dependencies</div>
      <div class="checklist-card" style="padding:10px; background:rgba(0,0,0,0.25);">
        <i data-lucide="link" style="color:var(--secondary-color);"></i>
        <div style="font-size:12px; color:var(--text-muted); line-height:18px;">${proj.dependencies}</div>
      </div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Vulnerabilities & Blocker Risks</div>
      <div>${risksHtml}</div>
    </div>

    <div class="detail-section-divider">
      <div class="detail-section-title">Decisions Log</div>
      <div>${decisionsHtml}</div>
    </div>
  `;
  lucide.createIcons();
}

// Connected apps
function populateConnectedApps() {
  const container = document.getElementById('apps-grid-container');
  if (!container) return;

  container.innerHTML = MockDatabase.connectedApps.map(app => {
    const isConnected = app.status !== 'Disconnected';
    const isSyncing = app.status === 'Syncing';
    
    let btnHtml = '';
    if (isConnected) {
      btnHtml = `
        <button class="app-action-btn sync" onclick="syncConnectedApp('${app.id}')" ${isSyncing ? 'disabled' : ''}>
          ${isSyncing ? '<i data-lucide="loader" class="anim-spin" style="width:12px;"></i>Syncing...' : '<i data-lucide="refresh-cw" style="width:10px;"></i>Sync Now'}
        </button>
        <button class="app-action-btn disconnect" onclick="toggleAppConnection('${app.id}', '${app.status}')">
          <i data-lucide="zap-off" style="width:10px;"></i>Disconnect
        </button>
      `;
    } else {
      btnHtml = `
        <button class="app-action-btn connect" onclick="toggleAppConnection('${app.id}', '${app.status}')">
          <i data-lucide="zap" style="width:10px;"></i>Connect
        </button>
      `;
    }

    return `
      <div class="glass-panel app-integration-card ${isConnected && !isSyncing ? 'glowing' : ''}">
        <div class="app-card-top">
          <div class="app-logo-bg" style="${isConnected ? 'color:var(--primary-color); border-color:var(--primary-color);' : ''}">
            <i data-lucide="${app.icon}"></i>
          </div>
          <div>
            <div class="app-card-title">${app.name}</div>
            <div class="app-card-sync">Last synced: ${app.syncTime}</div>
          </div>
          <div class="app-status-badge ${app.status.toLowerCase()}">${app.status}</div>
        </div>
        <div class="app-card-bottom">
          <div>
            <div class="app-docs-lbl">Documents Synced</div>
            <div class="app-docs-val">${isConnected ? `${app.docsImported} files` : '—'}</div>
          </div>
          <div class="app-actions">${btnHtml}</div>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function syncConnectedApp(appId) {
  // Sync loading
  MockDatabase.connectedApps = MockDatabase.connectedApps.map(app => {
    if (app.id === appId) {
      return { ...app, status: 'Syncing', syncTime: 'Syncing channels...' };
    }
    return app;
  });
  populateConnectedApps();

  setTimeout(() => {
    MockDatabase.connectedApps = MockDatabase.connectedApps.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status: 'Synced',
          syncTime: 'Just now',
          docsImported: app.docsImported + Math.floor(Math.random() * 20 + 5)
        };
      }
      return app;
    });
    
    // Add Sync Log
    MockDatabase.logs.unshift({ time: new Date().toLocaleTimeString(), service: 'App Sync', msg: `Completed index update for ${appId}` });
    populateAdminLogs();
    
    populateConnectedApps();
  }, 1600);
}

function toggleAppConnection(appId, status) {
  if (status === 'Disconnected') {
    // Connect
    MockDatabase.connectedApps = MockDatabase.connectedApps.map(app => {
      if (app.id === appId) {
        return { ...app, status: 'Synced', syncTime: '1 min ago', docsImported: Math.floor(Math.random() * 200 + 10) };
      }
      return app;
    });
  } else {
    // Disconnect
    MockDatabase.connectedApps = MockDatabase.connectedApps.map(app => {
      if (app.id === appId) {
        return { ...app, status: 'Disconnected', syncTime: 'Never', docsImported: 0 };
      }
      return app;
    });
  }
  populateConnectedApps();
}

// Insights Charts SVG
function renderInsights() {
  const chartBox = document.getElementById('skills-chart-box');
  if (!chartBox) return;

  const chartWidth = Math.min(window.innerWidth - 80, 480);
  const chartHeight = 180;
  const barPadding = 12;
  const barHeight = 18;
  const data = MockDatabase.aiInsights.skillDistribution;
  const maxVal = Math.max(...data.map(s => s.count)) || 1;

  let barsHtml = data.map((item, idx) => {
    const y = idx * (barHeight + barPadding) + 15;
    const barWidth = (item.count / maxVal) * (chartWidth - 160);
    const isSPOF = item.level.includes('SPOF');
    const color = isSPOF ? 'var(--danger-color)' : 'var(--primary-color)';
    
    return `
      <g>
        <text x="10" y="${y + 13}" fill="var(--text-muted)" font-size="10" font-weight="600">${item.skill}</text>
        <line x1="110" y1="${y + 9}" x2="${chartWidth - 20}" y2="${y + 9}" stroke="rgba(255, 255, 255, 0.03)" stroke-width="2" />
        <rect x="110" y="${y}" width="${Math.max(barWidth, 6)}" height="${barHeight}" rx="4" fill="${color}" opacity="0.8" />
        <text x="${120 + barWidth}" y="${y + 13}" fill="${isSPOF ? 'var(--danger-color)' : 'var(--text-dim)'}" font-size="9">${item.count} (${item.level.split(' ')[0]})</text>
      </g>
    `;
  }).join('');

  chartBox.innerHTML = `
    <svg width="${chartWidth}" height="${chartHeight}">
      ${barsHtml}
    </svg>
    <div class="chart-legend-row">
      <div class="legend-item"><div class="legend-dot" style="background: var(--primary-color);"></div>Standard coverage</div>
      <div class="legend-item"><div class="legend-dot" style="background: var(--danger-color);"></div>Single Point of Failure</div>
    </div>
  `;

  // Workloads
  const workloadsBox = document.getElementById('insights-workload-list');
  workloadsBox.innerHTML = MockDatabase.aiInsights.overloadedEmployees.map(emp => `
    <div class="risk-alert-card ${emp.spofAlert ? 'critical' : ''}" style="padding:14px; margin-bottom:8px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="font-weight:700; font-size:13px; color:#FFFFFF;">${emp.employeeName}</span>
        <span class="item-badge danger">${emp.riskIndex} Risk</span>
      </div>
      <p style="font-size:12px; color:var(--text-muted); line-height:16px;">
        Responsible for ${emp.openTasks} active key tasks across ${emp.connectedProjects} critical enterprise projects. Immediate shadow assignment required.
      </p>
    </div>
  `).join('');

  // Gaps
  const gapsBox = document.getElementById('insights-gaps-list');
  gapsBox.innerHTML = MockDatabase.aiInsights.knowledgeGaps.map(gap => `
    <div class="risk-alert-card ${gap.severity === 'danger' ? 'critical' : ''}" style="padding:14px; margin-bottom:8px;">
      <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
        <i data-lucide="alert-triangle" style="color:var(--danger-color); width:14px;"></i>
        <span style="font-weight:700; font-size:13px; color:#FFFFFF;">${gap.title}</span>
      </div>
      <p style="font-size:12px; color:var(--text-muted); line-height:16px;">${gap.description}</p>
    </div>
  `).join('');
  lucide.createIcons();

  // Duplicates
  const duplicatesBox = document.getElementById('insights-duplicates-list');
  duplicatesBox.innerHTML = MockDatabase.aiInsights.duplicates.map(dup => `
    <div class="risk-alert-card critical" style="padding:14px; margin-bottom:8px;">
      <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
        <i data-lucide="copy" style="color:var(--warning-color); width:14px;"></i>
        <span style="font-weight:700; font-size:13px; color:#FFFFFF;">Redundant File Ingestion</span>
      </div>
      <p style="font-size:12px; color:var(--text-muted); line-height:16px;">
        File "${dup.docName}" uploaded by ${dup.owner} has ${dup.matchPercentage}% semantic match with active guide. Consolidation recommended.
      </p>
    </div>
  `).join('');
  lucide.createIcons();
}

// Admin logs console
function populateAdminLogs() {
  const container = document.getElementById('admin-logs-console');
  if (!container) return;

  container.innerHTML = MockDatabase.logs.map(log => `
    <div class="log-row">
      <span class="log-time">${log.time}</span>
      <span class="log-service">[${log.service}]</span>
      <span class="log-msg">${log.msg}</span>
    </div>
  `).join('');
}

function clearSyncLogs() {
  MockDatabase.logs = [];
  populateAdminLogs();
}
