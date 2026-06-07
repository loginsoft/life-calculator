export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mt-6 bg-white p-4 rounded shadow">
      <h3 className="font-semibold">자주 묻는 질문</h3>
      <div className="mt-3 space-y-3">
        {items.map((it, idx) => (
          <div key={idx}>
            <div className="text-sm font-medium">Q. {it.q}</div>
            <div className="text-sm text-gray-700">A. {it.a}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
