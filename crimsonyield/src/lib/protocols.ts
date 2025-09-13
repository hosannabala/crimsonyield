/**
 * Mock protocol adapters for Babylon, Lombard, etc.
 * Each adapter exposes basic read operations.
 */

export const getProtocolSummary = async (name: string) => {
  await new Promise(r => setTimeout(r, 300))
  const map:any = {
    'Babylon': { apy: 5.2, tvl: 1_200_000 },
    'Lombard': { apy: 6.1, tvl: 860_000 },
    'Reserve': { apy: 1.1, tvl: 400_000 },
  }
  return map[name] ?? { apy: 0, tvl: 0 }
}