import { Check, Compass, Cpu, Layers, Server } from 'lucide-react'
import { SERVICES, type ServiceIconKey } from '../config/company'

function ServiceIcon({ icon }: { icon: ServiceIconKey }) {
  const iconClass = 'h-5 w-5 text-[#0F4C81]'
  switch (icon) {
    case 'server':
      return <Server className={iconClass} strokeWidth={1.5} />
    case 'compass':
      return <Compass className={iconClass} strokeWidth={1.5} />
    case 'layers':
      return <Layers className={iconClass} strokeWidth={1.5} />
    case 'cpu':
      return <Cpu className={iconClass} strokeWidth={1.5} />
  }
}

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-[#F8F9FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header Row */}
        <div className="grid grid-cols-1 items-end gap-4 pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0F4C81]">
              01 / Practice Areas
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
              Core Capabilities
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base lg:ml-auto">
              Structured IT operations, advisory, software licensing, and hardware
              servicing built around corporate reliability and procurement clarity.
            </p>
          </div>
        </div>

        {/* 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-md border border-[#E5E7EB] bg-white p-6 transition-colors duration-150 hover:border-[#0F4C81] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tracking-wider text-[#0F4C81]">
                    {service.index}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E5E7EB] bg-[#EFF6FF]/60">
                    <ServiceIcon icon={service.icon} />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#111827]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#4B5563]">
                  Key Deliverables
                </p>
                <ul className="mt-3 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#111827]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]"
                        strokeWidth={1.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
