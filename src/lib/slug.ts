/**
 * URL slugs. Part designations keep their digits and separators readable:
 * "6205-2RS" → "6205-2rs", "TC 35x52x7" → "tc-35x52x7", "TC 35×52×7" → "tc-35x52x7".
 */
export const slugify = (input: string): string =>
  input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[×✕*]/g, 'x')
    .replace(/&/g, ' and ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
