import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Harshhaa | AI Engineer • Generative AI & Agentic Systems • AI DevOps • MLOps',
  description:
    'AI Engineer building tool-enabled AI agents, secure MCP platforms, production RAG and MLOps tooling on AWS and Kubernetes.',
  keywords: [
    'AI Engineer',
    'Generative AI Engineer',
    'GenAI',
    'AI Agents',
    'Multi-Agent Systems',
    'Model Context Protocol',
    'MCP',
    'RAG',
    'LLMOps',
    'LangGraph',
    'AI DevOps Engineer',
    'MLOps Engineer',
    'Machine Learning Engineer',
    'MLflow',
    'Kubernetes',
    'Terraform',
    'AWS',
    'Portfolio'
  ],
  authors: [{ name: 'Harshhaa Vardhan Reddy' }],
  creator: 'Harshhaa Vardhan Reddy',
  publisher: 'Harshhaa Vardhan Reddy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  metadataBase: new URL('https://harshhaareddy.com'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Harshhaa | AI Engineer • Generative AI & Agentic Systems • AI DevOps • MLOps',
    description:
      'AI Engineer building tool-enabled AI agents, secure MCP platforms, production RAG and MLOps tooling on AWS and Kubernetes.',
    url: 'https://harshhaareddy.com',
    siteName: 'HARSHHAA Portfolio',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'HARSHHAA Portfolio'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harshhaa | AI Engineer • Generative AI & Agentic Systems • AI DevOps • MLOps',
    description:
      'AI Engineer building tool-enabled AI agents, secure MCP platforms, production RAG and MLOps tooling on AWS and Kubernetes.',
    images: ['/opengraph-image.png']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}
