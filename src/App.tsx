import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import WhatWeDo from './pages/WhatWeDo'
import StrategyToDelivery from './pages/StrategyToDelivery'
import ProjectGovernance from './pages/ProjectGovernance'
import PortfolioAndBenefits from './pages/PortfolioAndBenefits'
import ExecutiveCapability from './pages/ExecutiveCapability'
import About from './pages/About'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/strategy-to-delivery" element={<StrategyToDelivery />} />
          <Route path="/project-governance" element={<ProjectGovernance />} />
          <Route path="/portfolio-and-benefits" element={<PortfolioAndBenefits />} />
          <Route path="/executive-capability" element={<ExecutiveCapability />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
