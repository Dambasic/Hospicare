/**
 * Hospicare Health Solutions — Official Company Configuration
 */

export interface ContactPerson {
  name: string
  phoneDisplay: string
  phoneHref: string
  whatsappNumber: string
}

export const COMPANY = {
  name: 'Hospicare Health Solutions',
  shortName: 'Hospicare',
  tagline: 'Better Health. Brighter Tomorrow.',
  description:
    'Supplying dependable pharmaceutical products, medical supplies, surgical consumables, and hospital essentials to healthcare professionals, clinics, pharmacies, and institutional buyers.',
  websiteUrl: 'https://hospicarehealthsolutions.com',

  contact: {
    contacts: [
      {
        name: 'Devashish Raut',
        phoneDisplay: '+91 91123 36535',
        phoneHref: 'tel:+919112336535',
        whatsappNumber: '919112336535',
      },
      {
        name: 'Tanay Utekar',
        phoneDisplay: '+91 72760 46461',
        phoneHref: 'tel:+917276046461',
        whatsappNumber: '917276046461',
      },
    ] as ContactPerson[],
    phoneDisplay: '+91 91123 36535',
    phoneHref: 'tel:+919112336535',
    whatsappNumber: '917276046461', // Primary WhatsApp redirect (+91 72760 46461)
    email: 'hospicarehealthsolutions@gmail.com',
  },

  usingPlaceholderContact: false,

  logo: '/images/brand/hospicare-logo.png',
  defaultWhatsAppMessage:
    'Hello Hospicare Health Solutions, I would like to enquire about your products.',
} as const

export function buildWhatsAppUrl(
  customMessage?: string,
  whatsappNumber: string = COMPANY.contact.whatsappNumber
): string {
  const message = customMessage ?? COMPANY.defaultWhatsAppMessage
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildProductWhatsAppUrl(productName: string, category?: string): string {
  const categoryPart = category ? ` (${category})` : ''
  const message = `Hello Hospicare Health Solutions, I would like to enquire about ${productName}${categoryPart}.`
  return buildWhatsAppUrl(message)
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
