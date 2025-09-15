'use client'

import { useState } from 'react'
import { WalletConnect } from '@/components/WalletConnect'
import { PaymentFlow } from '@/components/PaymentFlow'
import { TransactionStatus } from '@/components/TransactionStatus'
import { useTokenBalance } from '@/hooks/useTokenBalance'
import { formatUSDC } from '@/lib/utils'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { Hash } from 'viem'

export default function TestPage() {
  const { balance, isLoading: balanceLoading, hasBalance } = useTokenBalance()
  const [txHash, setTxHash] = useState<Hash | undefined>()

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                VidoCraft Blitz - Test Suite
              </h1>
              <p className="text-gray-600">
                End-to-End x402 Payment Flow Testing
              </p>
            </div>

            <div className="space-y-8">
              {/* Wallet Connection */}
              <section>
                <h2 className="text-xl font-semibold mb-4">1. Wallet Connection</h2>
                <WalletConnect />
              </section>

              {/* Balance Check */}
              <section>
                <h2 className="text-xl font-semibold mb-4">2. USDC Balance Check</h2>
                {balanceLoading ? (
                  <div className="text-center text-gray-500">
                    Loading balance...
                  </div>
                ) : (
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">USDC Balance on Base</p>
                    <p className={`text-2xl font-bold ${hasBalance ? 'text-green-600' : 'text-red-600'}`}>
                      {formatUSDC(balance)}
                    </p>
                    {!hasBalance && (
                      <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <p className="text-yellow-800 text-sm">
                          ⚠️ You need USDC on Base to test payments. Get some from:
                        </p>
                        <ul className="text-xs text-yellow-700 mt-1">
                          <li>• Coinbase</li>
                          <li>• Uniswap on Base</li>
                          <li>• Base Faucet (if available)</li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* Payment Flow Test */}
              <section>
                <h2 className="text-xl font-semibold mb-4">3. x402 Payment Flow</h2>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-blue-800 text-sm mb-2">
                      This will test the x402 payment flow. The endpoint should return a 402 status
                      requiring payment, which will be automatically handled by the x402 client.
                    </p>
                    <code className="text-xs bg-blue-100 px-2 py-1 rounded">
                      GET https://api.example.com/premium-content
                    </code>
                  </div>

                  <PaymentFlow
                    apiEndpoint="https://api.example.com/premium-content"
                    method="GET"
                  />
                </div>
              </section>

              {/* Transaction Status */}
              {txHash && (
                <section>
                  <h2 className="text-xl font-semibold mb-4">4. Transaction Status</h2>
                  <TransactionStatus txHash={txHash} />
                </section>
              )}

              {/* Test Scenarios */}
              <section>
                <h2 className="text-xl font-semibold mb-4">5. Test Scenarios</h2>
                <div className="grid gap-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-medium mb-2">✅ Success Case</h3>
                    <p className="text-sm text-gray-600">
                      Wallet connected, sufficient USDC balance, valid payment request
                    </p>
                  </div>

                  <div className="p-4 border border-red-200 rounded-lg">
                    <h3 className="font-medium mb-2 text-red-800">❌ Insufficient Funds</h3>
                    <p className="text-sm text-gray-600">
                      Wallet connected but insufficient USDC balance
                    </p>
                  </div>

                  <div className="p-4 border border-yellow-200 rounded-lg">
                    <h3 className="font-medium mb-2 text-yellow-800">⚠️ User Rejection</h3>
                    <p className="text-sm text-gray-600">
                      User rejects the transaction in their wallet
                    </p>
                  </div>

                  <div className="p-4 border border-blue-200 rounded-lg">
                    <h3 className="font-medium mb-2 text-blue-800">🔄 Network Error</h3>
                    <p className="text-sm text-gray-600">
                      Network connectivity issues during payment
                    </p>
                  </div>
                </div>
              </section>

              <div className="text-xs text-gray-500 text-center border-t pt-4">
                VidoCraft Blitz - x402 Payment Integration Test Suite
              </div>
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}

