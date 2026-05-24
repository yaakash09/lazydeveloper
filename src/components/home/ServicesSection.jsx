import { useState } from 'react'
import Container from '../common/Container'

// IMAGES
import serviceWeb from '../../assets/service-web.png'
import serviceCloud from '../../assets/service-cloud.png'
import serviceDesign from '../../assets/service-design.png'

const services = [
  {
    title: 'Software Services',

    description:
      'Scalable web applications, SaaS platforms, enterprise systems, and modern mobile applications for businesses.',

    image: serviceWeb,
  },

  {
    title: 'Classes',

    description:
      'Industry-focused training programs with mentorship, practical projects, and modern technologies.',

    image: serviceCloud,
  },

  {
    title: 'Infrastructure',

    description:
      'Cloud infrastructure, DevOps pipelines, scalable hosting, and enterprise deployment architecture.',

    image: serviceDesign,
  },
]

const ServicesSection = () => {
  // middle card active initially
  const [activeCard, setActiveCard] = useState(1)

  return (
    <section className="w-full overflow-hidden bg-[#f5f5f5] py-28 md:py-40">
      <Container>
        {/* SECTION HEADING */}
        <div className="mb-16 flex min-h-[40vh] w-full flex-col items-center justify-center text-center md:mb-28 md:min-h-[50vh]">
          <p className="text-[12px] tracking-[0.32em] text-gray-400 uppercase">
            What We Do
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl leading-[0.95] font-semibold tracking-tight text-[#0f172a] md:text-7xl">
            Solutions designed for modern businesses.
          </h2>

          <p className="mt-10 max-w-3xl text-[20px] leading-[1.9] text-gray-600">
            Scalable software services, modern infrastructure, and
            industry-focused learning solutions built for startups, enterprises,
            and future-ready brands.
          </p>
        </div>
        {/* CARDS */}
        <div className="flex h-auto w-full flex-col items-center gap-8 md:h-[620px] md:flex-row md:items-end md:justify-center md:gap-5">
          {services.map((service, index) => {
            const isActive = activeCard === index

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveCard(index)}
                className={`relative flex w-full cursor-pointer flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'md:flex-[0.7] md:-translate-y-2' : 'md:flex-[0.82]'
                } `}
              >
                {/* IMAGE CARD */}
                <div
                  className={`relative w-full overflow-hidden rounded-[20px] transition-all duration-700 ${
                    isActive ? 'h-[340px]' : 'h-[300px]'
                  } `}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-all duration-700"
                  />
                </div>

                {/* FLOATING TEXT CARD */}
                <div
                  className={`relative z-10 -mt-24 rounded-[18px] bg-[#f8f8f8] shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-700 ${
                    isActive ? 'w-[82%]' : 'w-[86%]'
                  } `}
                >
                  {/* INNER CONTENT */}
                  <div className="flex flex-col items-center px-5 pt-5 pb-5 text-center">
                    <h3
                      className={`leading-none tracking-tight text-[#0f172a] transition-all duration-500 ${
                        isActive
                          ? 'text-[26px] font-semibold'
                          : 'text-[22px] font-medium'
                      } `}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-3 overflow-hidden leading-[1.55] text-gray-600 transition-all duration-500 ${
                        isActive
                          ? 'max-h-[120px] text-[15px] opacity-100'
                          : 'max-h-0 text-[14px] opacity-0'
                      } `}
                    >
                      {service.description}
                    </p>

                    <button
                      className={`mt-4 border-b border-[#0f172a] pb-[1px] text-[14px] font-medium text-[#0f172a] transition-all duration-500 ${
                        isActive
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-3 opacity-0'
                      } `}
                    >
                      Learn More ↗
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default ServicesSection
