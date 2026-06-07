"use client"
import React, { useState } from 'react'
import { Calculator, calculators } from '../data/calculators'
import Link from 'next/link'
import { formatNumber, formatCurrency } from '../lib/formatters'
import * as dateLib from '../lib/dateCalculators'
import * as pct from '../lib/percentageCalculators'
import * as re from '../lib/realEstateCalculators'
import * as loan from '../lib/loanCalculators'
import SeoContent from './SeoContent'
import FAQ from './FAQ'

export default function CalculatorPage({ calculator }: { calculator: Calculator }) {
  const [inputs, setInputs] = useState<Record<string, string>>({})
  const [result, setResult] = useState<any>(null)
  const [lastText, setLastText] = useState<string>('')

  function onChange(key: string, value: string) {
    setInputs((s) => ({ ...s, [key]: value }))
  }

  function run() {
    try {
      const s = calculator.slug
      let r: any = null
      if (s === 'age') r = dateLib.calcKoreanAndWesternAge(inputs['birth'] || '')
      else if (s === 'd-day') r = dateLib.calcDDay(inputs['start'] || '', inputs['target'] || '')
      else if (s === 'date-difference') r = dateLib.calcDateDifference(inputs['start'] || '', inputs['end'] || '', true)
      else if (s === 'anniversary') r = dateLib.calcAnniversary(inputs['start'] || '', Number(inputs['n'] || 100))
      else if (s === 'percentage') r = pct.calcPercentage(Number(inputs['a'] || 0), Number(inputs['b'] || 0))
      else if (s === 'discount-rate') r = pct.calcDiscountRate(Number(inputs['price'] || 0), Number(inputs['sale'] || 0))
      else if (s === 'discount-price') r = pct.calcDiscountPrice(Number(inputs['price'] || 0), Number(inputs['rate'] || 0))
      else if (s === 'pyung') r = re.calcPyung(Number(inputs['area'] || 0), inputs['unit'] || '㎡')
      else if (s === 'square-meter-to-pyung') r = re.calcPyung(Number(inputs['area'] || 0), '㎡')
      else if (s === 'vat') r = pct.calcVAT(Number(inputs['amount'] || 0), inputs['mode'] || 'exclusive')
      else if (s === 'buy-one-get-one') r = pct.calcBuyOneGetOne(Number(inputs['price'] || 0), Number(inputs['buy'] || 1), Number(inputs['free'] || 1))
      else if (s === 'hourly-wage') {
        const wage = Number(inputs['wage'] || 0)
        const hours = Number(inputs['hours'] || 0)
        const days = Number(inputs['days'] || 0)
        r = { monthly: wage * hours * days * 4 }
      } else if (s === 'loan-interest') r = loan.calcSimpleLoan(Number(inputs['amount'] || 0), Number(inputs['rate'] || 0), Number(inputs['years'] || 1))
      else r = { message: '해당 계산기는 아직 구현되지 않았습니다.' }

      setResult(r)
      setLastText(JSON.stringify(r, null, 2))
    } catch (e) {
      setResult({ error: (e as Error).message })
      setLastText(JSON.stringify({ error: (e as Error).message }, null, 2))
    }
  }

  async function copyResult() {
    try {
      if (!lastText) return
      await navigator.clipboard.writeText(lastText)
      alert('결과가 복사되었습니다.')
    } catch (e) {
      alert('복사에 실패했습니다.')
    }
  }

  async function shareResult() {
    try {
      if ((navigator as any).share) {
        await (navigator as any).share({ title: calculator.title, text: lastText })
      } else {
        await navigator.clipboard.writeText(lastText)
        alert('공유를 지원하지 않는 환경입니다. 결과를 클립보드에 복사했습니다.')
      }
    } catch (e) {
      alert('공유에 실패했습니다.')
    }
  }

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl font-bold">{calculator.title}</h1>
        <p className="text-gray-600 mt-1">{calculator.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          {calculator.inputs?.map((inp) => (
            <div key={inp.key} className="mb-3">
              <label className="block text-sm text-gray-700 mb-1">{inp.label}</label>
              <input
                className="w-full border rounded p-2"
                value={inputs[inp.key] || ''}
                onChange={(e) => onChange(inp.key, e.target.value)}
                placeholder={inp.placeholder || ''}
              />
            </div>
          ))}

          <button className="bg-primary text-white px-4 py-2 rounded" onClick={run}>계산하기</button>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">결과</h2>
            <div className="flex gap-2">
              <button onClick={copyResult} className="text-sm px-2 py-1 border rounded">결과 복사</button>
              <button onClick={shareResult} className="text-sm px-2 py-1 bg-gray-100 rounded">공유하기</button>
            </div>
          </div>

          <div className="mt-3">
            {result ? (
              <div>
                {/* Primary summary box */}
                <div className="bg-blue-50 p-4 rounded mb-3">
                  <div className="text-xs text-gray-600">요약</div>
                  <div className="text-2xl font-bold mt-1">
                    {result.westernAge !== undefined && `${result.westernAge}세`}
                    {result.koreanAge !== undefined && ` ${result.koreanAge}세(한국식)`}
                    {result.monthly !== undefined && `${formatCurrency(result.monthly)}/월`}
                    {result.finalPrice !== undefined && `${formatCurrency(result.finalPrice)}`}
                    {result.perUnit !== undefined && `${formatCurrency(result.perUnit)} / 개`}
                    {!result.westernAge && !result.monthly && !result.finalPrice && !result.perUnit && (
                      <span className="text-sm text-gray-700">기본 결과가 생성되었습니다.</span>
                    )}
                  </div>
                </div>

                <pre className="whitespace-pre-wrap text-sm text-gray-700">{JSON.stringify(result, null, 2)}</pre>
              </div>
            ) : (
              <div className="text-gray-500">입력 후 계산하기를 눌러 결과를 확인하세요.</div>
            )}
          </div>
        </div>
      </div>

      <SeoContent title={calculator.title} method={calculator.seo?.method} />

      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <FAQ items={calculator.faq && calculator.faq.length ? calculator.faq : [
            { q: '이 계산기는 정확한가요?', a: '본 계산기는 참고용입니다. 실제 기준과 차이가 있을 수 있습니다.' },
            { q: '결과를 저장할 수 있나요?', a: 'MVP에서는 저장 기능이 제공되지 않습니다.' }
          ]} />
        </div>
        <div>
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">관련 계산기</h4>
            <ul className="mt-2 text-sm text-gray-700 space-y-1">
              {((calculator.related && calculator.related.length) ? calculator.related : calculators.filter(c=>c.category===calculator.category && c.slug!==calculator.slug).slice(0,3).map(c=>c.slug)).map((r) => {
                const target = calculators.find(c=>c.slug===r)
                if (!target) return <li key={r}>• {r}</li>
                return (
                  <li key={r}>• <Link href={`/calculators/${r}`} className="text-blue-600">{target.title}</Link></li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
