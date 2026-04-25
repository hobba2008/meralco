import { Link } from 'react-router-dom'
import { Linkedin, Mail, ArrowRight } from 'lucide-react'

const services = [
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'Strategy-to-Delivery', href: '/strategy-to-delivery' },
  { label: 'Project Governance', href: '/project-governance' },
  { label: 'Portfolio and Benefits', href: '/portfolio-and-benefits' },
  { label: 'Executive Capability', href: '/executive-capability' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-400" role="contentinfo">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-baseline gap-0 mb-4">
              <span className="text-gold-400 font-bold text-xl tracking-tight">Meral</span>
              <span className="text-white font-light text-xl tracking-tight ml-1.5">Consulting</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              Helping organisations define, govern and deliver complex projects, programmes and strategic initiatives.
            </p>
            <div className="flex items-center gap-1 mb-6">
              <span className="w-6 h-px bg-gold-500/60"></span>
              <span className="text-gold-500/80 text-xs font-semibold tracking-widest uppercase ml-2">Defined. Governed. Delivered.</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-navy-700 hover:border-gold-500 hover:text-gold-400 flex items-center justify-center transition-colors duration-200"
                aria-label="Meral Consulting on LinkedIn"
              >
                <Linkedin size={15} />
              </a>
              <Link
                to="/contact"
                className="w-9 h-9 border border-navy-700 hover:border-gold-500 hover:text-gold-400 flex items-center justify-center transition-colors duration-200"
                aria-label="Contact Meral Consulting"
              >
                <Mail size={15} />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">Services</h3>
            <ul className="flex flex-col gap-2.5">
              {services.map(s => (
                <li key={s.href}>
                  <Link
                    to={s.href}
                    className="text-sm text-slate-400 hover:text-gold-400 transition-colors duration-150 flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-150 text-gold-500" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">Company</h3>
            <ul className="flex flex-col gap-2.5 mb-8">
              {[
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map(item => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-slate-400 hover:text-gold-400 transition-colors duration-150 flex items-center gap-2 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-150 text-gold-500" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div>
              <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-3">Get in touch</h3>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-4 py-2.5 text-xs tracking-wide transition-colors duration-200"
              >
                Start a conversation
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Meral Consulting. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 text-center">
            Specialist project delivery, governance and executive capability consultancy.
          </p>
        </div>
      </div>
    </footer>
  )
}
