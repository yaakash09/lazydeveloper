import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { NavLink } from 'react-router-dom'

import serviceWeb from '../../assets/service-web.png'
import serviceCloud from '../../assets/service-cloud.png'
import serviceDesign from '../../assets/service-design.png'

const services = [
  {
    title: 'Web Development',
    description:
      'LazyDeveloper adapts best-in-class modern frameworks for your business, ensuring scalable and high-performance web applications tailored to your specific goals and enterprise needs.',
    image: serviceWeb,
    link: '/contact',
  },
  {
    title: 'Cloud & DevOps',
    description:
      'LazyDeveloper Cloud is a set of services, solutions, and platforms that acts as a force multiplier for cloud-powered enterprise transformation.',
    image: serviceCloud,
    link: '/contact',
  },
  {
    title: 'UI/UX Design',
    description:
      'LazyDeveloper Design empowers businesses with the superpower of creativity to craft memorable digital experiences, increase engagement, and drive growth.',
    image: serviceDesign,
    link: '/contact',
  },
]

const ServiceCards = () => {
  const [activeIndex, setActiveIndex] = useState(1)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="services-grid"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseLeave={() => setActiveIndex(1)}
    >
      {services.map((service, index) => {
        const isActive = activeIndex === index

        return (
          <div
            key={service.title}
            className={`service-card ${isActive ? 'service-card--active' : ''}`}
            onMouseEnter={() => setActiveIndex(index)}
          >
            {/* Image */}
            <div className="service-card__image-wrap">
              <img
                src={service.image}
                alt={service.title}
                className="service-card__image"
              />
              {/* Overlay gradient at bottom */}
              <div className="service-card__overlay" />
            </div>

            {/* Text card overlapping bottom of image */}
            <div className="service-card__body">
              <h3 className="service-card__title">{service.title}</h3>

              <div className="service-card__details">
                <p className="service-card__desc">{service.description}</p>
                <NavLink to={service.link} className="service-card__link">
                  Learn More
                  <span className="service-card__arrow">↗</span>
                </NavLink>
              </div>
            </div>
          </div>
        )
      })}
    </motion.div>
  )
}

export default ServiceCards
