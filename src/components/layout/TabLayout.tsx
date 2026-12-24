import { Outlet } from 'react-router'
import TabBar from '@/components/layout/TabBar'

export default function TabLayout() {
  return (
    <>
      <main className="flex-1 px-5 py-6">
        <Outlet />
      </main>
      <TabBar />
    </>
  )
}
