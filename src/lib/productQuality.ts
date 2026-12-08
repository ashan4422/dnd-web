import { lexicalToText, wordCount } from './lexicalText'

/** Product types whose identity is their size, so d/D/B must be present before indexing. */
export const DIMENSIONED_TYPES = ['bearing', 'oil-seal', 'hydraulic-seal', 'o-ring'] as const

export const MIN_DESCRIPTION_WORDS = 40
export const MIN_SPEC_ROWS = 3

export type QualityInput = {
  brands?: unknown[] | null
  category?: unknown
  description?: unknown
  dimensions?: { innerDiameter?: null | number; outerDiameter?: null | number; width?: null | number } | null
  images?: unknown[] | null
  partNumber?: null | string
  productType?: null | string
  specs?: unknown[] | null
}

export type Quality = { indexable: boolean; missing: string[]; score: number }

/**
 * The SEO quality gate (docs/SEO_STRATEGY.md §8). A part page is only offered to
 * search engines once it carries enough real data to not be thin content.
 */
export const assessProductQuality = (doc: QualityInput): Quality => {
  const checks: [label: string, pass: boolean][] = [
    ['part number', Boolean(doc.partNumber?.trim())],
    ['category', Boolean(doc.category)],
    ['at least one brand', (doc.brands?.length ?? 0) > 0],
    [
      `description of ${MIN_DESCRIPTION_WORDS}+ words or ${MIN_SPEC_ROWS}+ specifications`,
      wordCount(lexicalToText(doc.description)) >= MIN_DESCRIPTION_WORDS ||
        (doc.specs?.length ?? 0) >= MIN_SPEC_ROWS,
    ],
    ['at least one image', (doc.images?.length ?? 0) > 0],
  ]

  if ((DIMENSIONED_TYPES as readonly string[]).includes(doc.productType ?? '')) {
    const d = doc.dimensions
    // An O-ring is sized by inner diameter and cross-section, stored as width.
    const complete =
      doc.productType === 'o-ring'
        ? d?.innerDiameter != null && d?.width != null
        : d?.innerDiameter != null && d?.outerDiameter != null && d?.width != null
    checks.push(['dimensions', complete])
  }

  const missing = checks.filter(([, pass]) => !pass).map(([label]) => label)
  return {
    indexable: missing.length === 0,
    missing,
    score: Math.round(((checks.length - missing.length) / checks.length) * 100),
  }
}
