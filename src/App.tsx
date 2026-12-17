import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Home from './pages/Home'
import Methodology from './pages/Methodology'
import NotFound from './pages/NotFound'
import ProviderDetail from './pages/ProviderDetail'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="methodology" element={<Methodology />} />
        <Route path="about" element={<About />} />
        <Route path="providers/:slug" element={<ProviderDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
