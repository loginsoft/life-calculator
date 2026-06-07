export function calcPercentage(a: number, b: number) {
  if (b === 0) return { error: '0으로 나눌 수 없습니다' }
  return { result: (a / b) * 100 }
}

export function calcDiscountRate(price: number, sale: number) {
  if (price === 0) return { error: '정가를 입력하세요' }
  const discount = ((price - sale) / price) * 100
  return { discountRate: discount, discountAmount: price - sale }
}

export function calcDiscountPrice(price: number, rate: number) {
  const final = price * (1 - rate / 100)
  return { finalPrice: final }
}

export function calcBuyOneGetOne(price: number, buy: number, free: number) {
  const totalQty = buy + free
  const totalPaid = price * buy
  const perUnit = totalPaid / totalQty
  const discount = (1 - perUnit / price) * 100
  return { perUnit, discountRate: discount, saved: price * free }
}

export function calcVAT(amount: number, mode: 'exclusive' | 'inclusive' | string) {
  if (mode === 'inclusive') {
    const supply = amount / 1.1
    const vat = amount - supply
    return { supply: supply, vat, total: amount }
  }
  const vat = amount * 0.1
  return { supply: amount, vat, total: amount * 1.1 }
}
