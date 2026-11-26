import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Backdrop } from '@/components/Backdrop'
import { BackToTop } from '@/components/BackToTop'
import { Footer } from '@/components/Contact'
import { Nav } from '@/components/Nav'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import ProjectPage from '@/pages/ProjectPage'
import { ConsentBanner } from '@/components/ConsentBanner'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <BackToTop />
      <ConsentBanner />
    </MotionConfig>
  )
}
