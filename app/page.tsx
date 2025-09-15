'use client'

import { WalletConnect } from '@/components/WalletConnect'
import { PaymentFlow } from '@/components/PaymentFlow'
import { useTokenBalance } from '@/hooks/useTokenBalance'
import { formatUSDC } from '@/lib/utils'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export default function Home() {
  const { balance, isLoading: balanceLoading, hasBalance } = useTokenBalance()

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                VidoCraft Blitz
              </h1>
              <p className="text-gray-600">
                x402 Payment Flow Demo
              </p>
            </div>

            <div className="space-y-6">
              <WalletConnect />

              {balanceLoading ? (
                <div className="text-center text-gray-500">
                  Loading balance...
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-sm text-gray-600">USDC Balance on Base</p>
                  <p className={`text-lg font-semibold ${hasBalance ? 'text-green-600' : 'text-red-600'}`}>
                    {formatUSDC(balance)}
                  </p>
                  {!hasBalance && (
                    <p className="text-xs text-red-500 mt-1">
                      You need USDC to make payments
                    </p>
                  )}
                </div>
              )}

              <div className="border-t pt-6">
                <h2 className="text-lg font-semibold mb-4">Test Payment Flow</h2>
                <PaymentFlow
                  apiEndpoint="https://api.example.com/premium-content"
                  method="GET"
                />
              </div>

              <div className="text-xs text-gray-500 text-center">
                This demo shows x402 payment integration with wagmi useWalletClient
              </div>
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}

