'use client'

import { Hash } from 'viem'
import { useTransactionStatus } from '@/hooks/useTransactionStatus'

interface TransactionStatusProps {
  txHash: Hash
}

export function TransactionStatus({ txHash }: TransactionStatusProps) {
  const { status, confirmations } = useTransactionStatus(txHash)

  const getStatusColor = () => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'failed':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'confirmed':
        return '✅'
      case 'failed':
        return '❌'
      case 'pending':
        return '⏳'
      default:
        return '⏳'
    }
  }

  return (
    <div className={`p-4 border rounded-lg ${getStatusColor()}`}>
      <div className="flex items-center gap-2">
        <span className="text-lg">{getStatusIcon()}</span>
        <div>
          <p className="font-medium">
            Transaction {status || 'Unknown'}
          </p>
          {status === 'confirmed' && confirmations > 0 && (
            <p className="text-sm">
              {confirmations} confirmation{confirmations !== 1 ? 's' : ''}
            </p>
          )}
          <p className="text-xs font-mono mt-1">
            {txHash}
          </p>
        </div>
      </div>
    </div>
  )
}

