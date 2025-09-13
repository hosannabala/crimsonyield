/**
 * Mock AI logic for optimization.
 * The real implementation should call an LLM or optimization API.
 */

import type { PortfolioItem } from '../types'

export const fetchPortfolioMock = async (): Promise<PortfolioItem[]> => {
  // simulated network delay
  await new Promise(r => setTimeout(r, 700))
  return [
    { id: '1', name: 'sBTC Farm A', protocol: 'Babylon', amount: 12.4, apy: 5.2 },
    { id: '2', name: 'sBTC Pool B', protocol: 'Lombard', amount: 8.1, apy: 6.1 },
  ]
}

export const generateOptimization = async (input: any) => {
  // simple heuristic optimizer: reallocate to highest APY with smoothing
  await new Promise(r => setTimeout(r, 900))
  const recommendations = [
    { protocol: 'Lombard', allocatePercent: 60, reason: 'Higher APY historically' },
    { protocol: 'Babylon', allocatePercent: 35, reason: 'Lower risk bucket' },
    { protocol: 'Reserve', allocatePercent: 5, reason: 'Liquidity reserve' },
  ]
  return { recommendations, meta: { generatedAt: new Date().toISOString() } }
}