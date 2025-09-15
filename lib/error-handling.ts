export class PaymentError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: any
  ) {
    super(message)
    this.name = 'PaymentError'
  }
}

export function handlePaymentError(error: any): PaymentError {
  if (error.response?.status === 402) {
    return new PaymentError(
      'Payment required for this request',
      'PAYMENT_REQUIRED',
      error.response.data
    )
  }

  if (error.code === 'USER_REJECTED') {
    return new PaymentError(
      'Transaction was rejected by user',
      'USER_REJECTED',
      error
    )
  }

  if (error.code === 'INSUFFICIENT_FUNDS') {
    return new PaymentError(
      'Insufficient funds for this transaction',
      'INSUFFICIENT_FUNDS',
      error
    )
  }

  if (error.code === 'NETWORK_ERROR') {
    return new PaymentError(
      'Network error occurred during transaction',
      'NETWORK_ERROR',
      error
    )
  }

  return new PaymentError(
    error.message || 'An unexpected error occurred',
    'UNKNOWN_ERROR',
    error
  )
}

export function isX402Error(error: any): boolean {
  return error.response?.status === 402
}

export function getPaymentAmountFromError(error: any): string | null {
  if (isX402Error(error)) {
    return error.response.data?.amount || null
  }
  return null
}

