import type { Product } from '../data/products'

function normalize(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function tokenize(str: string): string[] {
  return str
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

/**
 * Checks whether all characters of `needle` appear in `haystack` in order.
 * Returns a compact score (higher = tighter match) or 0 if not a subsequence.
 */
function subsequenceScore(needle: string, haystack: string): number {
  if (!needle || needle.length > haystack.length) return 0
  let ni = 0
  let firstMatch = -1
  let lastMatch = -1
  let consecutiveBonus = 0
  let prevIdx = -2

  for (let hi = 0; hi < haystack.length && ni < needle.length; hi++) {
    if (haystack[hi] === needle[ni]) {
      if (firstMatch === -1) firstMatch = hi
      if (hi === prevIdx + 1) consecutiveBonus += 2.5
      prevIdx = hi
      lastMatch = hi
      ni++
    }
  }

  if (ni !== needle.length) return 0
  const span = Math.max(1, lastMatch - firstMatch + 1)
  const compactness = needle.length / span
  return 18 + compactness * 22 + Math.min(consecutiveBonus, 20)
}

/**
 * Bounded edit distance (Levenshtein) for typo tolerance.
 */
function editDistance(a: string, b: string, maxDist: number): number {
  const al = a.length
  const bl = b.length
  if (Math.abs(al - bl) > maxDist) return maxDist + 1
  if (al === 0) return bl
  if (bl === 0) return al

  let prev = new Array<number>(bl + 1)
  let curr = new Array<number>(bl + 1)
  for (let j = 0; j <= bl; j++) prev[j] = j

  for (let i = 1; i <= al; i++) {
    curr[0] = i
    let rowMin = curr[0]
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
      if (curr[j] < rowMin) rowMin = curr[j]
    }
    if (rowMin > maxDist) return maxDist + 1
    ;[prev, curr] = [curr, prev]
  }
  return prev[bl]
}

interface SearchIndexEntry {
  product: Product
  nameLower: string
  nameNorm: string
  nameTokens: string[]
  metaLower: string
  metaNorm: string
  metaTokens: string[]
}

const indexCache = new WeakMap<Product[], SearchIndexEntry[]>()

function getIndex(products: Product[]): SearchIndexEntry[] {
  const cached = indexCache.get(products)
  if (cached) return cached
  const built = products.map((product) => {
    const meta = [
      product.category,
      product.composition ?? '',
      product.variant ?? '',
      product.description,
    ].join(' ')
    return {
      product,
      nameLower: product.name.toLowerCase(),
      nameNorm: normalize(product.name),
      nameTokens: tokenize(product.name),
      metaLower: meta.toLowerCase(),
      metaNorm: normalize(meta),
      metaTokens: tokenize(meta),
    }
  })
  indexCache.set(products, built)
  return built
}

function scoreToken(token: string, entry: SearchIndexEntry): number {
  const normTok = normalize(token)
  if (!normTok) return 0

  // 1. Exact or prefix match on product name
  if (entry.nameNorm === normTok) return 140
  if (entry.nameLower.startsWith(token) || entry.nameNorm.startsWith(normTok)) return 115
  if (entry.nameTokens.some((t) => t.startsWith(token))) return 100

  // 2. Substring match on product name
  const namePos = entry.nameNorm.indexOf(normTok)
  if (namePos !== -1) return 86 - Math.min(namePos, 15)

  // 3. Exact / prefix / substring match on composition, category, variant
  if (entry.metaTokens.some((t) => t === normTok)) return 82
  if (entry.metaTokens.some((t) => t.startsWith(normTok))) return 74
  if (entry.metaNorm.includes(normTok)) return 60

  // 4. Ordered subsequence match on product name (handles missing letters like "kpn" -> "Kupen", "amclv" -> "Amyclav")
  if (normTok.length >= 2) {
    const subName = subsequenceScore(normTok, entry.nameNorm)
    if (subName > 0) return subName + 12

    // Try subsequence against individual name/composition tokens
    let bestTokenSub = 0
    for (const t of entry.nameTokens) {
      const s = subsequenceScore(normTok, t)
      if (s > bestTokenSub) bestTokenSub = s
    }
    if (bestTokenSub > 0) return bestTokenSub + 10
  }

  // 5. Typo-tolerant edit distance (handles swapped/mistyped letters)
  if (normTok.length >= 3) {
    const maxDist = normTok.length >= 7 ? 2 : 1
    for (const t of entry.nameTokens) {
      if (t.length < 3) continue
      const d = editDistance(normTok, t.slice(0, Math.max(normTok.length, t.length)), maxDist)
      if (d <= maxDist) return 52 - d * 12
      if (t.length > normTok.length) {
        const dp = editDistance(normTok, t.slice(0, normTok.length), maxDist)
        if (dp <= maxDist) return 48 - dp * 12
      }
    }
    for (const t of entry.metaTokens) {
      if (t.length < 4) continue
      const d = editDistance(normTok, t, maxDist)
      if (d <= maxDist) return 38 - d * 10
    }
  }

  // 6. Fallback: ordered subsequence against composition / category metadata (for 3+ letter queries)
  if (normTok.length >= 3) {
    for (const t of entry.metaTokens) {
      if (t.length >= normTok.length && t.length <= normTok.length + 6) {
        const s = subsequenceScore(normTok, t)
        if (s > 0) return s * 0.65
      }
    }
  }

  return 0
}

/**
 * Smart fuzzy + letter-subsequence search over a list of products.
 * Returns matched products ordered from highest relevance to lowest.
 */
export function smartSearchProducts(products: Product[], rawQuery: string): Product[] {
  const trimmed = rawQuery.trim().toLowerCase()
  if (!trimmed) return products

  const tokens = trimmed.split(/\s+/).filter(Boolean)
  const fullNorm = normalize(trimmed)
  const indexed = getIndex(products)
  const scored: { product: Product; score: number }[] = []

  for (const entry of indexed) {
    let total = 0
    let matchedAll = true

    for (const tok of tokens) {
      const s = scoreToken(tok, entry)
      if (s === 0) {
        matchedAll = false
        break
      }
      total += s
    }

    if (!matchedAll && tokens.length > 1) {
      // Allow matching normalized full phrase even if user added extra spaces (e.g. "kupen sb" or "pyzole dsr")
      const phraseScore = scoreToken(fullNorm, entry)
      if (phraseScore > 0) {
        scored.push({ product: entry.product, score: phraseScore })
      }
      continue
    }

    if (matchedAll) {
      // Bonus if the normalized full query matches directly inside the product name
      if (fullNorm.length >= 2 && entry.nameNorm.includes(fullNorm)) {
        total += 25
      }
      scored.push({ product: entry.product, score: total })
    }
  }

  scored.sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
  return scored.map((item) => item.product)
}
