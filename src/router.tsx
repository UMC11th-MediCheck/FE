import { createBrowserRouter } from 'react-router'
import AppLayout from '@/components/layout/AppLayout'
import TabLayout from '@/components/layout/TabLayout'
import { PATHS } from '@/constants/paths'
import AnalysesPage from '@/pages/AnalysesPage'
import ConsultationsPage from '@/pages/ConsultationsPage'
import HomePage from '@/pages/HomePage'
import MedicationsPage from '@/pages/MedicationsPage'
import MyPage from '@/pages/MyPage'
import NotFoundPage from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        // 하단 탭이 보이는 화면. 로그인·검색처럼 탭이 없는 화면은 이 바깥에 추가한다.
        element: <TabLayout />,
        children: [
          { path: PATHS.home, element: <HomePage /> },
          { path: PATHS.analyses, element: <AnalysesPage /> },
          { path: PATHS.medications, element: <MedicationsPage /> },
          { path: PATHS.consultations, element: <ConsultationsPage /> },
          { path: PATHS.my, element: <MyPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
