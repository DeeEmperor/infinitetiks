import { useState } from 'react'
import { Menu, MessageSquare, Phone, X } from 'lucide-react'
import { COMPANY, NAV_LINKS, getWhatsAppUrl } from '../config/company'
import { Logo } from './Logo'

const DEFAULT_WHATSAPP_MESSAGE =
  'Hello INFINITETIKS LIMITED, I would like to discuss an IT requirement with your team.'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const whatsappHref = getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label={`${COMPANY.name} Home`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C81]"
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#0F4C81]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[#0F4C81] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0A365C]"
          >
            <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
            WhatsApp Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#E5E7EB] text-[#111827] transition-colors hover:border-[#0F4C81] hover:text-[#0F4C81] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#E5E7EB] bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E5E7EB]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#111827] transition-colors hover:text-[#0F4C81]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#0F4C81] hover:text-[#0F4C81]"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              Call Office
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-[#0F4C81] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A365C]"
            >
              <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
