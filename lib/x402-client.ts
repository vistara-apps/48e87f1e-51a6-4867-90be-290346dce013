import { createX402AxiosClient } from 'x402-axios'
import { useWalletClient } from 'wagmi'
import { base } from 'wagmi/chains'

// Create x402 client with Base network configuration
export const x402Client = createX402AxiosClient({
  network: 'base',
  chainId: base.id,
})

// Hook to get wallet client for x402 payments
export function useX402WalletClient() {
  const { data: walletClient } = useWalletClient()

  return {
    walletClient,
    isReady: !!walletClient,
  }
}

