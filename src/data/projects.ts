import { GitHubIcon } from '@/components/icons/github'
import { GitHubActionsIcon } from '@/components/icons/tags/githubActions'
import { ZomatoIcon } from '@/components/icons/tags/zomato'
import { UberIcon } from '@/components/icons/tags/uber'
import { PrometheusIcon } from '@/components/icons/tags/prometheus'
import { AWSEKSIcon } from '@/components/icons/tags/awsEKS'
import { LinuxIcon } from '@/components/icons/tags/linux'
import { JenkinsIcon } from '@/components/icons/tags/jenkins'
import { KubernetesIcon } from '@/components/icons/tags/kubernetes'
import { DockerIcon } from '@/components/icons/tags/docker'
import { AzureIcon } from '@/components/icons/tags/azure'
import { AWSIcon } from '@/components/icons/tags/aws'
import { TerraformIcon } from '@/components/icons/tags/terraform'
import { AnsibleIcon } from '@/components/icons/tags/ansible'
import { AzureDevOpsIcon } from '@/components/icons/tags/azureDevOps'
import { DevOpsIcon } from '@/components/icons/tags/devops'

export const TAGS = {
  GITHUB: {
    name: 'GitHub',
    icon: GitHubIcon
  },
  GITHUB_ACTIONS: {
    name: 'GitHub Actions',
    icon: GitHubActionsIcon
  },
  ZOMATO: {
    name: 'Zomato',
    icon: ZomatoIcon
  },
  UBER: {
    name: 'Uber',
    icon: UberIcon
  },
  PROMETHEUS: {
    name: 'Prometheus',
    icon: PrometheusIcon
  },
  AWS_EKS: {
    name: 'AWS EKS',
    icon: AWSEKSIcon
  },
  LINUX: {
    name: 'Linux',
    icon: LinuxIcon
  },
  JENKINS: {
    name: 'Jenkins',
    icon: JenkinsIcon
  },
  KUBERNETES: {
    name: 'Kubernetes',
    icon: KubernetesIcon
  },
  DOCKER: {
    name: 'Docker',
    icon: DockerIcon
  },
  AZURE: {
    name: 'Azure',
    icon: AzureIcon
  },
  AWS: {
    name: 'AWS',
    icon: AWSIcon
  },
  TERRAFORM: {
    name: 'Terraform',
    icon: TerraformIcon
  },
  ANSIBLE: {
    name: 'Ansible',
    icon: AnsibleIcon
  },
  AZURE_DEVOPS: {
    name: 'Azure DevOps',
    icon: AzureDevOpsIcon
  },
  DEVOPS: {
    name: 'DevOps',
    icon: DevOpsIcon
  }
}

export const FEATURED_PROJECTS = [
  {
    category: 'GenAI, Agents & MCP',
    items: [
      {
        title: 'Mainframe MCP Server',
        description: 'MCP server bridging AI agents with IBM z/OS via the Zowe SDK',
        url: 'https://github.com/NotHarshhaa/mainframe-mcp-server'
      },
      {
        title: 'DevOps MCP',
        description: 'Kubernetes, Argo CD, Prometheus & PagerDuty tools with tiered safety levels',
        url: 'https://github.com/NotHarshhaa/devops-mcp'
      },
      {
        title: 'DevOps Agent Kit',
        description: 'Go CLI with pluggable tools and AutoGen + LangGraph agent brains',
        url: 'https://github.com/NotHarshhaa/devops-agent-kit'
      },
      {
        title: 'KubePilot',
        description: 'Multi-agent platform to build, deploy and operate Kubernetes apps',
        url: 'https://github.com/NotHarshhaa/kubepilot'
      }
    ]
  },
  {
    category: 'RAG & LLMOps',
    items: [
      {
        title: 'Production RAG Platform',
        description: 'Ingestion, hybrid retrieval, grounded answers, evaluation & observability',
        url: 'https://github.com/NotHarshhaa/production-rag-platform'
      },
      {
        title: 'RepoSage',
        description: 'Chat with any GitHub repository using RAG',
        url: 'https://github.com/NotHarshhaa/reposage'
      },
      {
        title: 'PromptDeck',
        description: 'Build, test and compare prompts across OpenAI, Claude, Gemini & more',
        url: 'https://github.com/NotHarshhaa/promptdeck'
      },
      {
        title: 'ctxlean',
        description: 'Cut LLM context bloat, control token usage and latency',
        url: 'https://github.com/NotHarshhaa/ctxlean'
      }
    ]
  },
  {
    category: 'AI DevOps & AIOps',
    items: [
      {
        title: 'DevOps Incident Response Agent',
        description: 'Investigates incidents across metrics, logs, events and deployments',
        url: 'https://github.com/NotHarshhaa/devops-incident-agent'
      },
      {
        title: 'Argus Agent',
        description: 'Model-agnostic DevOps agent that proposes and acts with human approval',
        url: 'https://github.com/NotHarshhaa/argus-agent'
      },
      {
        title: 'DevOps Monitoring in a Box',
        description: 'One-command Prometheus, Grafana, Loki & Alertmanager stack',
        url: 'https://github.com/NotHarshhaa/devops-monitoring-in-a-box'
      },
      {
        title: 'DevOps Tools Installer',
        description: 'Microsoft Store app for DevOps tool and cloud CLI installers',
        url: 'https://github.com/NotHarshhaa/DevOpsToolsInstaller'
      }
    ]
  },
  {
    category: 'ML & MLOps',
    items: [
      {
        title: 'MLOps Project Generator',
        description: 'CLI & web scaffolds with MLflow, Airflow / Kubeflow, FastAPI & monitoring',
        url: 'https://github.com/NotHarshhaa/mlops-project-generator'
      },
      {
        title: 'Drift Watchdog',
        description: 'Statistical & concept drift checks exported as Prometheus metrics',
        url: 'https://github.com/NotHarshhaa/drift-watchdog'
      },
      {
        title: 'MLflow Kubernetes Operator',
        description: 'MLflow tracking servers and artifact stores as Kubernetes CRDs',
        url: 'https://github.com/NotHarshhaa/mlflow-k8s-operator'
      },
      {
        title: 'ML & AI Engineering Cookbook',
        description: 'Notebooks from ML fundamentals to deep learning and NLP',
        url: 'https://github.com/NotHarshhaa/ml-ai-engineering-cookbook'
      }
    ]
  },
  {
    category: 'Cloud & DevOps Learning',
    items: [
      {
        title: 'DevOps Real-Time Projects Hub',
        description: 'Production CI/CD, Terraform and Kubernetes project blueprints',
        url: 'https://projects.prodevopsguytech.com'
      },
      {
        title: 'AWS Real-Time Projects',
        description: 'Hands-on AWS projects from beginner to advanced',
        url: 'https://github.com/NotHarshhaa/AWS-Projects'
      },
      {
        title: 'CI/CD on EKS with GitHub Actions',
        description: 'Build, scan and deploy microservices to Amazon EKS with Helm',
        url: 'https://github.com/NotHarshhaa/CI-CD_EKS-GitHub_Actions'
      },
      {
        title: 'DevOps Interview Questions',
        description: '2,200+ DevOps, SRE and platform interview questions',
        url: 'https://github.com/NotHarshhaa/DevOps-Interview-Questions'
      }
    ]
  }
]

export const PROJECTS = [
  {
    title: 'Real-Time DevOps Projects Hub',
    tags: [TAGS.AWS, TAGS.TERRAFORM, TAGS.DOCKER, TAGS.KUBERNETES, TAGS.LINUX, TAGS.AZURE, TAGS.JENKINS, TAGS.DEVOPS],
    description: 'A dedicated website featuring real-time DevOps & Cloud projects, from beginner to production-level. Perfect to learn by doing whether its CICD, Kubernetes, Terraform, or monitoring tools, it’s all here!',
    link: {
      github: 'https://github.com/NotHarshhaa/projects.prodevopsguytech.com',
      preview: 'https://projects.prodevopsguytech.com'
    },
  },
  {
    title: 'Ultimate DevOps & Cloud Docs Portal',
    tags: [TAGS.AWS, TAGS.AZURE, TAGS.DEVOPS],
    description: 'Struggling to find high-quality learning content? Dive into our portal with 900+ handpicked resources, guides, and docs for AWS, Azure, and DevOps. Perfect for engineers at all levels! and everything you need in one place, accessible with a single click!',
    link: {
      github: 'https://gitlab.com/NotHarshhaa/docs-portal',
      preview: 'https://docs.prodevopsguytech.com'
    },
  },
  {
    title: 'DevOps Repositories Central Hub',
    tags: [TAGS.GITHUB, TAGS.DEVOPS],
    description: 'All the major repositories you’ll ever need — from automation scripts to infra as code to interview prep — curated and organized to help you learn, implement, and grow as a DevOps professional.',
    link: {
      github: 'https://github.com/NotHarshhaa/github-repo-status-tracker',
      preview: 'https://repos.prodevopsguytech.com',
    },
  },
  {
    title: 'AWS Terraform Workshop',
    tags: [TAGS.AWS, TAGS.TERRAFORM, TAGS.DEVOPS],
    description: 'Beginner-friendly guide to setting up AWS infrastructure using Terraform.',
    link: {
      github: 'https://github.com/NotHarshhaa/AWS-Terraform-Workshop',
    },
  },
  {
    title: 'ECR-ECS GitHub Deploy',
    tags: [TAGS.AWS, TAGS.TERRAFORM, TAGS.DOCKER, TAGS.GITHUB_ACTIONS],
    description: 'Automated deployment of a Python app to AWS ECS using GitHub Actions, Docker, and Terraform.',
    link: {
      github: 'https://github.com/NotHarshhaa/tf-ecr-ecs-gh-deploy',
    },
  },
  {
    title: 'EKS Cluster Terraform',
    tags: [TAGS.AWS_EKS, TAGS.TERRAFORM, TAGS.KUBERNETES],
    description: 'Terraform-based provisioning of an Amazon EKS Cluster for Kubernetes deployments.',
    link: {
      github: 'https://github.com/NotHarshhaa/eks-cluster-terraform',
    },
  },
  {
    title: 'CI/CD EKS with GitHub Actions',
    tags: [TAGS.KUBERNETES, TAGS.GITHUB_ACTIONS, TAGS.TERRAFORM, TAGS.AWS_EKS],
    description: 'CI/CD pipeline for deploying a Node.js app on Amazon EKS using GitHub Actions, Terraform, and Kubernetes.',
    link: {
      github: 'https://github.com/NotHarshhaa/CI-CD_EKS-GitHub_Actions',
    },
  },
  {
    title: 'DevOps Tools',
    tags: [TAGS.DEVOPS, TAGS.LINUX],
    description: 'Collection of essential DevOps tools for development, deployment, monitoring, security, and automation.',
    link: {
      github: 'https://github.com/NotHarshhaa/devops-tools',
    },
  },
  {
    title: 'Certified Kubernetes Administrator',
    tags: [TAGS.KUBERNETES],
    description: 'Master Kubernetes from scratch and prepare for the CKA certification.',
    link: {
      github: 'https://github.com/NotHarshhaa/Certified_Kubernetes_Administrator',
    },
  },
  {
    title: 'Kubernetes Dashboard',
    tags: [TAGS.KUBERNETES, TAGS.PROMETHEUS],
    description: 'Kubernetes dashboard with integrated health checks and Trivy scanning.',
    link: {
      github: 'https://github.com/NotHarshhaa/kubernetes-dashboard',
    },
  },
  {
    title: 'DevOps Projects Collection',
    tags: [TAGS.DEVOPS],
    description: 'Real-world DevOps projects from beginner to advanced levels.',
    link: {
      github: 'https://github.com/NotHarshhaa/DevOps-Projects',
    },
  },
  {
    title: 'Uber Clone (DevSecOps)',
    tags: [TAGS.UBER, TAGS.DEVOPS],
    description: 'Full-stack Uber-like transportation application with DevSecOps integration.',
    link: {
      github: 'https://github.com/NotHarshhaa/uber-clone',
    },
  },
  {
    title: 'Kubernetes Projects Learning',
    tags: [TAGS.KUBERNETES],
    description: 'Practical Kubernetes projects to master deployment, management, and scaling of containerized applications.',
    link: {
      github: 'https://github.com/NotHarshhaa/kubernetes-projects-learning',
    },
  },
  {
    title: 'AWS EKS Terraform',
    tags: [TAGS.AWS_EKS, TAGS.TERRAFORM],
    description: 'Provision Amazon EKS Cluster on AWS using Terraform.',
    link: {
      github: 'https://github.com/NotHarshhaa/AWS-EKS_Terraform',
    },
  },
  {
    title: 'Super Mario on Kubernetes',
    tags: [TAGS.KUBERNETES, TAGS.TERRAFORM, TAGS.AWS_EKS],
    description: 'Deploy Super Mario game on Amazon EKS using Terraform.',
    link: {
      github: 'https://github.com/NotHarshhaa/Deployment-of-super-Mario-on-Kubernetes-using-terraform',
    },
  },
  {
    title: 'Cloud Native Monitoring App',
    tags: [TAGS.DOCKER, TAGS.AWS_EKS],
    description: 'Monitoring app built with Python, containerized with Docker, and deployed to EKS.',
    link: {
      github: 'https://github.com/NotHarshhaa/cloud-native-monitoring-app',
    },
  },
  {
    title: 'Zomato Clone (DevSecOps)',
    tags: [TAGS.ZOMATO, TAGS.DEVOPS],
    description: 'Full-stack food delivery app inspired by Zomato with DevSecOps integration.',
    link: {
      github: 'https://github.com/NotHarshhaa/Zomato-Clone',
    },
  },
  {
    title: 'Learning Prometheus',
    tags: [TAGS.PROMETHEUS, TAGS.KUBERNETES],
    description: 'Repository for learning and implementing Prometheus monitoring in Kubernetes environments.',
    link: {
      github: 'https://github.com/NotHarshhaa/Learning-Prometheus',
    },
  },
  {
    title: 'All Things Kubernetes',
    tags: [TAGS.KUBERNETES],
    description: 'Comprehensive Kubernetes learning and deployment repository from basic to advanced.',
    link: {
      github: 'https://github.com/NotHarshhaa/Kubernetes',
    },
  },
  {
    title: 'DevOps Setup Installations',
    tags: [TAGS.DEVOPS, TAGS.LINUX],
    description: 'Guides for installing and setting up essential DevOps and DevSecOps tools.',
    link: {
      github: 'https://github.com/NotHarshhaa/DevOps_Setup-Installations',
    },
  },
  {
    title: 'DevOps Tool Installer',
    tags: [TAGS.LINUX, TAGS.DEVOPS],
    description: 'Automated installation/uninstallation scripts for essential DevOps tools on Linux and Windows.',
    link: {
      github: 'https://github.com/NotHarshhaa/DevOps-Tool-Installer',
    },
  },
  {
    title: 'Kubernetes Learning Path',
    tags: [TAGS.KUBERNETES],
    description: 'Step-by-step Kubernetes learning path from beginner to advanced.',
    link: {
      github: 'https://github.com/NotHarshhaa/kubernetes-learning-path',
    },
  },
  {
    title: 'Jenkins Terraform AWS Infra',
    tags: [TAGS.JENKINS, TAGS.TERRAFORM, TAGS.AWS],
    description: 'Terraform scripts for AWS infrastructure provisioning with Jenkins integration.',
    link: {
      github: 'https://github.com/NotHarshhaa/Jenkins-Terraform-AWS-Infra',
    },
  },
  {
    title: 'Azure All-in-One',
    tags: [TAGS.AZURE],
    description: 'Curated list of Azure resources, libraries, guides, and blogs.',
    link: {
      github: 'https://github.com/NotHarshhaa/azure-all_in_one',
    },
  },
  {
    title: 'AWS Billing Alert Terraform',
    tags: [TAGS.AWS, TAGS.TERRAFORM],
    description: 'Terraform module for setting up AWS billing alerts.',
    link: {
      github: 'https://github.com/NotHarshhaa/aws-billing-alert-terraform',
    },
  },
  {
    title: 'AWS DevOps Real-Time Deployment',
    tags: [TAGS.AWS, TAGS.DEVOPS],
    description: 'End-to-end AWS DevOps deployment pipeline from Dev to Production.',
    link: {
      github: 'https://github.com/NotHarshhaa/AWS-DevOps_Real-Time_Deployment',
    },
  },
  {
    title: 'DevOps Cheatsheet',
    tags: [TAGS.DEVOPS],
    description: 'Quick-reference DevOps cheatsheets covering CI/CD, cloud, security, monitoring, and automation.',
    link: {
      github: 'https://github.com/NotHarshhaa/devops-cheatsheet',
    },
  },
  {
    title: 'DevOps Interview Questions',
    tags: [TAGS.DEVOPS],
    description: '550+ DevOps interview questions with detailed answers covering CI/CD, Kubernetes, Terraform, and cloud.',
    link: {
      github: 'https://github.com/NotHarshhaa/DevOps-Interview-Questions',
    },
  },
  {
    title: 'Into the DevOps',
    tags: [TAGS.DEVOPS, TAGS.LINUX, TAGS.KUBERNETES, TAGS.AWS, TAGS.TERRAFORM],
    description: 'Comprehensive DevOps interview guide covering Linux, AWS, Kubernetes, Terraform, Docker, and more.',
    link: {
      github: 'https://github.com/NotHarshhaa/into-the-devops',
    },
  }
]
