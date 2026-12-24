import { ShieldCheck } from 'lucide-react'
import { COMPANY, REGULATORY_STANDING } from '../config/company'

export function CompanyProfile() {
  return (
    <section
      id="company"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Grounded Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0F4C81]">
              02 / Corporate Profile
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
              Dependable Execution Since {COMPANY.established}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              <p>
                Incorporated in {COMPANY.established} as a{' '}
                {COMPANY.legalStructure.toLowerCase()}, {COMPANY.name} operates from
                Medina Estate in Lagos to serve commercial enterprises, institutions,
                and corporate procurement teams across Nigeria.
              </p>
              <p>
                Our engagements are built on direct technical accountability. Whether
                managing day-to-day IT infrastructure, advising on technology
                investments, supplying licensed system software, or servicing
                enterprise hardware, we maintain clear documentation, transparent
                specifications, and direct principal oversight.
              </p>
              <p>
                Organizations rely on us as a long-term operational partner rather
                than a transactional vendor, ensuring hardware, software, and network
                environments remain stable throughout their working lifecycle.
              </p>
            </div>
          </div>

          {/* Right Column: Regulatory & Corporate Standing Panel */}
          <aside
            aria-label="Regulatory and Corporate Standing"
            className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#0F4C81]" strokeWidth={1.5} />
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#111827]">
                  Regulatory &amp; Corporate Standing
                </h3>
              </div>
            </div>

            <dl className="divide-y divide-[#E5E7EB]">
              {REGULATORY_STANDING.map((item) => (
                <div key={item.label} className="px-5 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-1 text-sm font-medium text-[#111827] ${
                      item.mono ? 'font-mono text-[13px]' : ''
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
