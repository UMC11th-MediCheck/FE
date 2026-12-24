import { Outlet } from 'react-router'

/** 모바일 기준 화면을 넓은 화면에서도 가운데 한 열로 보여준다. */
export default function AppLayout() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col bg-white">
      <Outlet />
    </div>
  )
}
