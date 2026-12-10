export interface SkillCategory {
  category: string
  label?: string
  items: string[]
}

export const CATEGORIZED_SKILLS: SkillCategory[] = [
  {
    category: 'GenAI, Agents & MCP',
    items: [
      'LLMs (OpenAI, Claude, Gemini)',
      'Multi-Agent Systems',
      'Agentic Handoffs',
      'LangGraph',
      'LangChain',
      'AutoGen',
      'Human-in-the-Loop (HITL)',
      'Model Context Protocol (MCP)',
      'MCP Server / Client SDKs',
      'Tool Namespacing',
      'Tiered Safety Models',
      'Scoped Permissions',
      'Enterprise SSO Integration'
    ]
  },
  {
    category: 'RAG & Retrieval',
    items: [
      'Hybrid RAG',
      'pgvector',
      'Qdrant',
      'Dense Retrieval (HNSW)',
      'Sparse Retrieval (BM25)',
      'Reciprocal Rank Fusion (RRF)',
      'Cross-Encoder Reranking',
      'Chunking & Grounding'
    ]
  },
  {
    category: 'LLMOps & AI Safety',
    items: [
      'Agent Evaluation',
      'Context Optimization',
      'Token Budgeting',
      'Prompt Versioning',
      'PII Redaction',
      'RBAC',
      'Claude Code',
      'GitHub Copilot',
      'Cursor'
    ]
  },
  {
    category: 'Machine Learning & MLOps',
    items: [
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'Hugging Face Transformers',
      'Feature Engineering',
      'MLflow',
      'Experiment Tracking',
      'Model & Data Drift Monitoring',
      'Airflow',
      'Kubeflow',
      'Kubernetes Operator SDK'
    ]
  },
  {
    category: 'Cloud & Kubernetes',
    items: [
      'AWS (EC2, VPC, IAM, S3, EKS, ECR, RDS, Route 53, CloudWatch)',
      'Docker',
      'Kubernetes',
      'Amazon EKS',
      'Helm'
    ]
  },
  {
    category: 'CI/CD & Infrastructure as Code',
    items: [
      'Jenkins',
      'GitHub Actions',
      'GitLab CI/CD',
      'Git',
      'Terraform',
      'Ansible',
      'Configuration Management'
    ]
  },
  {
    category: 'Observability & Reliability',
    items: [
      'Prometheus',
      'Grafana',
      'Loki',
      'Alertmanager',
      'EFK Stack',
      'OpenTelemetry',
      'AI-Assisted Incident Triage'
    ]
  },
  {
    category: 'Languages & Backend',
    items: [
      'Python',
      'TypeScript',
      'Go',
      'Bash',
      'FastAPI',
      'Pydantic',
      'REST APIs',
      'Server-Sent Events (SSE)',
      'Linux'
    ]
  },
  {
    category: 'Mainframe DevOps',
    items: ['IBM z/OS', 'Zowe SDK', 'zCM', 'zhost CI/CD', 'zDevelopers']
  }
]

export const SPECIALTIES = [
  'Generative AI',
  'AI Agents & Multi-Agent Systems',
  'Model Context Protocol (MCP)',
  'Production RAG',
  'AI DevOps & AIOps',
  'MLOps',
  'Kubernetes & AWS',
  'Infrastructure as Code'
]

// TECH_STACK maps label to category for backward compatibility across components
export const TECH_STACK = CATEGORIZED_SKILLS.map((cat) => ({
  label: cat.category,
  items: cat.items
}))

export const CURRENT_FOCUS = [
  'Multi-Agent Orchestration (LangGraph)',
  'Model Context Protocol (MCP) Servers',
  'MCP Security: RBAC, OPA & PII Redaction',
  'Hybrid RAG & Reranking',
  'Agent Evaluation & Prompt Regression',
  'Human-in-the-Loop Remediation',
  'AI-Assisted Incident Triage',
  'Mainframe (z/OS) AI Integration',
  'Model Drift Monitoring',
  'Kubernetes-native MLflow',
  'Token Budgeting & Context Optimization'
]

export const EXPERTISE = [
  'Generative AI Applications',
  'Multi-Agent Systems & Handoffs',
  'Enterprise MCP Platforms',
  'Least-Privilege Agent Design',
  'RAG & Retrieval Architecture',
  'LLM & Agent Evaluation',
  'AWS & Amazon EKS',
  'CI/CD (Jenkins, GitHub Actions)',
  'Terraform & Ansible',
  'Prometheus, Grafana & EFK',
  'ML Workflows & MLOps Tooling',
  'Go, Python & TypeScript'
]
