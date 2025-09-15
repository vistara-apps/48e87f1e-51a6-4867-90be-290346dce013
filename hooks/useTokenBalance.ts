import { useAccount, useReadContract } from 'wagmi'
import { USDC_BASE } from '@/lib/tokens'
import { formatUnits } from 'viem'

// ERC20 ABI for balanceOf function
const ERC20_ABI = [
  {
    inputs: [{ name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const

export function useTokenBalance() {
  const { address } = useAccount()

  const { data: balance, isLoading, error } = useReadContract({
    address: USDC_BASE.address,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  })

  const formattedBalance = balance
    ? formatUnits(balance, USDC_BASE.decimals)
    : '0'

  return {
    balance: formattedBalance,
    rawBalance: balance,
    isLoading,
    error,
    hasBalance: parseFloat(formattedBalance) > 0,
  }
}

