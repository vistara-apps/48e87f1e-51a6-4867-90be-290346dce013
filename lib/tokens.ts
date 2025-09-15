import { base } from 'wagmi/chains'

// USDC on Base mainnet
export const USDC_BASE = {
  address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as const,
  decimals: 6,
  symbol: 'USDC',
  name: 'USD Coin',
  chainId: base.id,
} as const

export const TOKENS = {
  [base.id]: {
    USDC: USDC_BASE,
  },
} as const

export function getTokenByChain(chainId: number) {
  return TOKENS[chainId as keyof typeof TOKENS] || {}
}

