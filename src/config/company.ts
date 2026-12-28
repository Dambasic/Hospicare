/**
 * Hospicare Health Solutions — Editable Company Configuration
 * -----------------------------------------------------------
 * Update the placeholder contact details below with your verified
 * business phone number, WhatsApp number, email address, and office
 * address before publishing the live website.
 */

export const COMPANY = {
  name: 'Hospicare Health Solutions',
  shortName: 'Hospicare',
  tagline: 'Better Health. Brighter Tomorrow.',
  description:
    'Supplying dependable pharmaceutical products, medical supplies, surgical consumables, and hospital essentials to healthcare professionals, clinics, pharmacies, and institutional buyers.',
  websiteUrl: 'https://hospicarehealthsolutions.com',

  // Editable Contact Placeholders — replace with official details
  contact: {
    phoneDisplay: '+91 [PHONE NUMBER]',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '910000000000', // Digits only with country code, e.g. '9198XXXXXXXX'
    email: 'enquiries@[YOUR-DOMAIN].com',
    addressLine1: '[Street / Building Name]',
    addressLine2: '[Area / Locality]',
    cityStatePin: '[City, State – PIN Code]',
    businessHours: '[Business Hours, e.g. Mon – Sat, 9:30 AM – 6:30 PM]',
  },

  // Placeholder notice flag — set to false once real details are entered
  usingPlaceholderContact: true,

  logo: '/images/brand/hospicare-logo.png',
  defaultWhatsAppMessage:
    'Hello Hospicare Health Solutions, I would like to enquire about your products.',
} as const

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? COMPANY.defaultWhatsAppMessage
  return `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildProductWhatsAppUrl(productName: string, category?: string): string {
  const categoryPart = category ? ` (${category})` : ''
  const message = `Hello Hospicare Health Solutions, I would like to enquire about ${productName}${categoryPart}.`
  return buildWhatsAppUrl(message)
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
