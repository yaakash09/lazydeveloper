import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Services from '../pages/Services'
import Centers from '../pages/Centers'
import About from '../pages/About'
import Events from '../pages/Events'
import Careers from '../pages/Careers'
import Contact from '../pages/Contact'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/centers" element={<Centers />} />
      <Route path="/about" element={<About />} />
      <Route path="/events" element={<Events />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default AppRoutes
