export default function SeoContent({ title, method }: { title: string; method?: string }) {
  return (
    <section className="mt-6 bg-white p-4 rounded shadow">
      <h3 className="font-semibold">{title}이란?</h3>
      <p className="text-sm text-gray-700 mt-2">{method || '이 계산기는 입력값을 바탕으로 즉시 결과를 보여주는 클라이언트 기반 계산기입니다.'}</p>
    </section>
  )
}
