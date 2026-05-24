import { useState, useRef, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useScrollDirection from '../../hooks/useScrollDirection'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Centers', path: '/centers' },
  { name: 'About', path: '/about' },
  { name: 'Events', path: '/events' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact', path: '/contact' },
]

const Navbar = () => {
  const { scrollDirection, scrollY } = useScrollDirection(12)
  const location = useLocation()
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false)
  }, [location.pathname])

  // Close mobile menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false)
      }
    }
    document.addEventListener('pointerdown', handler)
    return () => document.removeEventListener('pointerdown', handler)
  }, [])

  // Determine active link index for the sliding indicator
  const activeIndex = navLinks.findIndex(
    (link) =>
      link.path === location.pathname ||
      (link.path !== '/' && location.pathname.startsWith(link.path)),
  )

  // Only hide the navbar after the user has scrolled past the hero
  const shouldHide = scrollDirection === 'down' && scrollY > 120

  return (
    <div ref={navRef} className="dynamic-island-anchor">
      <motion.header
        className="dynamic-island"
        initial={{ y: 0, opacity: 1 }}
        animate={{
          y: shouldHide ? -100 : 0,
          opacity: shouldHide ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 30,
          mass: 0.9,
        }}
      >
        {/* ── Inner shell ──────────────────────────────────── */}
        <div className="dynamic-island__inner">
          {/* Logo */}
          <NavLink to="/" className="dynamic-island__logo">
            LazyDeveloper
          </NavLink>

          {/* Desktop nav links */}
          <nav
            className="dynamic-island__nav"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {navLinks.map((link, index) => (
              <NavLink
                key={link.name}
                to={link.path}
                className="dynamic-island__link"
                onMouseEnter={() => setHoveredIndex(index)}
                data-active={activeIndex === index ? '' : undefined}
              >
                {link.name}

                {/* Hover bubble */}
                {hoveredIndex === index && (
                  <motion.span
                    className="dynamic-island__hover-pill"
                    layoutId="hoverPill"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 28,
                    }}
                  />
                )}

                {/* Active dot indicator */}
                {activeIndex === index && (
                  <motion.span
                    className="dynamic-island__active-dot"
                    layoutId="activeDot"
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 26,
                    }}
                  />
                )}
              </NavLink>
            ))}
          </nav>

          {/* Hamburger – mobile */}
          <button
            className="dynamic-island__hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <motion.span
              className="dynamic-island__bar"
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="dynamic-island__bar"
              animate={
                mobileOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }
              }
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="dynamic-island__bar"
              animate={
                mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.25 }}
            />
          </button>
        </div>

        {/* ── Mobile expanded panel ────────────────────────── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="dynamic-island__mobile-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
              }}
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <NavLink
                    to={link.path}
                    className="dynamic-island__mobile-link"
                    data-active={activeIndex === i ? '' : undefined}
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  )
}

export default Navbar
