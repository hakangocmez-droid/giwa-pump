export const GIWA_CHAIN_ID = 91342
export const SDK_VERSION = '0.4.4'

export async function verifyGiwaDeployment() {
  const { giwaSepoliaAutoRouteDeployment } = await import('@ammora-protocol/sdk')
  const deployment = giwaSepoliaAutoRouteDeployment
  if (deployment.chain.id !== GIWA_CHAIN_ID) throw new Error('GIWA Sepolia deployment required')
  return deployment
}

export async function prepareLaunchPlan(parameters: { name: string; symbol: string; metadataURI: string; creator: `0x${string}` }) {
  const [{ buildCreateALCSegmentedV3LaunchWithTokenConfig, giwaSepoliaAutoRouteDeployment }, { createPublicClient, http }] = await Promise.all([
    import('@ammora-protocol/sdk'),
    import('viem'),
  ])
  const deployment = giwaSepoliaAutoRouteDeployment
  const chain = { id: GIWA_CHAIN_ID, name: 'GIWA Sepolia', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, rpcUrls: { default: { http: [deployment.chain.rpcUrls[0]] } } } as const
  const publicClient = createPublicClient({ chain, transport: http(deployment.chain.rpcUrls[0]) })
  const registry = deployment.contracts.launch.configRegistry
  const registryAbi = [{ type: 'function', name: 'nextConfigId', stateMutability: 'view', inputs: [], outputs: [{ type: 'uint256' }] }, { type: 'function', name: 'enabled', stateMutability: 'view', inputs: [{ name: 'id', type: 'uint256' }], outputs: [{ type: 'bool' }] }, { type: 'function', name: 'get', stateMutability: 'view', inputs: [{ name: 'id', type: 'uint256' }], outputs: [{ type: 'tuple', components: [{ name: 'quoteToken', type: 'address' }, { name: 'partnerRecipient', type: 'address' }, { name: 'poolCreationFee', type: 'uint256' }, { name: 'totalSupply', type: 'uint256' }, { name: 'tokenDecimals', type: 'uint8' }] }] }] as const
  const next = await publicClient.readContract({ address: registry, abi: registryAbi, functionName: 'nextConfigId' })
  let selected: { configId: bigint; poolCreationFee: bigint; tokenDecimals: number } | undefined
  for (let id = 1n; id < next; id++) {
    if (!(await publicClient.readContract({ address: registry, abi: registryAbi, functionName: 'enabled', args: [id] }))) continue
    const config = await publicClient.readContract({ address: registry, abi: registryAbi, functionName: 'get', args: [id] })
    selected = { configId: id, poolCreationFee: config.poolCreationFee, tokenDecimals: config.tokenDecimals }
    break
  }
  if (!selected) throw new Error('GIWA üzerinde aktif launch config bulunamadı.')
  const transaction = buildCreateALCSegmentedV3LaunchWithTokenConfig(parameters.name, parameters.symbol, parameters.metadataURI, parameters.metadataURI, selected.configId, selected.tokenDecimals, selected.poolCreationFee)
  return { ...selected, factory: deployment.contracts.launch.factory, transaction }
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
