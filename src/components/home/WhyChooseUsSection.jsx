import { motion } from 'framer-motion'

const review1 = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
const review2 = 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
const review3 = 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80'
const review4 = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
const review5 = 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80'
const review6 = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'

const topReviews = [
  {
    name: 'PixelForge Studio',
    role: 'Verified Client',
    image: review1,
    review:
      'Lazy Developer completely transformed our platform with modern architecture and exceptional UI quality.',
  },
  {
    name: 'Aarav Mehta',
    role: 'Verified Client',
    image: review2,
    review:
      'One of the best development experiences we have ever had. Fast delivery and premium execution.',
  },
  {
    name: 'NovaStack',
    role: 'Verified Client',
    image: review3,
    review:
      'Their infrastructure and deployment systems helped us scale smoothly across multiple regions.',
  },
]

const bottomReviews = [
  {
    name: 'Cloudify Labs',
    role: 'Verified Client',
    image: review4,
    review:
      'Professional team with deep expertise in cloud systems, frontend engineering, and AI integration.',
  },
  {
    name: 'Riya Sharma',
    role: 'Verified Client',
    image: review5,
    review:
      'Their mentorship programs and technical workshops are genuinely industry level.',
  },
  {
    name: 'Visionary Tech',
    role: 'Verified Client',
    image: review6,
    review:
      'Amazing attention to detail, performance optimization, and scalable system design.',
  },
]

const ReviewCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="
        flex-shrink-0
        w-[380px]
        h-[210px]
        rounded-[32px]
        bg-[#0f172a]
        border border-white/[0.06]
        px-8 py-7
        flex flex-col justify-between
        shadow-[0_10px_40px_rgba(0,0,0,0.35)]
      "
    >
      {/* TOP */}
      <div className="flex items-center gap-5">
        <img
          src={item.image}
          alt={item.name}
          className="w-[60px] h-[60px] rounded-full object-cover border border-white/10"
        />
        <div className="flex flex-col">
          <h3 className="text-white text-[20px] font-semibold leading-tight">
            {item.name}
          </h3>
          <p className="mt-1 text-gray-400 text-[14px] leading-tight">
            {item.role}
          </p>
        </div>
      </div>

      {/* REVIEW */}
      <p className="text-gray-300 text-[15px] leading-[1.7]">
        {item.review}
      </p>
    </motion.div>
  )
}

const WhyChooseUsSection = () => {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[#020617]
        py-20 md:py-28
      "
    >
      {/* HEADING */}
      <div
        className="
          w-full
          max-w-7xl
          mx-auto
          px-4 sm:px-6 lg:px-8
          flex flex-col items-center justify-center
          text-center
          mb-16 md:mb-20
        "
      >
        <p className="uppercase tracking-[0.35em] text-[12px] text-gray-500">
          Why Choose Us
        </p>

        <h2
          className="
            mt-6
            max-w-[1100px]
            text-5xl md:text-7xl
            font-semibold
            tracking-tight
            leading-[1.05]
            text-white
          "
        >
          Trusted by startups, developers, and modern businesses.
        </h2>

        <p
          className="
            mt-8
            max-w-[750px]
            text-[18px]
            leading-[1.8]
            text-gray-400
          "
        >
          Building scalable digital systems, modern experiences, and
          future-ready technology solutions with strong focus on quality,
          performance, and innovation.
        </p>
      </div>

      {/* MARQUEE AREA */}
      <div className="flex w-full flex-col items-center gap-8 md:gap-10">
        {/* TOP ROW */}
        <div className="w-full overflow-hidden">
          <div className="flex gap-8 w-max animate-marquee">
            {[...topReviews, ...topReviews].map((item, index) => (
              <ReviewCard key={`top-${index}`} item={item} />
            ))}
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="w-full overflow-hidden">
          <div className="flex gap-8 w-max animate-marquee-reverse">
            {[...bottomReviews, ...bottomReviews].map((item, index) => (
              <ReviewCard key={`bottom-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
