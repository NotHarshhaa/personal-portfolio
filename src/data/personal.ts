import { GitHubIcon } from '@/components/icons/github'
import { LinkedInIcon } from '@/components/icons/linkedin'
import { TelegramIcon } from '@/components/icons/telegram'
import { FileTextIcon, LinkIcon, MailIcon } from 'lucide-react'

export const AVATAR = {
  name: 'Harshhaa',
  initials: 'HR',
}

export const ABOUT = {
  role: 'AI Engineer • Generative AI & Agentic Systems • AI DevOps • MLOps',
  roles: [
    'AI Engineer',
    'Generative AI Engineer',
    'AI DevOps Engineer',
    'MLOps Engineer',
  ],
  headline:
    'Building tool-enabled AI agents, secure MCP platforms, production RAG and MLOps tooling — on cloud-native foundations.',
  title:
    'AI Engineer • Generative AI & Agentic Systems • AI DevOps • MLOps. Based in Hyderabad, India.',
  description: `Building tool-enabled AI agents, secure MCP platforms, production RAG and MLOps tooling — on cloud-native foundations.

AI Engineering: 5+ years of software and cloud engineering, now specialising in Generative AI applications, multi-agent orchestration, Model Context Protocol (MCP) and production RAG architecture, using Python, TypeScript and Go.

Enterprise MCP & Agents: At TCS (client: USAA) I engineered a production MCP server integrating 20+ enterprise tools with SSO and per-tool permission scoping, built VS Code AI agents with bidirectional handoffs, and shipped a Go CLI that distributes internal agents, skills and prompts to 250+ engineers.

AI DevOps: AWS, Kubernetes (EKS), Helm, Terraform, Jenkins and GitHub Actions, Prometheus and Grafana — plus mainframe (z/OS) DevOps — with AI agents and MCP servers wired into infrastructure and incident workflows.

ML & MLOps: Scikit-learn workflows, MLflow, drift monitoring and Kubernetes-native ML tooling, from reproducible project scaffolds to model monitoring in production.

Open Source: I share DevOps, cloud and AI engineering work through open-source repositories and technical writing for the engineering community.`,
}

export const LINKS = [
  {
    title: 'GitHub',
    url: 'https://github.com/NotHarshhaa',
    icon: GitHubIcon,
  },
  {
    title: 'LinkedIn',
    url: 'https://linkedin.com/in/harshhaa-vardhan-reddy',
    icon: LinkedInIcon,
  },
  {
    title: 'Telegram',
    url: 'https://t.me/prodevopsguy',
    icon: TelegramIcon,
  },
  {
    title: 'Blog',
    url: 'https://blog.harshhaareddy.com',
    icon: LinkIcon,
  },
  {
    title: 'Resume',
    url: 'https://cv.harshhaareddy.com',
    icon: FileTextIcon,
  },
  {
    title: 'Email',
    url: 'mailto:harshhaa03@gmail.com',
    icon: MailIcon,
  },
  {
    title: 'Other Links',
    url: 'https://links.harshhaareddy.com',
    icon: LinkIcon,
  },
]

/** Four capability pillars shown on the home page. */
export const PILLARS = [
  {
    id: 'agents',
    kicker: 'GenAI',
    title: 'Agents & MCP',
    description:
      'Multi-agent workflows and secure MCP servers with scoped permissions, tiered safety and human-in-the-loop gates — built for enterprise systems.',
    tags: ['MCP', 'LangGraph', 'HITL'],
    icon: 'network',
  },
  {
    id: 'rag',
    kicker: 'Retrieval',
    title: 'RAG & Evaluation',
    description:
      'Hybrid retrieval (dense + BM25, RRF, reranking) with citation grounding, and evaluation harnesses that catch prompt and model regressions.',
    tags: ['Qdrant', 'BM25', 'Evals'],
    icon: 'sparkles',
  },
  {
    id: 'devops',
    kicker: 'AI DevOps',
    title: 'Cloud & Platform',
    description:
      'AWS, Kubernetes, Terraform and CI/CD foundations, with AI agents wired into infrastructure tooling, mainframe workflows and incident triage.',
    tags: ['EKS', 'Terraform', 'AIOps'],
    icon: 'layers',
  },
  {
    id: 'mlops',
    kicker: 'MLOps',
    title: 'ML Lifecycle',
    description:
      'Reproducible ML projects, experiment tracking, drift monitoring and Kubernetes-native MLflow operations — from notebook to production.',
    tags: ['MLflow', 'Drift', 'Operators'],
    icon: 'cpu',
  },
] as const

/** Headline metrics pulled from the longer About copy. */
export const IMPACT_STATS = [
  { value: '5+', label: 'Years in cloud, DevOps & AI' },
  { value: '20+', label: 'Enterprise MCP tools' },
  { value: '250+', label: 'Engineers using my AI toolkit' },
  { value: '3.5K+', label: 'GitHub followers' },
] as const

/** Short descriptions for the social links shown on the home page. */
export const LINK_DESCRIPTIONS: Record<string, string> = {
  GitHub: 'Open-source blueprints & tooling',
  LinkedIn: 'Professional timeline & network',
  Telegram: 'DevOps community & updates',
  Blog: 'Long-form engineering notes',
  Resume: 'AI Engineer · AI DevOps · MLOps CV',
}

/** Role-tailored resumes (public Google Docs, exported as PDF on download). */
export const RESUMES = [
  {
    id: 'ai-engineer',
    label: 'AI Engineer',
    hint: 'GenAI · Agents · MCP · RAG',
    docId: '1C9bssGoVaRhsMVmDlp1hv26UKrC_LE3Mzq9BiKM5guM',
  },
  {
    id: 'ai-devops',
    label: 'AI DevOps Engineer',
    hint: 'AWS · Kubernetes · AIOps',
    docId: '1E_JZ_ZIXSAeFCJjAZ02kYlNZ6IzHKZHB7xNmYobQdWc',
  },
  {
    id: 'ml-engineer',
    label: 'ML / MLOps Engineer',
    hint: 'ML · MLflow · Drift monitoring',
    docId: '1ekBpnz0SybesEsNtotXeVztdAbtW1mdlquMNopVx7pE',
  },
] as const

export type Resume = (typeof RESUMES)[number]

export const resumePdfUrl = (r: Resume) =>
  `https://docs.google.com/document/d/${r.docId}/export?format=pdf`

export const resumeViewUrl = (r: Resume) =>
  `https://docs.google.com/document/d/${r.docId}/view`

/** Interactive, role-switchable CV. */
export const CV_URL = 'https://cv.harshhaareddy.com'
