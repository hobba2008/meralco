import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

const services = [
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'Strategy-to-Delivery', href: '/strategy-to-delivery' },
  { label: 'Project Governance', href: '/project-governance' },
  { label: 'Portfolio and Benefits', href: '/portfolio-and-benefits' },
  { label: 'Executive Capability', href: '/executive-capability' },
]


export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [location])

  const isServiceActive = services.some(s => location.pathname === s.href)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy-900/98 backdrop-blur-sm shadow-lg' : 'bg-navy-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Wordmark */}
          <Link to="/" className="flex items-center gap-0 shrink-0" aria-label="Meral Consulting home">
            <span className="text-gold-400 font-bold text-xl tracking-tight">Meral</span>
            <span className="text-white font-light text-xl tracking-tight ml-1.5">Consulting</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {/* Services dropdown */}
            <div className="relative">
              <button
                onClick={() => setServicesOpen(o => !o)}
                onBlur={() => setTimeout(() => setServicesOpen(false), 150)}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isServiceActive ? 'text-gold-400' : 'text-slate-300 hover:text-white'
                }`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services
                <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-navy-800 border border-navy-700 shadow-xl rounded-sm py-1 z-50">
                  {services.map(s => (
                    <NavLink
                      key={s.href}
                      to={s.href}
                      className={({ isActive }) =>
                        `block px-5 py-3 text-sm transition-colors duration-150 ${
                          isActive
                            ? 'text-gold-400 bg-navy-700'
                            : 'text-slate-300 hover:text-white hover:bg-navy-700'
                        }`
                      }
                    >
                      {s.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-gold-400' : 'text-slate-300 hover:text-white'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-gold-400' : 'text-slate-300 hover:text-white'
                }`
              }
            >
              Contact
            </NavLink>

            <Link
              to="/contact"
              className="ml-4 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-5 py-2.5 text-sm tracking-wide transition-colors duration-200"
            >
              Discuss your challenge
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-900 border-t border-navy-800">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 py-2">Services</p>
            {services.map(s => (
              <NavLink
                key={s.href}
                to={s.href}
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                    isActive ? 'text-gold-400 bg-navy-800' : 'text-slate-300 hover:text-white hover:bg-navy-800'
                  }`
                }
              >
                {s.label}
              </NavLink>
            ))}
            <div className="border-t border-navy-800 mt-2 pt-2">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                    isActive ? 'text-gold-400 bg-navy-800' : 'text-slate-300 hover:text-white hover:bg-navy-800'
                  }`
                }
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm font-medium rounded-sm transition-colors ${
                    isActive ? 'text-gold-400 bg-navy-800' : 'text-slate-300 hover:text-white hover:bg-navy-800'
                  }`
                }
              >
                Contact
              </NavLink>
            </div>
            <Link
              to="/contact"
              className="mt-3 bg-gold-500 text-navy-900 font-semibold px-5 py-3 text-sm tracking-wide text-center"
            >
              Discuss your challenge
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
