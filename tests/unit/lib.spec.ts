import { describe, expect, it, vi } from 'vitest'

import { graphConfigFromEnv, graphEmailAdapter } from '@/email/graphAdapter'
import { lexicalToText, wordCount } from '@/lib/lexicalText'
import { assessProductQuality } from '@/lib/productQuality'
import { createRateLimiter } from '@/lib/rateLimit'
import { slugify } from '@/lib/slug'
import { buildWhatsAppLink, normaliseWhatsAppNumber } from '@/lib/whatsapp'

describe('slugify', () => {
  it.each([
    ['6205-2RS', '6205-2rs'],
    ['TC 35x52x7', 'tc-35x52x7'],
    ['TC 35×52×7', 'tc-35x52x7'],
    ['Deep Groove Ball Bearings', 'deep-groove-ball-bearings'],
    ['Pumps & Compressors', 'pumps-and-compressors'],
    ['  O-rings / EPDM  ', 'o-rings-epdm'],
  ])('%s → %s', (input, expected) => expect(slugify(input)).toBe(expected))
})

describe('lexicalToText', () => {
  it('flattens nested text nodes', () => {
    const value = {
      root: {
        children: [
          { children: [{ text: 'Sealed' }, { text: ' ball bearing.' }] },
          { children: [{ text: 'Fits motors.' }] },
        ],
      },
    }
    expect(lexicalToText(value)).toBe('Sealed ball bearing. Fits motors.')
    expect(wordCount(lexicalToText(value))).toBe(5)
  })
  it('handles empty values', () => {
    expect(lexicalToText(null)).toBe('')
    expect(wordCount('')).toBe(0)
  })
})

describe('assessProductQuality', () => {
  const complete = {
    brands: [{}],
    category: 1,
    dimensions: { innerDiameter: 25, outerDiameter: 52, width: 15 },
    images: [1],
    partNumber: '6205-2RS',
    productType: 'bearing',
    specs: [{}, {}, {}],
  }

  it('passes a complete bearing', () => {
    expect(assessProductQuality(complete)).toEqual({ indexable: true, missing: [], score: 100 })
  })
  it('lists what is missing on a bare part', () => {
    const q = assessProductQuality({ partNumber: '6205-2RS', productType: 'bearing' })
    expect(q.indexable).toBe(false)
    expect(q.missing).toEqual([
      'category',
      'at least one brand',
      'description of 40+ words or 3+ specifications',
      'at least one image',
      'dimensions',
    ])
    expect(q.score).toBe(17)
  })
  it('requires all three dimensions for a bearing', () => {
    const q = assessProductQuality({ ...complete, dimensions: { innerDiameter: 25, outerDiameter: 52 } })
    expect(q.missing).toEqual(['dimensions'])
  })
  it('sizes an O-ring by inner diameter and cross-section only', () => {
    const q = assessProductQuality({ ...complete, dimensions: { innerDiameter: 20, width: 3 }, productType: 'o-ring' })
    expect(q.indexable).toBe(true)
  })
  it('does not ask for dimensions on grease', () => {
    expect(assessProductQuality({ ...complete, dimensions: null, productType: 'grease' }).indexable).toBe(true)
  })
  it('accepts a long description instead of specifications', () => {
    const description = { root: { children: [{ text: Array(40).fill('word').join(' ') }] } }
    expect(assessProductQuality({ ...complete, description, specs: [] }).indexable).toBe(true)
  })
})

describe('WhatsApp links', () => {
  it.each([
    ['077 340 7052', '94773407052'],
    ['+94 77 340 7052', '94773407052'],
    ['0094 77 340 7052', '94773407052'],
    ['94773407052', '94773407052'],
  ])('normalises %s', (input, expected) => expect(normaliseWhatsAppNumber(input)).toBe(expected))

  it('pre-fills the part number and page', () => {
    const link = buildWhatsAppLink({
      branchName: 'Kandy',
      number: '077 340 7052',
      pageUrl: 'https://www.dndlanka.com/products/bearings/6205-2rs',
      partNumber: '6205-2RS',
    })
    const url = new URL(link)
    expect(url.origin + url.pathname).toBe('https://wa.me/94773407052')
    expect(url.searchParams.get('text')).toBe(
      'Hello D&D Lanka Kandy,\nI would like price and availability for 6205-2RS.\nhttps://www.dndlanka.com/products/bearings/6205-2rs',
    )
  })
})

describe('createRateLimiter', () => {
  it('blocks after the limit and resets after the window', () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000 })
    expect([allow('a', 0), allow('a', 1), allow('a', 2)]).toEqual([true, true, false])
    expect(allow('b', 2)).toBe(true)
    expect(allow('a', 1001)).toBe(true)
  })
})

describe('graphEmailAdapter', () => {
  const payload = { logger: { warn: vi.fn() } } as never

  it('reads configuration only when all four values are present', () => {
    expect(graphConfigFromEnv({ M365_CLIENT_ID: 'x' } as never)).toBeUndefined()
    expect(
      graphConfigFromEnv({
        M365_CLIENT_ID: 'c',
        M365_CLIENT_SECRET: 's',
        M365_MAILBOX: 'web@example.com',
        M365_TENANT_ID: 't',
      } as never),
    ).toEqual({ clientId: 'c', clientSecret: 's', mailbox: 'web@example.com', tenantId: 't' })
  })

  it('skips sending when Microsoft 365 is not configured', async () => {
    const fetchMock = vi.fn()
    const adapter = graphEmailAdapter(undefined, fetchMock)({ payload })
    expect(await adapter.sendEmail({ subject: 'Hi', to: 'a@example.com' })).toEqual({ skipped: true })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('gets one token and posts the message to the mailbox', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ access_token: 'tok', expires_in: 3600 })))
      .mockResolvedValue(new Response(null, { status: 202 }))
    const adapter = graphEmailAdapter(
      { clientId: 'c', clientSecret: 's', mailbox: 'web@example.com', tenantId: 'tenant' },
      fetchMock,
    )({ payload })

    await adapter.sendEmail({ html: '<p>x</p>', replyTo: 'cust@example.com', subject: 'Enquiry', to: 'sales@example.com' })
    await adapter.sendEmail({ subject: 'Again', text: 'plain', to: 'sales@example.com' })

    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(fetchMock.mock.calls[0][0]).toBe('https://login.microsoftonline.com/tenant/oauth2/v2.0/token')
    const [url, init] = fetchMock.mock.calls[1]
    expect(url).toBe('https://graph.microsoft.com/v1.0/users/web%40example.com/sendMail')
    expect(init.headers.Authorization).toBe('Bearer tok')
    const body = JSON.parse(init.body)
    expect(body.message.subject).toBe('Enquiry')
    expect(body.message.body).toEqual({ content: '<p>x</p>', contentType: 'HTML' })
    expect(body.message.toRecipients).toEqual([{ emailAddress: { address: 'sales@example.com' } }])
    expect(body.message.replyTo).toEqual([{ emailAddress: { address: 'cust@example.com' } }])
    expect(JSON.parse(fetchMock.mock.calls[2][1].body).message.body.contentType).toBe('Text')
  })

  it('throws when Graph rejects the message', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ access_token: 'tok', expires_in: 3600 })))
      .mockResolvedValueOnce(new Response('denied', { status: 403 }))
    const adapter = graphEmailAdapter(
      { clientId: 'c', clientSecret: 's', mailbox: 'web@example.com', tenantId: 'tenant' },
      fetchMock,
    )({ payload })
    await expect(adapter.sendEmail({ subject: 'x', to: 'a@example.com' })).rejects.toThrow(/403/)
  })
})
