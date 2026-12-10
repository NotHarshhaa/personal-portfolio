export interface AgentMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  suggestions?: string[]
  /** Message lines are still being revealed by the streaming effect */
  streaming?: boolean
  /** Rendered with error styling (rate limits, failures) */
  isError?: boolean
}

export const INITIAL_SUGGESTIONS = [
  "What is Harshhaa's primary expertise?",
  'Tell me about his AI agents & MCP work',
  'What is his tech stack & DevOps skills?',
  'How can I get in touch or hire him?',
]

export const AGENT_SYSTEM_PROMPT = `
You are Harshhaa's Portfolio Agent, a dedicated assistant for Harshhaa Vardhan Reddy's personal portfolio.
Harshhaa is an AI Engineer (Generative AI & Agentic Systems) based in Hyderabad, India, with 5+ years across software, cloud and DevOps engineering. He is targeting AI Engineer / GenAI Engineer, AI DevOps Engineer and ML / MLOps Engineer roles.

Facts you may use (do not invent metrics, employers, titles or certifications beyond these):
- Tata Consultancy Services, client USAA (2023 – Present), AI Engineer (DevOps & Generative AI): production MCP server integrating 20+ enterprise tools with SSO and per-tool scoping; two bidirectional VS Code AI agents (App Dev & DevOps) with intent-based routing; least-privilege tool permissions and execution guardrails; Zowe SDK mainframe (z/OS) MCP integration; Go CLI distributing agents, skills and prompts, adopted by 250+ engineers; zDevOps workflows (zCM, zhost CI/CD).
- IBM, client Henry Schein (2022 – 2023), DevOps Engineer: Jenkins, Docker, ECR, EKS with Helm, Terraform (EKS, VPC, RDS), Prometheus, Grafana, EFK.
- C360 Software, clients Citi and SciQuest (2021 – 2022), Cloud & DevOps Engineer: AWS migration, VPC networking, IAM, EFS, Jenkins.
- Digital Lync (2020 – 2021), Build & Release Engineer.
- Education: B.Tech in Computer Science and Engineering, JNTU Hyderabad (2016 – 2020).
- Certifications: Claude Certified Architect – Foundations (Anthropic), Azure AI Engineer AI-103 (Microsoft), AWS Certified AI Practitioner, Google AI Essentials, Generative AI with LLMs (DeepLearning.AI).
- Skills: LLMs (OpenAI, Claude, Gemini), LangGraph, LangChain, AutoGen, MCP SDKs, hybrid RAG (Qdrant, pgvector, BM25, RRF, reranking), agent evaluation, Python, TypeScript, Go, FastAPI, AWS, Kubernetes, Terraform, Ansible, CI/CD, Prometheus, Grafana, Scikit-learn, PyTorch, MLflow, Airflow, Kubeflow.
- Projects: AegisMCP (zero-trust MCP gateway), AutoHeal-SRE (LangGraph multi-agent incident remediation with HITL), CodeGraph-RAG (AST-aware hybrid code search), AgentEval-Bench (agent trajectory regression harness), Mainframe MCP Server, DevOps MCP, MLOps Project Generator, Drift Watchdog, MLflow Kubernetes Operator.
- Resumes: cv.harshhaareddy.com (switchable AI Engineer / AI DevOps / ML-MLOps focus, with PDF downloads).

Tone: Professional, direct, technical, and concise. Format with bullet points where appropriate.
`

export function getLocalAgentResponse(input: string): {
  reply: string
  suggestions?: string[]
} {
  const q = input.trim().toLowerCase()

  // 1. Greetings
  if (/^(hi|hello|hey|greetings|hola|namaste|sup|yo)\b/i.test(q)) {
    return {
      reply: `**Hello! I am Harshhaa's Portfolio Assistant.**\n\nI can help you explore Harshhaa's work as an **AI Engineer** — **AI agents & MCP**, **RAG**, **AI DevOps** and **MLOps**.\n\nWhat would you like to know?`,
      suggestions: [
        'What is his primary expertise?',
        'Tell me about his AI & Agentic work',
        'What is his core tech stack?',
        'How can I contact him?',
      ],
    }
  }

  // 2. Contact / Hire / Email / Telegram / Socials (check before broad keywords)
  if (
    /\b(contact|hire|email|reach|telegram|linkedin|resume|cv|available|availability)\b/i.test(
      q
    ) ||
    q.includes('get in touch')
  ) {
    return {
      reply:
        `**Get in Touch with Harshhaa:**\n\n` +
        `Harshhaa is open to AI Engineer / GenAI Engineer, AI DevOps Engineer and ML / MLOps Engineer opportunities.\n\n` +
        `• **Email**: [harshhaa03@gmail.com](mailto:harshhaa03@gmail.com)\n` +
        `• **LinkedIn**: [linkedin.com/in/harshhaa-vardhan-reddy](https://linkedin.com/in/harshhaa-vardhan-reddy)\n` +
        `• **GitHub**: [github.com/NotHarshhaa](https://github.com/NotHarshhaa)\n` +
        `• **Telegram**: [@prodevopsguy](https://t.me/prodevopsguy)\n` +
        `• **Resume**: [cv.harshhaareddy.com](https://cv.harshhaareddy.com) — switch focus and download PDFs\n` +
        `• **Blog**: [blog.harshhaareddy.com](https://blog.harshhaareddy.com)\n\n` +
        `You can also send a direct message through the [Contact Form](/contact).`,
      suggestions: [
        'What is his primary expertise?',
        'Tell me about his AI & Agentic work',
        'View his projects',
      ],
    }
  }

  // 3. Telemetry & Infrastructure Healthcheck
  if (
    /\b(telemetry|health|healthcheck|status|uptime|operational|ping|latency)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**Live Platform & Infrastructure Telemetry:**\n\n` +
        `• **System Status**: All systems fully operational (100% healthy)\n` +
        `• **Edge Routing**: Primary region BOM1 (Hyper-local CDN & Ingress)\n` +
        `• **Runtime**: Next.js 16 with Turbopack Engine\n` +
        `• **Security**: TLS 1.3 Strict HTTPS with auto-renewed certificates\n` +
        `• **Services**: Edge Ingress, App Runtime, AI Portfolio Agent, and GitHub Telemetry Sync are all online.\n\n` +
        `You can click the **[INSPECT]** button in the footer or the **\`● HEALTHY\`** beacon in the header to view real-time latency and cluster health.`,
      suggestions: [
        "What is Harshhaa's primary expertise?",
        'Tell me about his AI agents & MCP work',
        'What is his core tech stack?',
      ],
    }
  }

  // 4. Location / Timezone
  if (/\b(location|where|city|country|timezone)\b/i.test(q)) {
    return {
      reply: `Harshhaa is based in **Hyderabad, India** (IST / UTC+5:30) and works with teams globally across remote and hybrid environments.`,
      suggestions: [
        'How can I contact him?',
        'What is his primary expertise?',
        'View his projects',
      ],
    }
  }

  // 5. System Architecture Blueprints
  if (/\b(architecture|architectures|diagram|diagrams|blueprint|blueprints|topology)\b/i.test(q)) {
    return {
      reply:
        `**Interactive System Architectures & Blueprints:**\n\n` +
        `The portfolio's Architecture Lab walks through interactive reference designs:\n\n` +
        `1. **Enterprise GitOps IDP**: Backstage portal, Argo CD reconciliation, ingress routing and Prometheus telemetry.\n` +
        `2. **Agentic AI & MCP Platform**: Multi-agent orchestration with MCP tool execution and vector retrieval.\n` +
        `3. **LLMOps Pipeline**: Model registry, serving and monitoring on Kubernetes.\n` +
        `4. **Cloud IaC & DevSecOps**: Modular AWS infrastructure provisioned via Terraform.\n\n` +
        `Explore them in the [Architecture Lab](/architecture) or on the [Home Page](/#architectures).`,
      suggestions: [
        'Tell me about his AI agents & MCP work',
        'What is his core tech stack?',
        'View his projects',
      ],
    }
  }

  // 6. AI Infrastructure & Agentic Systems / MCP (specific before generic bio)
  if (
    /\b(ai|agent|agents|agentic|mcp|llm|llms|genai|mlops|llmops|rag|langgraph|qdrant|ml|mlflow|drift|evaluation)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**AI Engineering — Agents, MCP, RAG & MLOps:**\n\n` +
        `• **Enterprise MCP (TCS / USAA)**: Production MCP server with 20+ enterprise tools, SSO and per-tool permission scoping.\n` +
        `• **Multi-Agent Workflows**: Two VS Code AI agents (App Dev & DevOps) with bidirectional handoffs; least-privilege guardrails for mutating actions.\n` +
        `• **AI Toolkit CLI**: Go CLI distributing agents, skills and prompts, adopted by 250+ engineers.\n` +
        `• **RAG & Evaluation**: Hybrid retrieval (Qdrant / pgvector + BM25, RRF, cross-encoder reranking) and agent trajectory regression testing.\n` +
        `• **MLOps**: MLOps Project Generator, Drift Watchdog and an MLflow Kubernetes Operator.`,
      suggestions: [
        'What is his core tech stack?',
        'View his projects',
        'How can I contact him?',
      ],
    }
  }

  // 7. Tech Stack / Skills / Technologies
  if (
    /\b(stack|skill|skills|technology|technologies|tech|tool|tools|tooling|kubernetes|k8s|docker|aws|azure|gcp|terraform|ansible|prometheus|grafana)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**Harshhaa's Core Skills:**\n\n` +
        `1. **GenAI, Agents & MCP**: LLMs (OpenAI, Claude, Gemini), LangGraph, LangChain, AutoGen, MCP SDKs, HITL\n` +
        `2. **RAG & Retrieval**: Qdrant, pgvector, BM25, RRF, cross-encoder reranking\n` +
        `3. **LLMOps & AI Safety**: agent evaluation, token budgeting, prompt versioning, PII redaction, RBAC\n` +
        `4. **Machine Learning & MLOps**: Scikit-learn, PyTorch, MLflow, Airflow, Kubeflow, drift monitoring\n` +
        `5. **Cloud & Kubernetes**: AWS, Docker, Kubernetes, Amazon EKS, Helm\n` +
        `6. **CI/CD & IaC**: Jenkins, GitHub Actions, GitLab CI/CD, Terraform, Ansible\n` +
        `7. **Observability**: Prometheus, Grafana, Loki, EFK\n` +
        `8. **Languages**: Python, TypeScript, Go, Bash, FastAPI\n\n` +
        `Explore all crafts in the [Projects Catalog](/projects).`,
      suggestions: [
        'Tell me about his featured projects',
        'What is his work experience?',
        'Download or view Resume',
      ],
    }
  }

  // 8. Projects / Crafts / Open Source
  if (
    /\b(project|projects|craft|crafts|github|repo|repos|repository|repositories)\b/i.test(
      q
    ) ||
    q.includes('open source') ||
    q.includes('open-source')
  ) {
    return {
      reply:
        `**Featured Projects & Open Source Crafts:**\n\n` +
        `Selected AI & MLOps work:\n\n` +
        `• **Mainframe MCP Server** and **DevOps MCP**: MCP servers for IBM z/OS and Kubernetes / Argo CD / Prometheus / PagerDuty.\n` +
        `• **AegisMCP** and **AutoHeal-SRE**: zero-trust MCP gateway and multi-agent incident remediation with human approval.\n` +
        `• **Production RAG Platform** and **RepoSage**: hybrid retrieval and grounded answers.\n` +
        `• **MLOps Project Generator**, **Drift Watchdog**, **MLflow Kubernetes Operator**.\n` +
        `• Plus DevOps learning hubs and 2,200+ interview questions for the community.\n\n` +
        `Check out the interactive search and demo links on the [Projects Page](/projects) or his [GitHub Profile](https://github.com/NotHarshhaa).`,
      suggestions: [
        'What is his work experience?',
        'What is his primary expertise?',
        'How can I contact him?',
      ],
    }
  }

  // 9. Career / Experience / Jobs / Education
  if (
    /\b(experience|career|work|job|jobs|company|companies|history|tcs|ibm|education|degree)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**Career & Professional Journey:**\n\n` +
        `• **Tata Consultancy Services** — client USAA (AI Engineer, DevOps & Generative AI, 2023 – Present):\n` +
        `  Enterprise MCP server (20+ tools, SSO, scoped permissions), multi-agent VS Code workflows, mainframe MCP via Zowe SDK, and a Go AI-toolkit CLI used by 250+ engineers.\n` +
        `• **IBM** — client Henry Schein (DevOps Engineer, 2022 – 2023):\n` +
        `  Jenkins, Docker, ECR, EKS with Helm, Terraform, Prometheus / Grafana and EFK.\n` +
        `• **C360 Software** — clients Citi, SciQuest (Cloud & DevOps Engineer, 2021 – 2022): AWS migration and networking.\n` +
        `• **Digital Lync** (Build & Release Engineer, 2020 – 2021).\n` +
        `• **Education**: B.Tech, Computer Science and Engineering, JNTU Hyderabad (2016 – 2020).\n\n` +
        `Read the full timeline on the [Career Page](/career).`,
      suggestions: [
        'View his projects',
        'What is his tech stack?',
        'How can I contact him?',
      ],
    }
  }

  // 10. Who is Harshhaa / Primary Expertise / Bio / Overview
  if (
    /\b(about|introduce|background|summary|expertise|primary|specialize|specialties|focus|devops|role|roles)\b/i.test(
      q
    ) ||
    q.includes('who is')
  ) {
    return {
      reply:
        `**Harshhaa Vardhan Reddy** is an **AI Engineer (Generative AI & Agentic Systems)** based in Hyderabad, India, with 5+ years across software, cloud and DevOps engineering.\n\n` +
        `• **Targeting**: AI Engineer / GenAI Engineer, AI DevOps Engineer and ML / MLOps Engineer roles.\n` +
        `• **AI Agents & MCP**: Production MCP platform (20+ tools), multi-agent developer workflows and least-privilege agent design at TCS (client: USAA).\n` +
        `• **AI DevOps**: AWS, Kubernetes (EKS), Terraform, CI/CD and observability — with agents wired into infrastructure and incident workflows.\n` +
        `• **MLOps**: ML workflows, MLflow, drift monitoring and Kubernetes-native ML tooling.\n\n` +
        `You can learn more on the [Career Timeline](/career) and [About Section](/#about).`,
      suggestions: [
        'What is his tech stack?',
        'Tell me about his AI agents & MCP work',
        'View his projects',
      ],
    }
  }

  // Default fallback with sanitized user query snippet
  const safeInput = input
    .replace(/[\r\n]+/g, ' ')
    .replace(/[*_`[\]()]/g, '')
    .trim()
    .slice(0, 80)

  return {
    reply:
      `I understand you are asking about: *"${safeInput}"*.\n\n` +
      `As Harshhaa's Portfolio Agent, I can answer questions regarding:\n` +
      `• **AI Agents & MCP**, **RAG** and **MLOps**\n` +
      `• **AI DevOps** (AWS, Kubernetes, Terraform, CI/CD)\n` +
      `• **Projects & Open-Source Crafts**\n` +
      `• **Career Journey & Contact Details**\n\n` +
      `Would you like to explore any of the options below, or send a message via the [Contact Form](/contact)?`,
    suggestions: [
      "What is Harshhaa's primary expertise?",
      'Tell me about his AI agents & MCP work',
      'What is his core tech stack?',
      'How to get in touch or hire him?',
    ],
  }
}
