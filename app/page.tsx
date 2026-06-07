import Link from 'next/link'
import { calculators } from '../data/calculators'

export default function Home() {
  return (
    <div>
      <section className="py-8">
        <h1 className="text-3xl font-bold">오늘 필요한 계산, 여기서 바로 끝내세요</h1>
        <p className="text-gray-600 mt-2">만 나이, 디데이, 월급, 대출, 할인율까지 생활 속 계산기를 한곳에 모았습니다.</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {calculators.map((c) => (
          <Link key={c.slug} href={`/calculators/${c.slug}`} className="block bg-white p-4 rounded shadow">
            <div className="font-semibold">{c.title}</div>
            <div className="text-sm text-gray-600 mt-1">{c.description}</div>
          </Link>
        ))}
      </section>
    </div>
  )
}
