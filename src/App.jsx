import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Navbar from './components/Navbar.jsx'
import GuideLines from './components/GuideLines.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import BlogPost from './pages/BlogPost.jsx'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative w-full">
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <GuideLines />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
