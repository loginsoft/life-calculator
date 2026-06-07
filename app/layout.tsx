import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: '생활계산소',
  description: '생활계산기 모음 서비스 - 오늘 필요한 계산, 여기서 바로 끝내세요'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="bg-white shadow-sm">
          <div className="container flex items-center justify-between py-4">
            <Link href="/" className="text-xl font-semibold text-navy">생활계산소</Link>
            <nav className="hidden md:flex gap-4 text-sm text-gray-600">
              <Link href="/">홈</Link>
              <Link href="/calculators/age">계산기</Link>
            </nav>
          </div>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="border-t bg-white mt-8">
          <div className="container py-6 text-sm text-gray-600">© 생활계산소</div>
        </footer>
      </body>
    </html>
  )
}
