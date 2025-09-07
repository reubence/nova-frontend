export async function getSolPrice(): Promise<number> {
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd', {
      // Avoid caching stale price
      cache: 'no-store',
    })
    if (!res.ok) return 0
    const data = await res.json()
    return data?.solana?.usd ?? 0
  } catch {
    return 0
  }
}


