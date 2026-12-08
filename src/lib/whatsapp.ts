/** Digits only, in international format. Sri Lankan local numbers ("077 340 7052") gain the 94 prefix. */
export const normaliseWhatsAppNumber = (raw: string): string => {
  const digits = raw.replace(/\D/g, '')
  if (digits.startsWith('00')) return digits.slice(2)
  if (digits.startsWith('0')) return `94${digits.slice(1)}`
  return digits
}

export type WhatsAppLinkArgs = {
  branchName?: string
  number: string
  pageUrl?: string
  partNumber?: string
}

/** Click-to-chat link with the enquiry pre-filled, so branch staff see which part and page it came from. */
export const buildWhatsAppLink = ({ branchName, number, pageUrl, partNumber }: WhatsAppLinkArgs): string => {
  const lines = [
    branchName ? `Hello D&D Lanka ${branchName},` : 'Hello D&D Lanka,',
    partNumber ? `I would like price and availability for ${partNumber}.` : 'I have an enquiry.',
  ]
  if (pageUrl) lines.push(pageUrl)
  return `https://wa.me/${normaliseWhatsAppNumber(number)}?text=${encodeURIComponent(lines.join('\n'))}`
}
