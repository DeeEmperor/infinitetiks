import { COMPANY, NAV_LINKS } from '../config/company'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <Logo />
            <div className="mt-3 space-y-1 text-xs text-[#4B5563]">
              <p className="font-mono text-[#111827]">{COMPANY.cacRegistration}</p>
              <p>{COMPANY.address}</p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6"
          >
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
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#E5E7EB] pt-6 text-xs text-[#4B5563] sm:flex-row sm:items-center">
          <p>
            &copy; {COMPANY.copyrightYear} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.legalStructure}</p>
        </div>
      </div>
    </footer>
  )
}
