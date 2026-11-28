import { type ContactEmailTemplateProps } from '@/types'

export function ContactEmailTemplate({
  firstName,
  lastName,
  email,
  message
}: ContactEmailTemplateProps) {
  const fullName = [firstName, lastName].filter(Boolean).join(' ')

  return (
    <div
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        backgroundColor: '#f8fafc',
        padding: '24px',
        color: '#0f172a'
      }}
    >
      <div
        style={{
          maxWidth: '600px',
          margin: '0 auto',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            color: '#f8fafc',
            padding: '16px 24px',
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          Portfolio | HARSHHAA
        </div>
        <div style={{ padding: '24px' }}>
          <p
            style={{
              margin: '0 0 4px 0',
              fontSize: '18px',
              fontWeight: 600,
              color: '#0f172a'
            }}
          >
            {fullName}
          </p>
          <p
            style={{
              margin: '0 0 20px 0',
              fontSize: '14px',
              color: '#475569'
            }}
          >
            {email}
          </p>
          <div
            style={{
              borderTop: '1px solid #e2e8f0',
              paddingTop: '16px',
              fontSize: '15px',
              lineHeight: 1.6,
              color: '#1e293b',
              whiteSpace: 'pre-wrap'
            }}
          >
            {message}
          </div>
        </div>
      </div>
    </div>
  )
}
