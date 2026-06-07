export function calcSimpleLoan(amount: number, annualRate: number, years: number) {
  const months = years * 12
  const monthlyInterest = (annualRate / 100) / 12
  const monthlyInterestOnly = amount * monthlyInterest
  const totalInterest = monthlyInterestOnly * months
  return { monthlyInterest: monthlyInterestOnly, totalInterest, totalRepay: amount + totalInterest }
}

export function calcEqualPayment(amount: number, annualRate: number, years: number) {
  const n = years * 12
  const r = (annualRate / 100) / 12
  if (r === 0) return { monthly: amount / n, total: amount }
  const monthly = amount * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1)
  const total = monthly * n
  return { monthly, totalInterest: total - amount, total }
}
