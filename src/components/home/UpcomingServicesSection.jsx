import Container from '../common/Container'

// IMAGES
import serviceWeb from '../../assets/service-web.png'
import serviceCloud from '../../assets/service-cloud.png'
import serviceDesign from '../../assets/service-design.png'

const upcomingServices = [
  {
    title: 'App Development',
    description:
      'Modern Android, iOS, and cross-platform mobile applications built for performance and scalability.',
    image: serviceWeb,
  },

  {
    title: 'Artificial Intelligence',
    description:
      'AI-powered automation, intelligent systems, chatbots, and next-generation business solutions.',
    image: serviceCloud,
  },

  {
    title: 'VPS Services',
    description:
      'High-performance VPS hosting, cloud deployment, scalable infrastructure, and secure server management.',
    image: serviceDesign,
  },
]

const UpcomingServicesSection = () => {
  return (
    <section className="w-full overflow-hidden bg-[#0b0f19] py-28 md:py-40">
      <Container>
        {/* =========================
            TOP CENTER AREA
        ========================== */}

        <div className="mb-16 flex min-h-[40vh] w-full flex-col items-center justify-center text-center md:mb-28 md:min-h-[50vh]">
          <p className="text-[12px] tracking-[0.32em] text-gray-500 uppercase">
            Future Expansion
          </p>

          <h2 className="mt-4 max-w-4xl text-5xl leading-[0.95] font-semibold tracking-tight text-white md:text-7xl">
            Upcoming Services
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-[18px] leading-[1.9] text-gray-400">
            Expanding our ecosystem with next-generation technologies, cloud
            infrastructure, and modern digital solutions for the future.
          </p>
        </div>

        {/* =========================
            CARDS SECTION
        ========================== */}

        <div className="grid w-full grid-cols-1 justify-items-center gap-10 md:grid-cols-2 lg:grid-cols-3">
          {upcomingServices.map((service, index) => (
            <div key={index} className="relative flex w-full flex-col items-center">
              {/* IMAGE CARD */}

              <div className="relative h-[390px] w-full overflow-hidden rounded-[22px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* TEXT CARD */}

              <div className="relative z-10 -mt-24 w-[84%] rounded-[18px] border border-white/10 bg-[#111827] shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
                <div className="flex flex-col items-center px-6 pt-6 pb-6 text-center">
                  <h3 className="text-[28px] leading-none font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.7] text-gray-400">
                    {service.description}
                  </p>

                  <button className="mt-5 border-b border-white pb-[1px] text-[14px] font-medium text-white transition-all hover:translate-x-1">
                    Coming Soon ↗
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default UpcomingServicesSection
