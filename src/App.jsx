import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Navbar from './components/Navbar.jsx'
import StaticGradient from './components/StaticGradient.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import BlogPost from './pages/BlogPost.jsx'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative w-full">
          <StaticGradient
            className="pointer-events-none dark:hidden"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: -1,
              width: '100%',
              height: '100dvh',
              aspectRatio: 'auto',
            }}
          />
          <ScrollToTop />
          <Navbar />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-64 bg-gradient-to-t from-[#FFF9F6] from-[12%] via-[#FFF9F6]/55 via-[48%] to-transparent dark:from-[#0e0f10] dark:via-[#0e0f10]/60"
          />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
