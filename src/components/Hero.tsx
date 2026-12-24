import { ArrowDownRight, MessageSquare } from 'lucide-react'
import { CREDENTIALS_LEDGER, getWhatsAppUrl } from '../config/company'

const HERO_WHATSAPP_MESSAGE =
  'Hello INFINITETIKS LIMITED, I would like to request information regarding your IT management, consultancy, software, or hardware services.'

export function Hero() {
  const whatsappHref = getWhatsAppUrl(HERO_WHATSAPP_MESSAGE)

  return (
    <section
      id="top"
      className="border-b border-[#E5E7EB] bg-[#F8F9FA] pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-16 lg:pt-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#111827] sm:text-4xl lg:text-[2.5rem] xl:text-[2.625rem]">
              Enterprise IT Management, Consultancy &amp; Hardware Supply
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563]">
              INFINITETIKS LIMITED delivers IT management solutions, technical
              consultancy, system software, and enterprise hardware servicing from
              Lagos since 2011.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#0F4C81] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0A365C]"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                Start a WhatsApp Conversation
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-medium text-[#111827] transition-colors hover:border-[#0F4C81] hover:text-[#0F4C81]"
              >
                Explore Services
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right Column: Corporate Credentials Ledger */}
          <aside
            aria-label="Corporate Credentials Ledger"
            className="rounded-md border border-[#E5E7EB] bg-white lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8F9FA]/70 px-5 py-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#111827]">
                Corporate Credentials
              </span>
              <span className="font-mono text-[11px] text-[#0F4C81]">
                LAGOS, NG
              </span>
            </div>

            <dl className="divide-y divide-[#E5E7EB]">
              {CREDENTIALS_LEDGER.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 px-5 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                >
                  <dt className="text-xs font-medium text-[#4B5563] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd
                    className={`text-sm font-medium text-[#111827] sm:col-span-8 sm:text-right ${
                      row.mono ? 'font-mono text-[13px]' : ''
                    }`}
                  >
                    {row.value}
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
