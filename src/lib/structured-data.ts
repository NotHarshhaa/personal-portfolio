interface StructuredDataProps {
  type: 'Person' | 'WebSite' | 'Organization'
  data: Record<string, unknown>
}

export function generateStructuredData({ type, data }: StructuredDataProps) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data
  }

  return baseSchema
}

export function getPersonSchema() {
  return generateStructuredData({
    type: 'Person',
    data: {
      name: 'Harshhaa Vardhan Reddy',
      jobTitle: 'AI Engineer',
      url: 'https://harshhaareddy.com',
      sameAs: [
        'https://github.com/NotHarshhaa',
        'https://linkedin.com/in/harshhaa-vardhan-reddy',
        'https://t.me/prodevopsguy',
        'https://blog.harshhaareddy.com'
      ],
      email: 'harshhaa03@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hyderabad',
        addressCountry: 'IN'
      },
      knowsAbout: [
        'Generative AI',
        'AI Agents',
        'Multi-Agent Systems',
        'Model Context Protocol',
        'Retrieval-Augmented Generation',
        'LLMOps',
        'MLOps',
        'DevOps',
        'Kubernetes',
        'AWS',
        'Terraform'
      ]
    }
  })
}

export function getWebSiteSchema() {
  return generateStructuredData({
    type: 'WebSite',
    data: {
      name: 'HARSHHAA Portfolio',
      url: 'https://harshhaareddy.com',
      description:
        'AI Engineer building AI agents, MCP platforms, RAG systems and MLOps tooling on cloud-native foundations.',
      publisher: {
        '@type': 'Person',
        name: 'Harshhaa Vardhan Reddy'
      }
    }
  })
}

export function getOrganizationSchema() {
  return generateStructuredData({
    type: 'Organization',
    data: {
      name: 'HARSHHAA Portfolio',
      url: 'https://harshhaareddy.com',
      logo: 'https://harshhaareddy.com/logo.svg',
      sameAs: [
        'https://github.com/NotHarshhaa',
        'https://linkedin.com/in/harshhaa-vardhan-reddy'
      ]
    }
  })
}
