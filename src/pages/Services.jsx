import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import ServiceCards from '../components/home/ServiceCards'
import Container from '../components/common/Container'

const Services = () => {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-40px' })

  return (
    <MainLayout>
      {/* Hero heading */}
      <section className="services-hero">
        <Container className="flex flex-col items-center text-center">
          <motion.div
            ref={headingRef}
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 40 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="services-hero__label">What We Do</p>
            <h1 className="services-hero__title">Our Services</h1>
            <p className="services-hero__subtitle">
              End-to-end digital craftsmanship to accelerate your business.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Cards grid */}
      <section className="services-grid-section">
        <Container>
          <ServiceCards />
        </Container>
      </section>
    </MainLayout>
  )
}

export default Services
