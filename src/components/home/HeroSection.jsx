import { motion } from 'framer-motion'
import Container from '../common/Container'
import { useEffect, useState } from 'react'

// BACKGROUND IMAGES
import bg1 from '../../assets/service-web.png'
import bg2 from '../../assets/service-cloud.png'
import bg3 from '../../assets/service-design.png'

const backgroundImages = [bg1, bg2, bg3]

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === backgroundImages.length - 1 ? 0 : prev + 1,
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#f5f5f5]">
      {/* BACKGROUND IMAGES */}
      <div className="absolute inset-0 overflow-hidden">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ${
              currentImage === index ? 'opacity-100' : 'opacity-0'
            } `}
          >
            <img
              src={image}
              alt="Background"
              className="h-full w-full scale-110 object-cover opacity-60 blur-[1px]"
            />
          </div>
        ))}
      </div>

      {/* DARK SOFT OVERLAY */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]" />

      {/* CENTER GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-3xl" />

      {/* CONTENT */}
      <Container className="relative z-10">
        <div className="flex w-full flex-col items-center justify-center text-center">
          {/* LOGO */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-black text-3xl font-semibold text-white shadow-xl"
          >
            LD
          </motion.div>

          {/* COMPANY NAME */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.2,
            }}
            className="mt-10 text-5xl leading-[0.95] font-semibold tracking-tight text-[#0f172a] md:text-7xl"
          >
            Lazy Developer
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.4,
            }}
            className="mt-8 max-w-2xl text-lg leading-[1.7] text-gray-700 md:text-xl"
          >
            We build scalable digital products, enterprise-grade applications,
            and modern technology solutions for ambitious startups and
            businesses.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.6,
            }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <button className="rounded-full bg-black px-8 py-4 font-medium text-white transition-all hover:bg-[#111827]">
              Start Project
            </button>

            <button className="rounded-full border border-gray-300 bg-white/60 px-8 py-4 font-medium text-[#0f172a] backdrop-blur-md transition-all hover:border-black">
              Explore Services
            </button>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
