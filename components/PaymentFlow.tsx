'use client'

import { useState } from 'react'
import { useWalletClient } from 'wagmi'
import { x402Client } from '@/lib/x402-client'
import { formatUSDC } from '@/lib/utils'

interface PaymentFlowProps {
  apiEndpoint: string
  method?: 'GET' | 'POST'
  body?: any
}

export function PaymentFlow({ apiEndpoint, method = 'GET', body }: PaymentFlowProps) {
  const { data: walletClient } = useWalletClient()
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [paymentAmount, setPaymentAmount] = useState<string | null>(null)

  const handlePayment = async () => {
    if (!walletClient) {
      setError('Wallet not connected')
      return
    }

    setIsLoading(true)
    setError(null)
    setPaymentAmount(null)

    try {
      // Make the request with x402 client
      const response = await x402Client.request({
        method,
        url: apiEndpoint,
        data: body,
        walletClient,
      })

      setResult(response.data)
    } catch (err: any) {
      // Handle x402 payment required error
      if (err.response?.status === 402) {
        const paymentInfo = err.response.data
        setPaymentAmount(paymentInfo.amount)
        setError(`Payment required: ${formatUSDC(paymentInfo.amount)}`)
      } else {
        setError(err.message || 'Payment failed')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <button
        onClick={handlePayment}
        disabled={isLoading || !walletClient}
        className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Processing Payment...' : 'Make Payment Request'}
      </button>

      {paymentAmount && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800">
            💰 Payment Required: {formatUSDC(paymentAmount)}
          </p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">❌ Error: {error}</p>
        </div>
      )}

      {result && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800">✅ Success!</p>
          <pre className="mt-2 text-sm text-green-700 overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

