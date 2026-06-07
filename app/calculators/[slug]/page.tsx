import { calculators } from '../../../data/calculators'
import CalculatorPage from '../../../components/CalculatorPage'

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  return calculators.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props) {
  const calc = calculators.find((c) => c.slug === params.slug)
  if (!calc) return { title: '계산기 - 생활계산소' }
  return { title: calc.seo?.title || `${calc.title} - 생활계산소`, description: calc.seo?.description || calc.description }
}

export default function CalculatorRoute({ params }: Props) {
  const calc = calculators.find((c) => c.slug === params.slug)
  if (!calc) return <div>계산기를 찾을 수 없습니다.</div>

  return <CalculatorPage calculator={calc} />
}
