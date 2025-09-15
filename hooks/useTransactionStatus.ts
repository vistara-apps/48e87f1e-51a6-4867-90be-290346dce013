import { useState, useEffect } from 'react'
import { usePublicClient } from 'wagmi'
import { Hash } from 'viem'

export function useTransactionStatus(txHash?: Hash) {
  const publicClient = usePublicClient()
  const [status, setStatus] = useState<'pending' | 'confirmed' | 'failed' | null>(null)
  const [confirmations, setConfirmations] = useState(0)

  useEffect(() => {
    if (!txHash || !publicClient) return

    const checkStatus = async () => {
      try {
        const receipt = await publicClient.getTransactionReceipt({ hash: txHash })

        if (receipt) {
          setStatus(receipt.status === 'success' ? 'confirmed' : 'failed')
          setConfirmations(receipt.confirmations || 0)
        } else {
          setStatus('pending')
        }
      } catch (error) {
        console.error('Error checking transaction status:', error)
        setStatus('failed')
      }
    }

    checkStatus()

    // Poll every 5 seconds if still pending
    if (status === 'pending' || status === null) {
      const interval = setInterval(checkStatus, 5000)
      return () => clearInterval(interval)
    }
  }, [txHash, publicClient, status])

  return { status, confirmations }
}

