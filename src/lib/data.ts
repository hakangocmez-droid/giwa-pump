const DATA_API = 'https://ammora-giwa-sepolia-data.fly.dev'

export type LiveMarket = { tokenAddress?: string; token?: string; symbol?: string; name?: string; price?: string | number; volume24h?: string | number; volume_24h?: string | number; change24h?: string | number }

export async function getLiveMarkets(): Promise<LiveMarket[]> {
  const { AmmoraTokenMarketClient } = await import('@ammora-protocol/sdk')
  const client = new AmmoraTokenMarketClient(DATA_API)
  const result = await client.getMarketTokens({ chainId: 91342n, sort: 'volume_24h', limit: 20 }) as { items?: LiveMarket[]; tokens?: LiveMarket[] }
  return result.items ?? result.tokens ?? []
}

export type LaunchRecord = { name: string; symbol: string; metadataURI: string; txHash: string; tokenAddress?: string; createdAt: string }

export function readLaunches(): LaunchRecord[] {
  try { return JSON.parse(localStorage.getItem('giwa-pump-launches') ?? '[]') as LaunchRecord[] } catch { return [] }
}

export function saveLaunch(record: LaunchRecord) {
  localStorage.setItem('giwa-pump-launches', JSON.stringify([record, ...readLaunches()]))
}
