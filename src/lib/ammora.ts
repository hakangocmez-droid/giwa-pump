export const GIWA_CHAIN_ID = 91342
export const SDK_VERSION = '0.4.4'

export async function verifyGiwaDeployment() {
  const { giwaSepoliaAutoRouteDeployment } = await import('@ammora-protocol/sdk')
  const deployment = giwaSepoliaAutoRouteDeployment
  if (deployment.chain.id !== GIWA_CHAIN_ID) throw new Error('GIWA Sepolia deployment required')
  return deployment
}

export type TradeSide = 'buy' | 'sell'

export function buildPreview(side: TradeSide, amount: string, symbol: string) {
  return {
    side,
    amount,
    symbol,
    network: 'GIWA Sepolia',
    chainId: GIWA_CHAIN_ID,
    fee: '1.50%',
    status: 'unsigned' as const,
  }
}
