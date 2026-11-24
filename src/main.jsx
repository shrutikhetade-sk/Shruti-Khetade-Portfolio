import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/dm-sans'
import './styles.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import Parks from './pages/Parks'
import NotFound from './pages/NotFound'
import { initAnalytics } from './analytics'

initAnalytics()

// Preview builds (VITE_PREVIEW=1) use in-memory routing so they work inside a sandboxed frame.
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="work/:slug" element={<CaseStudy />} />
          <Route path="parks" element={<Parks />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  </StrictMode>,
)
