import { Link } from 'react-router'
import { PATHS } from '@/constants/paths'

export default function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-5 text-center">
      <h1 className="text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <Link
        to={PATHS.home}
        className="flex min-h-14 items-center rounded-xl bg-gray-900 px-8 font-bold text-white"
      >
        홈으로 가기
      </Link>
    </main>
  )
}
