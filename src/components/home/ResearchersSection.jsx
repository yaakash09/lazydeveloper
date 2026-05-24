import { motion } from 'framer-motion'

import Container from '../common/Container'

// IMAGES
import serviceWeb from '../../assets/service-web.png'
import serviceCloud from '../../assets/service-cloud.png'
import serviceDesign from '../../assets/service-design.png'

const researchCards = [
  {
    title: 'AI Research',

    description:
      'Exploring next-generation artificial intelligence systems, intelligent automation, and neural architectures for future-ready ecosystems.',

    image: serviceWeb,

    width: 'large',
  },

  {
    title: 'Cloud Systems',

    description:
      'Building scalable cloud infrastructure, distributed systems, and enterprise deployment architecture.',

    image: serviceCloud,

    width: 'medium',
  },

  {
    title: 'Human Experience',

    description:
      'Designing immersive digital experiences focused on usability, accessibility, and modern interfaces.',

    image: serviceDesign,

    width: 'medium',
  },

  {
    title: 'Future Interfaces',

    description:
      'Creating advanced interactive systems and intelligent UI frameworks for modern platforms.',

    image: serviceWeb,

    width: 'large',
  },
]

const ResearchersSection = () => {
  return (
    <section className="w-full overflow-hidden bg-[#f7f7f5] py-28 md:py-40">
      <Container>
        {/* =========================
            PERFECT CENTER HERO
        ========================== */}
        <div className="mb-16 flex min-h-[40vh] w-full flex-col items-center justify-center text-center md:mb-28 md:min-h-[50vh]">
          <p className="text-[12px] tracking-[0.32em] text-gray-400 uppercase">
            Research & Innovation
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl leading-[0.95] font-semibold tracking-tight text-[#0f172a] md:text-7xl">
            Research-driven innovation for the future.
          </h2>

          <p className="mx-auto mt-10 max-w-3xl text-[20px] leading-[1.9] text-gray-600">
            Combining advanced technologies, intelligent systems, and modern
            design principles to build future-ready digital ecosystems.
          </p>
        </div>


        {/* =========================
            BRICK STYLE CARDS
        ========================== */}

        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12">
          {researchCards.map((card, index) => {
            const widthClasses = {
              large: 'lg:col-span-7',

              medium: 'lg:col-span-5',
            }

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                viewport={{
                  once: true,
                }}
                className={`group relative flex flex-col overflow-hidden rounded-[32px] border border-black/5 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.05)] md:flex-row ${widthClasses[card.width]} `}
              >
                {/* =========================
                    LEFT IMAGE
                ========================== */}

                <div className="relative h-[320px] overflow-hidden md:w-[45%]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                </div>

                {/* =========================
                    RIGHT TEXT
                ========================== */}

                <div className="flex flex-1 flex-col items-center justify-center px-8 py-10 text-center">
                  <div className="inline-block w-fit rounded-full bg-[#f3f4f6] px-3 py-1 text-[12px] font-medium text-gray-500">
                    Research
                  </div>

                  <h3 className="mt-6 text-[36px] leading-none font-semibold tracking-tight text-[#0f172a]">
                    {card.title}
                  </h3>

                  <p className="mt-6 text-[16px] leading-[1.9] text-gray-600">
                    {card.description}
                  </p>

                  <button className="mt-7 w-fit border-b border-[#0f172a] pb-[1px] text-[15px] font-medium text-[#0f172a] transition-all hover:translate-x-1">
                    Explore Research ↗
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default ResearchersSection
