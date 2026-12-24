export type ServiceIconKey = 'server' | 'compass' | 'layers' | 'cpu'

export interface ServiceItem {
  id: string
  index: string
  title: string
  description: string
  deliverables: readonly [string, string, string]
  icon: ServiceIconKey
}

export const COMPANY = {
  name: 'INFINITETIKS LIMITED',
  wordmark: 'INFINITETIKS',
  established: '2011',
  legalStructure: 'Private Company Limited by Shares',
  cacRegistration: 'RC No. 1001476',
  address: '56 Adeola Street, Medina Estate, Lagos, Nigeria',
  shortLocation: 'Medina Estate, Lagos',
  email: 'info@infinitetiks.com',
  // TODO: Replace with Mr. Bosh's actual phone number
  phoneDisplay: '+234 800 000 0000',
  // TODO: Replace with Mr. Bosh's actual phone number
  phoneHref: 'tel:+2348000000000',
  // TODO: Replace with Mr. Bosh's actual WhatsApp digits
  whatsappDigits: '2348000000000',
  businessHours: 'Monday to Friday, 8:00 AM to 5:00 PM WAT',
  corePractice: 'IT Management, Consultancy, Software & Hardware',
  copyrightYear: 2026,
} as const

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Company', href: '#company' },
  { label: 'Contact', href: '#contact' },
] as const

export const CREDENTIALS_LEDGER = [
  { label: 'Legal Entity', value: COMPANY.name, mono: false },
  { label: 'Incorporated', value: COMPANY.established, mono: true },
  { label: 'CAC Registration', value: COMPANY.cacRegistration, mono: true },
  { label: 'Structure', value: 'Private Limited Company', mono: false },
  { label: 'Headquarters', value: COMPANY.shortLocation, mono: false },
  { label: 'Core Practice', value: COMPANY.corePractice, mono: false },
] as const

export const REGULATORY_STANDING = [
  {
    label: 'CAC Registration',
    value: COMPANY.cacRegistration,
    mono: true,
  },
  {
    label: 'Incorporation Year',
    value: COMPANY.established,
    mono: true,
  },
  {
    label: 'Entity Status',
    value: COMPANY.legalStructure,
    mono: false,
  },
  {
    label: 'Registered Office',
    value: COMPANY.address,
    mono: false,
  },
  {
    label: 'Operating Hours',
    value: COMPANY.businessHours,
    mono: false,
  },
] as const

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'it-management',
    index: '01',
    title: 'IT Management Solutions',
    description:
      'Structured oversight for core business networks, servers, and user workstations. We maintain operational continuity through proactive administration and responsive technical support.',
    deliverables: [
      'Infrastructure monitoring',
      'Network administration',
      'Ongoing technical support',
    ],
    icon: 'server',
  },
  {
    id: 'it-consultancy',
    index: '02',
    title: 'IT Consultancy & Advisory',
    description:
      'Practical technical counsel for organizations evaluating systems architecture, vendor bids, or operational upgrades. Every recommendation is grounded in budget discipline and long-term maintainability.',
    deliverables: [
      'Technology audits',
      'IT procurement advisory',
      'Systems integration planning',
    ],
    icon: 'compass',
  },
  {
    id: 'system-software',
    index: '03',
    title: 'System Software Supply & Support',
    description:
      'Authorized sourcing and deployment of core operating systems and enterprise software platforms. We handle configuration, license compliance, and ongoing update management across your teams.',
    deliverables: [
      'Enterprise software licensing',
      'System deployment and configuration',
      'Lifecycle maintenance',
    ],
    icon: 'layers',
  },
  {
    id: 'hardware-procurement',
    index: '04',
    title: 'Hardware Procurement & Servicing',
    description:
      'Commercial supply, installation, and technical servicing of workstations, servers, and office hardware. We support equipment from initial commissioning through preventative maintenance and component repairs.',
    deliverables: [
      'Workstation and server sourcing',
      'Installation and setup',
      'Preventative maintenance and repairs',
    ],
    icon: 'cpu',
  },
] as const

export const INQUIRY_SERVICE_OPTIONS = [
  'IT Management Solutions',
  'IT Consultancy & Advisory',
  'System Software Supply & Support',
  'Hardware Procurement & Servicing',
  'General Corporate Inquiry',
] as const

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappDigits}`
  if (!message) {
    return base
  }
  return `${base}?text=${encodeURIComponent(message)}`
}

export function getMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
