export function formatNumber(n: number) {
  return n.toLocaleString('ko-KR')
}

export function formatCurrency(n: number) {
  return Math.round(n).toLocaleString('ko-KR') + '원'
}
