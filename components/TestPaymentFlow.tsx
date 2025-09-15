'use client'

import { useState } from 'react'
import { useWalletClient } from 'wagmi'
import { x402Client } from '@/lib/x402-client'
import { handlePaymentError, isX402Error, getPaymentAmountFromError } from '@/lib/error-handling'
import { formatUSDC } from '@/lib/utils'
import { TransactionStatus } from './TransactionStatus'
import { Hash } from 'viem'

interface TestPaymentFlowProps {
  endpoint: string
  expectedAmount?: string
}

export function TestPaymentFlow({ endpoint, expectedAmount }: TestPaymentFlowProps) {
  const { data: walletClient } = useWalletClient()
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [txHash, setTxHash] = useState<Hash | undefined>()
  const [step, setStep] = useState<'idle' | 'requesting' | 'paying' | 'confirming' | 'complete'>('idle')

  const handleTestPayment = async () => {
    if (!walletClient) {
      setError('Wallet not connected')
      return
    }

    setIsLoading(true)
    setError(null)
    setResult(null)
    setTxHash(undefined)
    setStep('requesting')

    try {
      // Step 1: Make initial request
      const response = await x402Client.request({
        method: 'GET',
        url: endpoint,
        walletClient,
      })

      setStep('complete')
      setResult(response.data)

    } catch (err: any) {
      const paymentError = handlePaymentError(err)

      if (isX402Error(err)) {
        setStep('paying')
        const amount = getPaymentAmountFromError(err)

        if (expectedAmount && amount !== expectedAmount) {
          setError(`Unexpected payment amount: ${formatUSDC(amount || '0')} (expected ${formatUSDC(expectedAmount)})`)
          setStep('idle')
          return
        }

        // The x402 client should handle the payment automatically
        // If we get here, there was an issue with the payment
        setError(`Payment failed: ${paymentError.message}`)
        setStep('idle')
      } else {
        setError(`Request failed: ${paymentError.message}`)
        setStep('idle')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const getStepDescription = () => {
    switch (step) {
      case 'requesting':
        return '📡 Making API request...'
      case 'paying':
        return '💰 Processing payment...'
      case 'confirming':
        return '⏳ Confirming transaction...'
      case 'complete':
        return '✅ Payment successful!'
      default:
        return 'Ready to test'
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          onClick={handleTestPayment}
          disabled={isLoading || !walletClient}
          className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Testing...' : 'Run Payment Test'}
        </button>
        <span className="text-sm text-gray-600">
          {getStepDescription()}
        </span>
      </div>

      {expectedAmount && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800 text-sm">
            Expected payment: {formatUSDC(expectedAmount)}
          </p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-medium">❌ Test Failed</p>
          <p className="text-red-700 text-sm mt-1">{error}</p>
        </div>
      )}

      {result && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium">✅ Test Passed!</p>
          <p className="text-green-700 text-sm mt-1">Successfully received premium content</p>
          <details className="mt-2">
            <summary className="cursor-pointer text-sm text-green-700">View Response</summary>
            <pre className="mt-2 text-xs text-green-600 overflow-auto bg-green-100 p-2 rounded">
              {JSON.stringify(result, null, 2)}
            </pre>
          </details>
        </div>
      )}

      {txHash && (
        <div className="mt-4">
          <TransactionStatus txHash={txHash} />
        </div>
      )}
    </div>
  )
}

