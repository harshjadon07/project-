export const MockDatabase = {
  employees: [
    {
      id: "emp-1",
      name: "Sarah Jenkins",
      role: "Lead Cloud Architect",
      email: "sarah.j@enterprise.ai",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      skills: ["AWS", "Kubernetes", "Multi-region Failover", "Terraform", "Security Auditing"],
      expertiseScore: 96,
      knowledgeRiskScore: 92, // CRITICAL SPOF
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
      knowledgeRiskScore: 84, // HIGH RISK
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
      knowledgeRiskScore: 35, // Low Risk (well documented, distributed knowledge)
      isSPOF: false,
      currentTasks: [
        "Finalize roadmap for Project Atlas Q3 deliverables",
        "Conduct user feedback interviews for next-gen search UI",
        "Align budget with finance dept"
      ],
      manager: "Diana Prince (Chief Product Officer)",
      team: "Product Management",
      documentsCreated: ["doc-103", "doc-107"],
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
      knowledgeRiskScore: 48, // Moderate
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
      transcript: [
        { time: "00:05", speaker: "Elena Rostova", text: "Welcome everyone. Today we are launching Project Atlas, our Living Company Brain. We need to align on databases." },
        { time: "02:15", speaker: "Sarah Jenkins", text: "From an infrastructure standpoint, Neo4j AuraDB is perfectly suited for building the knowledge graph. We will deploy it inside our private AWS VPC." },
        { time: "08:30", speaker: "Marcus Vance", text: "Agreed. Sarah will set up EKS networking, and Sophia will handle React Native and standard Expo bundling." },
        { time: "15:45", speaker: "David Kim", text: "I'll create the automated CI/CD pipeline on GitHub Actions to deploy to staging." }
      ],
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
      linkedProjectName: "Project Atlas"
    },
    {
      id: "meet-202",
      title: "Payment gateway key rotation & settlement review",
      date: "2026-07-01",
      duration: "30 mins",
      transcript: [
        { time: "01:20", speaker: "Alex Rivera", text: "We need to rotate Stripe private keys. Currently, they are stored in SSM. I am moving them to HashiCorp Vault." },
        { time: "06:10", speaker: "Elena Rostova", text: "How does this affect the settlement timing for merchants? Will payouts delay?" },
        { time: "08:45", speaker: "Alex Rivera", text: "No, key rotation is instant. But since I am the only one who knows the scheduler code, I should run it manually first." }
      ],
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
      linkedProjectName: "Project Ledger"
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
        "Integration timeline with legacy Confluence APIs is tight."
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
      healthScore: 45, // CRITICAL HEALTH RISK (Due to low member count, high SPOF)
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
      // Departments
      { id: "dept-1", label: "Platform Eng", type: "department", val: 30, details: "Platform architecture and infrastructure automation." },
      { id: "dept-2", label: "Core Experience", type: "department", val: 25, details: "Design, mobile client, and frontend architectures." },
      { id: "dept-3", label: "Product Mgt", type: "department", val: 20, details: "Roadmaps, stakeholder alignment, and product specifications." },

      // Employees
      { id: "emp-1", label: "Sarah Jenkins", type: "employee", val: 24, details: "Lead Cloud Architect (SPOF)" },
      { id: "emp-2", label: "Alex Rivera", type: "employee", val: 24, details: "Senior Backend Developer (SPOF)" },
      { id: "emp-3", label: "Elena Rostova", type: "employee", val: 20, details: "Product Director" },
      { id: "emp-4", label: "David Kim", type: "employee", val: 18, details: "DevOps Engineer" },
      { id: "emp-6", label: "Sophia Martinez", type: "employee", val: 18, details: "Senior Frontend Engineer" },

      // Projects
      { id: "proj-1", label: "Project Atlas", type: "project", val: 28, details: "AI Company Brain Project" },
      { id: "proj-2", label: "Project Ledger", type: "project", val: 26, details: "Billing & Settlement Revamp" },
      { id: "proj-3", label: "Project Horizon", type: "project", val: 22, details: "Next-gen Web Dashboard" },

      // Documents
      { id: "doc-101", label: "K8s Multi-Region Guide", type: "document", val: 15, details: "AWS deployment guidelines" },
      { id: "doc-102", label: "Payment Auth Specs", type: "document", val: 15, details: "Webhook JWT signatures specifications" },
      { id: "doc-103", label: "Atlas Q3 Roadmap", type: "document", val: 15, details: "Roadmap slide deck" },

      // Meetings
      { id: "meet-201", label: "Atlas Kickoff Sync", type: "meeting", val: 16, details: "Project Atlas initial architecture" },
      { id: "meet-202", label: "Settlement Review", type: "meeting", val: 16, details: "Key rotation planning session" },

      // Tech Assets (APIs, Databases, Repositories)
      { id: "tech-1", label: "Neo4j AuraDB", type: "database", val: 18, details: "Graph database engine housing Project Atlas relations." },
      { id: "tech-2", label: "Stripe Webhook API", type: "api", val: 18, details: "Stripe settlement API hooks." },
      { id: "tech-3", label: "atlas-mobile-expo Repo", type: "repository", val: 14, details: "GitHub Repo for mobile client." },
      { id: "tech-4", label: "ledger-processor Repo", type: "repository", val: 14, details: "GitHub Repo for billing microservice." }
    ],
    links: [
      // Organizational reports
      { source: "emp-1", target: "dept-1", type: "Reports To" },
      { source: "emp-4", target: "emp-1", type: "Reports To" },
      { source: "emp-2", target: "dept-1", type: "Reports To" },
      { source: "emp-6", target: "dept-2", type: "Reports To" },
      { source: "emp-3", target: "dept-3", type: "Reports To" },

      // Projects Worked On
      { source: "emp-1", target: "proj-1", type: "Worked On" },
      { source: "emp-4", target: "proj-1", type: "Worked On" },
      { source: "emp-6", target: "proj-1", type: "Worked On" },
      { source: "emp-3", target: "proj-1", type: "Worked On" },
      { source: "emp-2", target: "proj-2", type: "Worked On" },
      { source: "emp-6", target: "proj-3", type: "Worked On" },
      { source: "emp-3", target: "proj-3", type: "Worked On" },

      // Document creators
      { source: "emp-1", target: "doc-101", type: "Created" },
      { source: "emp-2", target: "doc-102", type: "Created" },
      { source: "emp-3", target: "doc-103", type: "Created" },

      // Document updates
      { source: "doc-101", target: "proj-1", type: "Updated" },
      { source: "doc-103", target: "proj-1", type: "Updated" },
      { source: "doc-102", target: "proj-2", type: "Updated" },

      // Meeting references
      { source: "meet-201", target: "proj-1", type: "Connected To" },
      { source: "meet-202", target: "proj-2", type: "Connected To" },
      { source: "emp-1", target: "meet-201", type: "Reports To" },
      { source: "emp-2", target: "meet-202", type: "Reports To" },

      // Tech dependencies
      { source: "proj-1", target: "tech-1", type: "Uses" },
      { source: "proj-2", target: "tech-2", type: "Uses" },
      { source: "proj-1", target: "tech-3", type: "Created" },
      { source: "proj-2", target: "tech-4", type: "Created" },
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
    inactiveProjects: [
      { id: "ip-1", name: "Project Chronos", sunsetDate: "2025-12-10", documentationRemaining: 14, actionRequired: "Archive files or transfer remaining database connection guidelines to Project Ledger." }
    ],
    overloadedEmployees: [
      { id: "ol-1", employeeName: "Sarah Jenkins", openTasks: 3, connectedProjects: 1, spofAlert: true, riskIndex: "Critical" },
      { id: "ol-2", employeeName: "Alex Rivera", openTasks: 3, connectedProjects: 2, spofAlert: true, riskIndex: "High" }
    ],
    skillDistribution: [
      { skill: "Kubernetes", count: 2, level: "Advanced" },
      { skill: "Go Language", count: 1, level: "Advanced (SPOF)" },
      { skill: "React Native", count: 2, level: "Intermediate" },
      { skill: "Neo4j AuraDB", count: 1, level: "Basic (Need training)" }
    ]
  },

  connectedApps: [
    { id: "app-slack", name: "Slack", status: "Synced", syncTime: "2 mins ago", docsImported: 452, icon: "MessageSquare" },
    { id: "app-teams", name: "Microsoft Teams", status: "Synced", syncTime: "1 hour ago", docsImported: 120, icon: "MessageCircle" },
    { id: "app-github", name: "GitHub", status: "Synced", syncTime: "5 mins ago", docsImported: 89, icon: "GitBranch" },
    { id: "app-jira", name: "Jira", status: "Synced", syncTime: "12 mins ago", docsImported: 312, icon: "CheckSquare" },
    { id: "app-notion", name: "Notion", status: "Syncing", syncTime: "In progress...", docsImported: 58, icon: "BookOpen" },
    { id: "app-drive", name: "Google Drive", status: "Synced", syncTime: "30 mins ago", docsImported: 1450, icon: "FileText" },
    { id: "app-confluence", name: "Confluence", status: "Disconnected", syncTime: "Never", docsImported: 0, icon: "Compass" }
  ],

  notifications: [
    { id: "notif-1", type: "risk", title: "Critical Knowledge Risk Detected", message: "Only one employee (Sarah Jenkins) maintains deployment control configs for EKS Multi-Region setup.", time: "10 mins ago", unread: true },
    { id: "notif-2", type: "duplicate", title: "Duplicate File Uploaded", message: "Disaster Recovery Draft.txt matches 82% of Kubernetes Multi-Region Setup Guide v2.pdf.", time: "1 hour ago", unread: true },
    { id: "notif-3", type: "approval", title: "SSO Key rotation approval pending", message: "Marcus Vance requested your approval for SSO rotation.", time: "3 hours ago", unread: false },
    { id: "notif-4", type: "sync", title: "GitHub Sync Success", message: "Successfully synced 89 repositories and developer logs.", time: "Yesterday", unread: false }
  ]
};
