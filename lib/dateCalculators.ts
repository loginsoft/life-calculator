export function parseDate(s: string) {
  if (!s) return null
  const d = new Date(s)
  if (isNaN(d.getTime())) return null
  return d
}

export function calcKoreanAndWesternAge(birthStr: string, baseStr?: string) {
  const b = parseDate(birthStr)
  const base = baseStr ? parseDate(baseStr) : new Date()
  if (!b || !base) return { error: '잘못된 날짜' }

  const western = base.getFullYear() - b.getFullYear() - (base < new Date(base.getFullYear(), b.getMonth(), b.getDate()) ? 1 : 0)
  const korean = base.getFullYear() - b.getFullYear() + 1
  const days = Math.floor((+base - +b) / (1000 * 60 * 60 * 24))
  const nextBirthday = new Date(base.getFullYear(), b.getMonth(), b.getDate())
  if (nextBirthday < base) nextBirthday.setFullYear(nextBirthday.getFullYear() + 1)
  const daysToNext = Math.ceil((+nextBirthday - +base) / (1000 * 60 * 60 * 24))

  return { westernAge: western, koreanAge: korean, daysLived: days, daysToNextBirthday: daysToNext }
}

export function calcDDay(startStr: string, targetStr: string) {
  const s = parseDate(startStr) || new Date()
  const t = parseDate(targetStr)
  if (!t) return { error: '목표일을 입력하세요' }
  const diff = Math.ceil((+t - +s) / (1000 * 60 * 60 * 24))
  const sign = diff > 0 ? `D-${diff}` : diff === 0 ? 'D-day' : `D+${Math.abs(diff)}`
  return { diff, sign, weeks: Math.floor(Math.abs(diff) / 7) }
}

export function calcDateDifference(startStr: string, endStr: string, includeStart = false) {
  const s = parseDate(startStr)
  const e = parseDate(endStr)
  if (!s || !e) return { error: '날짜를 확인하세요' }
  let diff = Math.ceil((+e - +s) / (1000 * 60 * 60 * 24))
  if (includeStart) diff += 1
  return { days: diff, weeks: Math.floor(diff / 7), months: Math.floor(diff / 30), years: Math.floor(diff / 365) }
}

export function calcAnniversary(startStr: string, n: number) {
  const s = parseDate(startStr)
  if (!s) return { error: '시작일을 입력하세요' }
  const d = new Date(s)
  d.setDate(d.getDate() + n)
  return { date: d.toISOString().slice(0, 10), daysSince: Math.ceil((+new Date() - +s) / (1000 * 60 * 60 * 24)) }
}
