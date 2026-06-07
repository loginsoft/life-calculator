const M2_PER_PYUNG = 3.305785

export function calcPyung(value: number, unit: '㎡' | '평' | string) {
  if (!value) return { error: '면적을 입력하세요' }
  if (unit === '평') return { pyung: value, sqm: value * M2_PER_PYUNG }
  return { pyung: value / M2_PER_PYUNG, sqm: value }
}
