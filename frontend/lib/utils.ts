export function formatAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`
}

export function formatCurrency(value: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function formatPercentage(value: number): string {
  return `${(value >= 0 ? '+' : '')}${value.toFixed(2)}%`
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function calculateGasPrice(value: number, complexity: number = 1): number {
  // GFP calculation: Base fee + (value * 0.001) + (complexity * 0.005)
  const baseFee = 0.005 // 0.005 LNC base fee
  const valueFee = value * 0.001 // 0.1% of value
  const complexityFee = complexity * 0.005 // 0.005 LNC per complexity unit
  return baseFee + valueFee + complexityFee
}

export function generateVNTName(address: string, tag: string = ''): string {
  if (tag) return tag
  return `VNT-${address.slice(2, 8)}`
}
