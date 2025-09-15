export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function formatUSDC(amount: string): string {
  return `${parseFloat(amount).toFixed(2)} USDC`
}

