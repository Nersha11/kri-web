import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import Home from './pages/Home'
import SchemesPage from './pages/SchemesPage'
import Login from './pages/Login'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const isLogin = pathname === '/login'

  return (
    <>
      {!isLogin && <Header />}
      <main key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schemes" element={<SchemesPage />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      {!isLogin && <Footer />}
      {!isLogin && <Chatbot />}
    </>
  )
}