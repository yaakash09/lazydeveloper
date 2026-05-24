import { motion } from 'framer-motion'

import Container from '../common/Container'

// IMAGES
const event1 =
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop'
const event2 =
  'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop'
const event3 =
  'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop'
const event4 =
  'https://images.unsplash.com/photo-1475721025505-c3157d311916?q=80&w=800&auto=format&fit=crop'
const event5 =
  'https://images.unsplash.com/photo-1523580494112-071d384e2047?q=80&w=800&auto=format&fit=crop'

const EventsSection = () => {
  return (
    <section className="w-full overflow-hidden bg-[#f5f5f5] py-28 md:py-40">
      <Container>
        {/* =========================
            SECTION HEADING
        ========================== */}

        <div className="mb-16 flex min-h-[40vh] w-full flex-col items-center justify-center text-center md:mb-28 md:min-h-[50vh]">
          <p className="text-[12px] tracking-[0.32em] text-gray-400 uppercase">
            Community Events
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl leading-[0.95] font-semibold tracking-tight text-[#0f172a] md:text-7xl">
            Building connections through experiences.
          </h2>

          <p className="mt-8 max-w-3xl text-[20px] leading-[1.9] text-gray-600">
            Workshops, meetups, networking sessions, and collaborative events
            designed for developers, creators, startups, and future innovators.
          </p>
        </div>

        {/* =========================
            EVENTS GRID
        ========================== */}

        <div className="grid w-full auto-rows-[260px] grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* LEFT LARGE IMAGE */}

          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group relative overflow-hidden rounded-[36px] lg:row-span-3"
          >
            <img
              src={event1}
              alt="event"
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* TOP CENTER IMAGE */}

          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group relative overflow-hidden rounded-[36px]"
          >
            <img
              src={event2}
              alt="event"
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* TOP RIGHT IMAGE */}

          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group relative overflow-hidden rounded-[36px]"
          >
            <img
              src={event3}
              alt="event"
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* CENTER TEXT CARD */}

          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center rounded-[36px] bg-gradient-to-br from-[#4a0d00] via-[#8f2d12] to-[#d1582c] p-12 text-center"
          >
            <h3 className="text-5xl leading-none font-semibold text-white">
              Meet And Greet
            </h3>

            <p className="mt-8 text-[20px] leading-[1.8] text-white/90">
              Open conversations about careers, coding, bootcamps, internships,
              real-world engineering, and the developer journey.
            </p>
          </motion.div>

          {/* BOTTOM RIGHT IMAGE */}

          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group relative overflow-hidden rounded-[36px] lg:row-span-2"
          >
            <img
              src={event4}
              alt="event"
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* BOTTOM CENTER IMAGE */}

          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group relative overflow-hidden rounded-[36px]"
          >
            <img
              src={event5}
              alt="event"
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default EventsSection
