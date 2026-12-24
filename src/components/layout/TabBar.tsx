import { NavLink } from 'react-router'
import { PATHS } from '@/constants/paths'

const TABS = [
  { to: PATHS.home, label: '홈' },
  { to: PATHS.analyses, label: '분석 기록' },
  { to: PATHS.medications, label: '내 약장' },
  { to: PATHS.consultations, label: '상담' },
  { to: PATHS.my, label: '마이' },
]

// TODO: 디자인 확정 후 탭 아이콘 추가
export default function TabBar() {
  return (
    <nav
      aria-label="주요 메뉴"
      className="sticky bottom-0 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5">
        {TABS.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === PATHS.home}
              className="flex min-h-16 items-center justify-center text-base text-gray-600 aria-[current=page]:font-bold aria-[current=page]:text-gray-900"
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
