import { useState, type FormEvent } from 'react'
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react'
import {
  COMPANY,
  INQUIRY_SERVICE_OPTIONS,
  getMailtoUrl,
  getWhatsAppUrl,
} from '../config/company'

export function ContactSection() {
  const [fullName, setFullName] = useState('')
  const [organization, setOrganization] = useState('')
  const [serviceRequired, setServiceRequired] = useState<string>(
    INQUIRY_SERVICE_OPTIONS[0],
  )
  const [details, setDetails] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2500)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = COMPANY.email
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2500)
    }
  }

  const validateFields = (): boolean => {
    if (!fullName.trim() || !details.trim()) {
      setFormError('Please enter your full name and brief project or supply details.')
      return false
    }
    setFormError(null)
    return true
  }

  const buildInquiryMessage = (): string => {
    const lines = [
      `Hello ${COMPANY.name},`,
      '',
      `Name: ${fullName.trim()}`,
      `Company / Organization: ${organization.trim() || 'Not specified'}`,
      `Service Required: ${serviceRequired}`,
      '',
      'Details:',
      details.trim(),
    ]
    return lines.join('\n')
  }

  const handleWhatsAppSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validateFields()) return

    const url = getWhatsAppUrl(buildInquiryMessage())
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleEmailSubmit = () => {
    if (!validateFields()) return

    const subject = `Corporate Inquiry: ${serviceRequired} (${organization.trim() || fullName.trim()})`
    const mailtoUrl = getMailtoUrl(subject, buildInquiryMessage())
    window.location.href = mailtoUrl
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#F8F9FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 items-end gap-4 pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0F4C81]">
              03 / Contact
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
              Direct Corporate Inquiries
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base lg:ml-auto">
              Reach our Lagos office directly by phone, WhatsApp, or email, or
              compose a structured inquiry below to route straight to our team.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Channels */}
          <div className="rounded-md border border-[#E5E7EB] bg-white lg:col-span-5">
            <div className="border-b border-[#E5E7EB] bg-[#F8F9FA]/70 px-5 py-3.5">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#111827]">
                Direct Channels
              </span>
            </div>

            <div className="divide-y divide-[#E5E7EB]">
              {/* Office Address */}
              <div className="flex items-start gap-3.5 px-5 py-4">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                    Office Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111827]">
                    {COMPANY.address}
                  </p>
                </div>
              </div>

              {/* Direct Phone */}
              <div className="flex items-start gap-3.5 px-5 py-4">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                    Direct Phone
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-1 inline-block font-mono text-sm font-medium text-[#111827] transition-colors hover:text-[#0F4C81]"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* WhatsApp Business */}
              <div className="flex items-start gap-3.5 px-5 py-4">
                <MessageSquare
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                    WhatsApp Business
                  </p>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${COMPANY.name}, I would like to make an inquiry.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-[#0F4C81] underline decoration-[#0F4C81]/30 underline-offset-4 transition-colors hover:text-[#0A365C] hover:decoration-[#0A365C]"
                  >
                    Message directly on WhatsApp
                  </a>
                </div>
              </div>

              {/* Corporate Email with One-Click Copy */}
              <div className="flex items-start justify-between gap-3 px-5 py-4">
                <div className="flex min-w-0 items-start gap-3.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C81]"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                      Corporate Email
                    </p>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="mt-1 block truncate font-mono text-sm font-medium text-[#111827] transition-colors hover:text-[#0F4C81]"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy corporate email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#111827] transition-colors hover:border-[#0F4C81] hover:text-[#0F4C81]"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#0F4C81]"
                        strokeWidth={1.5}
                      />
                      <span className="text-[#0F4C81]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3.5 bg-[#F8F9FA]/50 px-5 py-4">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4B5563]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                    Business Hours
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#111827]">
                    {COMPANY.businessHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Builder */}
          <div className="rounded-md border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="border-b border-[#E5E7EB] pb-4">
              <h3 className="font-display text-lg font-bold text-[#111827]">
                Prepare a Direct Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Complete the fields below to format a structured message for
                WhatsApp or email.
              </p>
            </div>

            <form onSubmit={handleWhatsAppSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B5563]"
                  >
                    Full Name <span className="text-[#0F4C81]">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value)
                      if (formError) setFormError(null)
                    }}
                    placeholder="e.g. Adebayo Okafor"
                    className="mt-1.5 w-full rounded border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0F4C81] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-company"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4B5563]"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="inquiry-company"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Meridian Logistics Ltd"
                    className="mt-1.5 w-full rounded border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0F4C81] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-service"
                  className="block text-xs font-medium uppercase tracking-wider text-[#4B5563]"
                >
                  Service Required
                </label>
                <select
                  id="inquiry-service"
                  value={serviceRequired}
                  onChange={(e) => setServiceRequired(e.target.value)}
                  className="mt-1.5 w-full rounded border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0F4C81] focus:outline-none"
                >
                  {INQUIRY_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-details"
                  className="block text-xs font-medium uppercase tracking-wider text-[#4B5563]"
                >
                  Project or Supply Details{' '}
                  <span className="text-[#0F4C81]">*</span>
                </label>
                <textarea
                  id="inquiry-details"
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value)
                    if (formError) setFormError(null)
                  }}
                  placeholder="Outline your IT support scope, software licensing needs, or hardware specifications."
                  className="mt-1.5 w-full resize-y rounded border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0F4C81] focus:outline-none"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded border border-[#0F4C81]/25 bg-[#EFF6FF] px-3.5 py-2.5 text-xs font-medium text-[#0F4C81]"
                >
                  {formError}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded bg-[#0F4C81] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0A365C]"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                  Send via WhatsApp
                </button>

                <button
                  type="button"
                  onClick={handleEmailSubmit}
                  className="inline-flex items-center justify-center gap-2 rounded border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-medium text-[#111827] transition-colors hover:border-[#0F4C81] hover:text-[#0F4C81]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  Send via Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
