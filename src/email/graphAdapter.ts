import type { EmailAdapter, SendEmailOptions } from 'payload'

export type GraphMailConfig = {
  clientId: string
  clientSecret: string
  /** The Microsoft 365 mailbox the site sends as, e.g. web@dndlanka.com. */
  mailbox: string
  tenantId: string
}

type Recipient = { emailAddress: { address: string; name?: string } }

const toRecipients = (value: SendEmailOptions['to']): Recipient[] => {
  if (!value) return []
  const list = Array.isArray(value) ? value : [value]
  return list.flatMap((entry) =>
    typeof entry === 'string'
      ? entry.split(',').map((address) => ({ emailAddress: { address: address.trim() } }))
      : [{ emailAddress: { address: entry.address, name: entry.name } }],
  )
}

export const graphConfigFromEnv = (env: NodeJS.ProcessEnv = process.env): GraphMailConfig | undefined => {
  const { M365_CLIENT_ID, M365_CLIENT_SECRET, M365_MAILBOX, M365_TENANT_ID } = env
  if (!M365_CLIENT_ID || !M365_CLIENT_SECRET || !M365_MAILBOX || !M365_TENANT_ID) return undefined
  return {
    clientId: M365_CLIENT_ID,
    clientSecret: M365_CLIENT_SECRET,
    mailbox: M365_MAILBOX,
    tenantId: M365_TENANT_ID,
  }
}

/**
 * Sends mail through Microsoft Graph with an app-only (client credentials) token.
 * Exchange Online is retiring Basic-auth SMTP, so the site never holds a mailbox
 * password (docs/TECH_RESEARCH.md). Without configuration it logs and skips, so
 * local development and tests need no Microsoft 365 access.
 */
export const graphEmailAdapter =
  (config: GraphMailConfig | undefined, fetchImpl: typeof fetch = fetch): EmailAdapter =>
  ({ payload }) => {
    let cached: { expiresAt: number; token: string } | undefined

    const getToken = async (cfg: GraphMailConfig): Promise<string> => {
      if (cached && cached.expiresAt > Date.now() + 60_000) return cached.token
      const res = await fetchImpl(`https://login.microsoftonline.com/${cfg.tenantId}/oauth2/v2.0/token`, {
        body: new URLSearchParams({
          client_id: cfg.clientId,
          client_secret: cfg.clientSecret,
          grant_type: 'client_credentials',
          scope: 'https://graph.microsoft.com/.default',
        }),
        method: 'POST',
      })
      if (!res.ok) throw new Error(`Microsoft identity platform refused the token request (${res.status})`)
      const json = (await res.json()) as { access_token: string; expires_in: number }
      cached = { expiresAt: Date.now() + json.expires_in * 1000, token: json.access_token }
      return cached.token
    }

    return {
      name: 'microsoft-graph',
      defaultFromAddress: config?.mailbox ?? 'no-reply@localhost',
      defaultFromName: 'D&D Lanka',
      sendEmail: async (message) => {
        if (!config) {
          payload.logger.warn(`Email not sent (Microsoft 365 is not configured): ${String(message.subject)}`)
          return { skipped: true }
        }
        const token = await getToken(config)
        const html = typeof message.html === 'string' ? message.html : undefined
        const replyTo = toRecipients(message.replyTo as SendEmailOptions['to'])
        const res = await fetchImpl(
          `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(config.mailbox)}/sendMail`,
          {
            body: JSON.stringify({
              message: {
                body: { content: html ?? String(message.text ?? ''), contentType: html ? 'HTML' : 'Text' },
                ccRecipients: toRecipients(message.cc),
                replyTo,
                subject: message.subject,
                toRecipients: toRecipients(message.to),
              },
              saveToSentItems: true,
            }),
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            method: 'POST',
          },
        )
        if (!res.ok) throw new Error(`Microsoft Graph sendMail failed (${res.status}): ${await res.text()}`)
        return { skipped: false }
      },
    }
  }
