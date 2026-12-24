import { COMPANY } from '../config/company'

interface LogoProps {
  showSubtext?: boolean
}

export function Logo({ showSubtext = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="4" fill="#0F4C81" />
        <rect x="7" y="8" width="4" height="16" fill="#FFFFFF" />
        <rect x="14" y="8" width="11" height="3.5" fill="#FFFFFF" />
        <rect x="17.75" y="11.5" width="3.5" height="12.5" fill="#FFFFFF" />
        <rect x="23" y="20.5" width="2.5" height="3.5" fill="#93C5FD" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-[#111827]">
          {COMPANY.wordmark}
        </span>
        {showSubtext && (
          <span className="mt-0.5 font-mono text-[10px] font-medium tracking-wider text-[#4B5563]">
            LIMITED
          </span>
        )}
      </span>
    </span>
  )
}
