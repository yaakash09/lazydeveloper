import { useState, useEffect } from 'react'
import {
  ChevronDown,
  Menu,
  X,
  Send,
  MapPin,
  Phone,
  Mail,
  Star,
} from 'lucide-react'

const LazyDeveloperWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home')
  const [scrollY, setScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [contactFormData, setContactFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Navbar Component
  const Navbar = () => (
    <nav
      className="fixed top-0 z-50 w-full bg-white shadow-md transition-all duration-300 dark:bg-gray-900"
      style={{
        backgroundColor:
          currentPage === 'home' && scrollY < 100
            ? 'rgba(255, 255, 255, 0.95)'
            : '#ffffff',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
            <span className="font-bold text-white">LD</span>
          </div>
          <span className="hidden text-xl font-bold sm:inline">
            Lazy Developer
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden space-x-1 md:flex">
          {[
            'home',
            'services',
            'centers',
            'about',
            'career',
            'contact',
            'event',
          ].map((item) => (
            <button
              key={item}
              onClick={() => {
                setCurrentPage(item)
                setMobileMenuOpen(false)
              }}
              className={`rounded-lg px-4 py-2 capitalize transition-all duration-300 ${
                currentPage === item
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 hover:bg-gray-100 md:hidden dark:hover:bg-gray-800"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t bg-white md:hidden dark:bg-gray-900">
          <div className="flex flex-col p-4">
            {[
              'home',
              'services',
              'centers',
              'about',
              'career',
              'contact',
              'event',
            ].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setCurrentPage(item)
                  setMobileMenuOpen(false)
                }}
                className="rounded px-4 py-2 text-left capitalize hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )

  // Home Page
  const HomePage = () => (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative flex h-screen items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800"
            style={{
              transform: `translateY(${scrollY * 0.5}px)`,
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3ClinearGradient id="grad"%3E%3Cstop offset="0%25" style="stop-color:rgba(59,130,246,0.1)"%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="100" height="100" fill="url(%23grad)"%3E%3C/rect%3E%3C/svg%3E")',
            }}
          />
          <div className="absolute top-20 right-10 h-96 w-96 animate-pulse rounded-full bg-blue-200 opacity-20 mix-blend-multiply blur-3xl filter dark:bg-blue-900" />
          <div className="absolute -bottom-8 left-20 h-96 w-96 animate-pulse rounded-full bg-purple-200 opacity-20 mix-blend-multiply blur-3xl filter dark:bg-purple-900" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl px-4 text-center">
          {/* Logo Animation */}
          <div
            className="mb-8 inline-block animate-bounce"
            style={{ animationDuration: '2s' }}
          >
            <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl">
              <span className="text-6xl font-bold text-white">LD</span>
            </div>
          </div>

          {/* Company Name */}
          <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-5xl font-bold text-transparent md:text-7xl">
            Lazy Developer
          </h1>

          {/* Tagline */}
          <p className="mb-8 text-xl text-gray-600 md:text-2xl dark:text-gray-300">
            Smart Solutions for Modern Problems
          </p>

          {/* CTA Buttons */}
          <div className="mb-16 flex flex-col justify-center gap-4 sm:flex-row">
            <button
              onClick={() => {
                setCurrentPage('services')
                window.scrollTo(0, 0)
              }}
              className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Explore Services
            </button>
            <button
              onClick={() => {
                setCurrentPage('contact')
                window.scrollTo(0, 0)
              }}
              className="rounded-lg border-2 border-blue-500 px-8 py-3 font-semibold text-blue-600 transition-all duration-300 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-gray-800"
            >
              Get in Touch
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 transform animate-bounce">
            <ChevronDown size={32} className="text-gray-400" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Our Services</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Comprehensive solutions tailored to your business needs
          </p>
        </div>

        {/* Service Cards with Animation */}
        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: 'Software Development',
              desc: 'Custom software solutions built for your specific needs',
              icon: '💻',
              color: 'from-blue-500',
            },
            {
              title: 'Infrastructure',
              desc: 'Scalable cloud infrastructure and DevOps solutions',
              icon: '🏗️',
              color: 'from-purple-500',
            },
            {
              title: 'Consulting',
              desc: 'Expert guidance for digital transformation',
              icon: '📊',
              color: 'from-pink-500',
            },
          ].map((service, idx) => (
            <div
              key={idx}
              className={`group relative bg-gradient-to-br ${service.color} transform cursor-pointer overflow-hidden rounded-xl to-purple-600 p-1 transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              {/* Animated Background */}
              <div className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-20" />

              <div className="relative rounded-lg bg-white p-8 dark:bg-gray-900">
                <div className="mb-4 text-5xl">{service.icon}</div>
                <h3 className="mb-3 text-2xl font-bold">{service.title}</h3>
                <p className="mb-4 text-gray-600 dark:text-gray-400">
                  {service.desc}
                </p>
                <button className="group/btn flex items-center gap-2 font-semibold text-blue-600 hover:underline dark:text-blue-400">
                  Learn More
                  <span className="transform transition-transform group-hover/btn:translate-x-2">
                    →
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Services */}
        <div className="mt-20">
          <h3 className="mb-12 text-center text-3xl font-bold">Coming Soon</h3>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { title: 'Mobile Apps', icon: '📱' },
              { title: 'AI Solutions', icon: '🤖' },
              { title: 'VPS Hosting', icon: '☁️' },
            ].map((service, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-8 text-center transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:from-gray-800 dark:to-gray-900"
              >
                <div className="mb-4 text-5xl">{service.icon}</div>
                <h4 className="text-xl font-bold">{service.title}</h4>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  Coming Soon
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Researchers Section with Animation */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Our Team</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Expert researchers and developers
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group">
              <div
                className="relative mb-4 h-64 w-full overflow-hidden rounded-xl bg-gradient-to-br from-blue-400 to-purple-600"
                style={{
                  backgroundImage: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
                  animation: `float ${3 + i * 0.3}s ease-in-out infinite`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl">👨‍💼</span>
                </div>
              </div>
              <h3 className="text-xl font-bold">Expert {i}</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Specialist in innovative solutions
              </p>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
        `}</style>
      </section>

      {/* Events Section */}
      <section className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-20 dark:from-gray-800 dark:to-gray-900">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Upcoming Events
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Join us for exciting workshops and conferences
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {[
            {
              title: 'Web Development Workshop',
              date: 'June 15, 2024',
              location: 'Mumbai',
            },
            {
              title: 'AI Summit 2024',
              date: 'July 20, 2024',
              location: 'Bangalore',
            },
            {
              title: 'DevOps Masterclass',
              date: 'August 10, 2024',
              location: 'Delhi',
            },
            {
              title: 'Cloud Conference',
              date: 'September 5, 2024',
              location: 'Pune',
            },
          ].map((event, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
            >
              <h3 className="mb-2 text-xl font-bold">{event.title}</h3>
              <p className="mb-2 text-gray-600 dark:text-gray-400">
                📅 {event.date}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                📍 {event.location}
              </p>
              <button className="mt-4 w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-2 font-semibold text-white transition-all duration-300 hover:shadow-lg">
                Register Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us - Continuous Carousel */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Why Choose Us</h2>
          <p className="text-gray-600 dark:text-gray-400">
            What our clients say
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <ReviewCarousel direction="up" />
          <ReviewCarousel direction="down" />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-3xl px-4 py-20">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'What services do you offer?',
              a: 'We provide software development, infrastructure solutions, consulting, and more.',
            },
            {
              q: 'How do I get started?',
              a: 'Contact us through the contact form and our team will reach out within 24 hours.',
            },
            {
              q: 'What is your pricing model?',
              a: 'Pricing varies based on project scope. We offer custom quotes for each project.',
            },
            {
              q: 'Do you provide support after deployment?',
              a: 'Yes, we provide comprehensive post-deployment support and maintenance.',
            },
          ].map((faq, idx) => (
            <FAQItem key={idx} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </section>
    </div>
  )

  // FAQ Item Component
  const FAQItem = ({ question, answer }) => {
    const [open, setOpen] = useState(false)

    return (
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <button
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between p-6 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <span className="text-left text-lg font-semibold">{question}</span>
          <ChevronDown
            size={24}
            className={`transform transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
        {open && (
          <div className="border-t border-gray-200 bg-gray-50 p-6 text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
            {answer}
          </div>
        )}
      </div>
    )
  }

  // Review Carousel
  const ReviewCarousel = ({ direction }) => {
    const reviews = [
      { name: 'John Doe', text: 'Excellent service and support!', rating: 5 },
      { name: 'Jane Smith', text: 'Highly professional team', rating: 5 },
      { name: 'Mike Johnson', text: 'Great quality work', rating: 4 },
      { name: 'Sarah Wilson', text: 'Exceeded expectations', rating: 5 },
      { name: 'Tom Brown', text: 'Reliable and responsive', rating: 5 },
      { name: 'Lisa Anderson', text: 'Best decision we made', rating: 5 },
    ]

    return (
      <div className="h-96 overflow-hidden">
        <div
          className="animate-scroll flex flex-col gap-4"
          style={{
            animation: `scroll${direction} 20s linear infinite`,
          }}
        >
          {[...reviews, ...reviews].map((review, idx) => (
            <div
              key={idx}
              className="min-h-32 flex-shrink-0 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="mb-2 flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="mb-3 text-gray-700 dark:text-gray-300">
                {review.text}
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {review.name}
              </p>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes scrollup {
            0% { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          @keyframes scrolldown {
            0% { transform: translateY(0); }
            100% { transform: translateY(50%); }
          }
          .animate-scroll {
            will-change: transform;
          }
        `}</style>
      </div>
    )
  }

  // Services Page
  const ServicesPage = () => (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="mb-8 text-5xl font-bold">Our Services</h1>

        {/* Current Services */}
        <div className="mb-20">
          <h2 className="mb-12 text-3xl font-bold">Current Services</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: 'Software Development',
                desc: 'Custom applications, web development, mobile apps',
                icon: '💻',
              },
              {
                title: 'Infrastructure',
                desc: 'Cloud solutions, DevOps, server management',
                icon: '🏗️',
              },
              {
                title: 'Consulting',
                desc: 'Technology strategy, digital transformation',
                icon: '📊',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 bg-white p-8 transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="mb-4 text-5xl">{service.icon}</div>
                <h3 className="mb-3 text-2xl font-bold">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Services */}
        <div>
          <h2 className="mb-12 text-3xl font-bold">Upcoming Services</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: 'Mobile Apps',
                desc: 'iOS and Android native applications',
                icon: '📱',
              },
              {
                title: 'AI Solutions',
                desc: 'Machine learning and AI integration',
                icon: '🤖',
              },
              {
                title: 'VPS Hosting',
                desc: 'Managed VPS and dedicated servers',
                icon: '☁️',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center dark:border-gray-600 dark:bg-gray-800"
              >
                <div className="mb-4 text-5xl">{service.icon}</div>
                <h3 className="mb-3 text-2xl font-bold">{service.title}</h3>
                <p className="mb-4 text-gray-600 dark:text-gray-400">
                  {service.desc}
                </p>
                <span className="inline-block rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                  Coming Soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  // Centers Page
  const CentersPage = () => (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="mb-8 text-5xl font-bold">Our Centers</h1>
        <p className="mb-16 text-xl text-gray-600 dark:text-gray-400">
          Visit us at our multiple locations
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              city: 'Mumbai',
              state: 'Maharashtra',
              address: '123 Tech Avenue, Mumbai',
              phone: '+91-22-1234-5678',
            },
            {
              city: 'Bangalore',
              state: 'Karnataka',
              address: '456 Innovation Road, Bangalore',
              phone: '+91-80-1234-5678',
            },
            {
              city: 'Delhi',
              state: 'Delhi',
              address: '789 Digital Street, Delhi',
              phone: '+91-11-1234-5678',
            },
            {
              city: 'Pune',
              state: 'Maharashtra',
              address: '321 Smart Lane, Pune',
              phone: '+91-20-1234-5678',
            },
            {
              city: 'Hyderabad',
              state: 'Telangana',
              address: '654 Tech Park, Hyderabad',
              phone: '+91-40-1234-5678',
            },
            {
              city: 'Chennai',
              state: 'Tamil Nadu',
              address: '987 IT Boulevard, Chennai',
              phone: '+91-44-1234-5678',
            },
          ].map((center, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600">
                <span className="text-5xl">🏢</span>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-2xl font-bold">{center.city}</h3>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                  {center.state}
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={20}
                      className="mt-1 flex-shrink-0 text-blue-600"
                    />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {center.address}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="text-blue-600" />
                    <p className="text-sm font-semibold">{center.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // Career Page
  const CareerPage = () => (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="mb-4 text-5xl font-bold">Join Our Team</h1>
        <p className="mb-16 text-xl text-gray-600 dark:text-gray-400">
          We're looking for talented individuals
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {[
            { title: 'Senior Developer', dept: 'Engineering', exp: '5+ years' },
            { title: 'UI/UX Designer', dept: 'Design', exp: '3+ years' },
            {
              title: 'DevOps Engineer',
              dept: 'Infrastructure',
              exp: '4+ years',
            },
            { title: 'Product Manager', dept: 'Management', exp: '3+ years' },
            { title: 'Data Scientist', dept: 'AI/ML', exp: '2+ years' },
            { title: 'Technical Support', dept: 'Support', exp: '1+ years' },
          ].map((job, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
            >
              <h3 className="mb-2 text-2xl font-bold">{job.title}</h3>
              <p className="mb-2 text-gray-600 dark:text-gray-400">
                Department: {job.dept}
              </p>
              <p className="mb-4 text-gray-600 dark:text-gray-400">
                Experience: {job.exp}
              </p>
              <button className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-2 font-semibold text-white transition-all hover:shadow-lg">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // About Page
  const AboutPage = () => (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="mb-8 text-5xl font-bold">About Lazy Developer</h1>

        <div className="space-y-12">
          <section className="rounded-xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-4 text-3xl font-bold">Our Story</h2>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              Founded in 2020, Lazy Developer has been at the forefront of
              technological innovation. We believe in creating smart solutions
              that work harder so you don't have to. Our team of experienced
              professionals is dedicated to delivering excellence in every
              project.
            </p>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-4 text-3xl font-bold">Our Mission</h2>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300">
              To provide cutting-edge technology solutions that help businesses
              streamline their operations and achieve their goals efficiently.
            </p>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800">
            <h2 className="mb-4 text-3xl font-bold">Our Values</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="text-2xl">✨</span>
                <div>
                  <h4 className="text-lg font-bold">Excellence</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    We strive for the highest quality in everything we do
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">🤝</span>
                <div>
                  <h4 className="text-lg font-bold">Integrity</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    We maintain transparency and honesty in all dealings
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">🚀</span>
                <div>
                  <h4 className="text-lg font-bold">Innovation</h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    We constantly explore new technologies and methods
                  </p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )

  // Contact Page
  const ContactPage = () => {
    const handleSubmit = (e) => {
      e.preventDefault()
      alert('Thank you for your message! We will get back to you soon.')
      setContactFormData({ name: '', email: '', subject: '', message: '' })
    }

    return (
      <div className="min-h-screen pt-24">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <h1 className="mb-4 text-5xl font-bold">Contact Us</h1>
          <p className="mb-16 text-xl text-gray-600 dark:text-gray-400">
            Get in touch with our team
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-start gap-4">
                  <Mail
                    className="mt-1 flex-shrink-0 text-blue-600"
                    size={24}
                  />
                  <div>
                    <h3 className="text-lg font-bold">Email</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      hello@lazydeveloper.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-start gap-4">
                  <Phone
                    className="mt-1 flex-shrink-0 text-blue-600"
                    size={24}
                  />
                  <div>
                    <h3 className="text-lg font-bold">Phone</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      +91 (0) 123 456 7890
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-1 flex-shrink-0 text-blue-600"
                    size={24}
                  />
                  <div>
                    <h3 className="text-lg font-bold">Address</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      123 Tech Street, Mumbai, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Name
                  </label>
                  <input
                    type="text"
                    value={contactFormData.name}
                    onChange={(e) =>
                      setContactFormData({
                        ...contactFormData,
                        name: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    value={contactFormData.email}
                    onChange={(e) =>
                      setContactFormData({
                        ...contactFormData,
                        email: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={contactFormData.subject}
                    onChange={(e) =>
                      setContactFormData({
                        ...contactFormData,
                        subject: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900"
                    placeholder="Subject"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Message
                  </label>
                  <textarea
                    value={contactFormData.message}
                    onChange={(e) =>
                      setContactFormData({
                        ...contactFormData,
                        message: e.target.value,
                      })
                    }
                    required
                    rows="4"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-900"
                    placeholder="Your message"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 py-3 font-semibold text-white transition-all hover:shadow-lg"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // Event Page
  const EventPage = () => (
    <div className="min-h-screen pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="mb-4 text-5xl font-bold">Our Events</h1>
        <p className="mb-16 text-xl text-gray-600 dark:text-gray-400">
          Join us for exciting events and workshops
        </p>

        <div className="space-y-8">
          {[
            {
              title: 'Web Development Workshop',
              date: 'June 15, 2024',
              time: '10:00 AM',
              location: 'Mumbai',
              desc: 'Learn modern web development techniques',
            },
            {
              title: 'AI Summit 2024',
              date: 'July 20, 2024',
              time: '9:00 AM',
              location: 'Bangalore',
              desc: 'Explore the future of artificial intelligence',
            },
            {
              title: 'DevOps Masterclass',
              date: 'August 10, 2024',
              time: '2:00 PM',
              location: 'Delhi',
              desc: 'Master DevOps practices and tools',
            },
            {
              title: 'Cloud Conference',
              date: 'September 5, 2024',
              time: '10:00 AM',
              location: 'Pune',
              desc: 'Discover cloud computing solutions',
            },
          ].map((event, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="grid grid-cols-1 md:grid-cols-4">
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-blue-400 to-purple-600 md:col-span-1 md:h-auto">
                  <span className="text-5xl">📅</span>
                </div>
                <div className="p-6 md:col-span-3">
                  <h3 className="mb-2 text-2xl font-bold">{event.title}</h3>
                  <p className="mb-4 text-gray-600 dark:text-gray-400">
                    {event.desc}
                  </p>
                  <div className="mb-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Date
                      </p>
                      <p className="font-semibold">{event.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Time
                      </p>
                      <p className="font-semibold">{event.time}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      📍 {event.location}
                    </p>
                  </div>
                  <button className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 font-semibold text-white transition-all hover:shadow-lg">
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // Footer
  const Footer = () => (
    <footer className="mt-20 bg-gray-900 text-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <span className="font-bold text-white">LD</span>
              </div>
              <span className="text-lg font-bold">Lazy Developer</span>
            </div>
            <p className="text-gray-400">Smart solutions for modern problems</p>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('home')
                    window.scrollTo(0, 0)
                  }}
                  className="transition hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('services')
                    window.scrollTo(0, 0)
                  }}
                  className="transition hover:text-white"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('about')
                    window.scrollTo(0, 0)
                  }}
                  className="transition hover:text-white"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>hello@lazydeveloper.com</li>
              <li>+91 (0) 123 456 7890</li>
              <li>Mumbai, India</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Follow Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="transition hover:text-white">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Lazy Developer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )

  // Page Router
  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage />
      case 'centers':
        return <CentersPage />
      case 'career':
        return <CareerPage />
      case 'about':
        return <AboutPage />
      case 'contact':
        return <ContactPage />
      case 'event':
        return <EventPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <Navbar />
      {renderPage()}
      <Footer />
    </div>
  )
}

export default LazyDeveloperWebsite
