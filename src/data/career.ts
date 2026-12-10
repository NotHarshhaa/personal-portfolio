export interface CareerEntry {
  company: string
  link?: string
  badges: string[]
  jobs: {
    title: string
    start: string
    end: string
    description: string[]
  }[]
}

export const CAREER: CareerEntry[] = [
  {
    company: 'Tata Consultancy Services',
    link: 'https://www.tcs.com',
    badges: ['Client: USAA', 'Hyderabad'],
    jobs: [
      {
        title: 'AI Engineer (DevOps & Generative AI)',
        start: '2023',
        end: 'Present',
        description: [
          'Enterprise MCP Platform: Engineered a production-grade MCP server integrating 20+ enterprise tools, letting LLM agents run authenticated system queries via SSO with granular per-tool scoping and registry security controls.',
          'Multi-Agent Developer Workflows: Architected two bidirectional VS Code AI agents (Application Dev & DevOps) using dynamic task routing and intent classification for complex software engineering tasks.',
          'Least-Privilege Agent Design & Safety: Implemented role-based tool permission boundaries and strict execution guardrails, minimising erroneous model-generated operations across mutating workflows.',
          'Mainframe AI Integration: Built and demonstrated a mainframe MCP integration using the Zowe SDK to connect AI workflows with z/OS resources and developer tasks.',
          'AI Toolkit CLI: Built a Go CLI that packages internal agents, skills and prompts into zero-dependency binaries, removing Node.js and Git runtime dependencies; adopted by 250+ engineers.',
          'zDevOps Engineering: Contribute to DevOps delivery workflows for the USAA mainframe environment with zCM, zhost CI/CD and zDevelopers.'
        ]
      }
    ]
  },
  {
    company: 'IBM',
    link: 'https://www.ibm.com',
    badges: ['Client: Henry Schein', 'Hyderabad'],
    jobs: [
      {
        title: 'DevOps Engineer',
        start: '2022',
        end: '2023',
        description: [
          'CI/CD & Containers: Built and maintained Jenkins pipelines, containerized microservices with Docker, published images to Amazon ECR and deployed to Amazon EKS using Helm.',
          'Infrastructure as Code: Provisioned AWS infrastructure including EKS, VPC and RDS with Terraform for repeatable, version-controlled deployments.',
          'Observability: Implemented Kubernetes and service monitoring with Prometheus and Grafana, and centralized application logs with the EFK stack.'
        ]
      }
    ]
  },
  {
    company: 'C360 Software',
    badges: ['Clients: Citi, SciQuest', 'Hyderabad'],
    jobs: [
      {
        title: 'Cloud & DevOps Engineer',
        start: '2021',
        end: '2022',
        description: [
          'AWS Migration: Migrated on-premises workloads to AWS, configuring VPCs, public and private subnets, EC2, S3, load balancers, Auto Scaling and Route 53.',
          'Network & Access: Worked with internet and NAT gateways, route tables, NACLs and bastion access; configured IAM roles and EFS shared storage.',
          'Build & Release: Configured Git and Jenkins workflows for development and test environments.'
        ]
      }
    ]
  },
  {
    company: 'Digital Lync',
    badges: ['Hyderabad'],
    jobs: [
      {
        title: 'Build & Release Engineer',
        start: '2020',
        end: '2021',
        description: [
          'Supported application build and release activities, deployment coordination and delivery tasks.'
        ]
      }
    ]
  },
  {
    company: 'DEV Community & Hashnode',
    link: 'https://dev.to/notharshhaa',
    badges: ['Community', 'Remote'],
    jobs: [
      {
        title: 'DevOps & AI Technical Writer',
        start: '2022',
        end: 'Present',
        description: [
          'Write hands-on guides on DevOps automation, Kubernetes, Terraform, AI agents and MCP server development.',
          'Publish open-source project repositories, starter templates and interview guides used by engineers worldwide.'
        ]
      }
    ]
  },
  {
    company: 'JNTUH',
    link: 'https://jntuh.ac.in',
    badges: ['B.Tech'],
    jobs: [
      {
        title: 'B.Tech, Computer Science and Engineering',
        start: '2016',
        end: '2020',
        description: [
          'Bachelor of Technology in Computer Science and Engineering, Jawaharlal Nehru Technological University, Hyderabad.'
        ]
      }
    ]
  }
]
