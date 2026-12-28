export interface PartnerBrand {
  id: string
  name: string
  group: 'medical-surgical' | 'branded-innovator' | 'generic' | 'branded-generic'
  logo?: string
  note?: string
  verifiedArtwork?: boolean
}

/**
 * Verified associated & recognized brands sourced from:
 * - Hospicare Medical & Surgical Supplies Catalogue (Page 8 of 8)
 * - Hospicare Pharmaceutical Products Catalogue (Page 7 of 7)
 *
 * Notice: No fabricated logos are created. Where an official logo file was not
 * supplied separately, a clean typographic wordmark is shown for recognition.
 * External companies (American Remedies, Hetero Healthcare, Senores) are kept
 * strictly separate until their relationship is confirmed.
 */
export const PARTNER_BRANDS: PartnerBrand[] = [
  // Medical & Surgical Brands (Page 8 of 8 — extracted official logos where supplied)
  { id: 'polymed', name: 'Polymed', group: 'medical-surgical', logo: '/images/brands/polymed.jpg', verifiedArtwork: true },
  { id: 'romsons', name: 'Romsons', group: 'medical-surgical', logo: '/images/brands/romsons.png', verifiedArtwork: true },
  { id: 'nipro', name: 'Nipro', group: 'medical-surgical', logo: '/images/brands/nipro.png', verifiedArtwork: true },
  { id: 'volex', name: 'Volex Technologies', group: 'medical-surgical', logo: '/images/brands/volex.jpg', verifiedArtwork: true },
  { id: 'nulife', name: 'NuLife', group: 'medical-surgical', logo: '/images/brands/nulife.jpg', verifiedArtwork: true },
  { id: 'ucare', name: 'Ucare', group: 'medical-surgical', logo: '/images/brands/ucare.png', verifiedArtwork: true },
  { id: 'enova-care', name: 'Enova Care', group: 'medical-surgical', logo: '/images/brands/enova-care.jpg', verifiedArtwork: true },
  { id: 'prime', name: 'Prime Pharmaceuticals', group: 'medical-surgical', logo: '/images/brands/prime.png', verifiedArtwork: true },
  { id: 'flamingo', name: 'Flamingo', group: 'medical-surgical', logo: '/images/brands/flamingo.png', verifiedArtwork: true },
  { id: 'lifewear', name: 'LifeWear', group: 'medical-surgical', logo: '/images/brands/lifewear.png', verifiedArtwork: true },
  { id: 'tynor', name: 'Tynor', group: 'medical-surgical', logo: '/images/brands/tynor.png', verifiedArtwork: true },
  { id: 'utech', name: 'UTECH Products', group: 'medical-surgical', logo: '/images/brands/utech.png', verifiedArtwork: true },
  { id: 'janssen', name: 'Janssen', group: 'medical-surgical', logo: '/images/brands/janssen.png', verifiedArtwork: true },
  { id: 'mk-pharma', name: 'MK Pharmaceuticals', group: 'medical-surgical', logo: '/images/brands/mk-pharma.jpg', verifiedArtwork: true },
  { id: 'dispo-van', name: 'Dispo Van', group: 'medical-surgical', logo: '/images/brands/dispo-van.jpg', verifiedArtwork: true },
  { id: 'hmd', name: 'HMD', group: 'medical-surgical', logo: '/images/brands/hmd.jpg', verifiedArtwork: true },
  { id: 'sapty', name: 'Sapty', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'para', name: 'Para', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'iltz', name: 'ILTZ', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'abbries', name: 'Abbries', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'mumata', name: 'Mumata HealthCare', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'ambe-medical', name: 'Ambe Medical', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'oswal', name: 'Oswal', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'top', name: 'Top', group: 'medical-surgical', verifiedArtwork: false },
  { id: 'sakhi', name: 'Sakhi', group: 'medical-surgical', verifiedArtwork: false },

  // Pharmaceutical Brands — Branded / Innovator (Page 7 of 7)
  { id: 'pfizer', name: 'Pfizer', group: 'branded-innovator' },
  { id: 'sun-pharma', name: 'Sun Pharma', group: 'branded-innovator' },
  { id: 'novartis', name: 'Novartis', group: 'branded-innovator' },
  { id: 'gsk', name: 'GSK', group: 'branded-innovator' },
  { id: 'merck', name: 'Merck', group: 'branded-innovator' },
  { id: 'astrazeneca', name: 'AstraZeneca', group: 'branded-innovator' },

  // Pharmaceutical Brands — Generic (Page 7 of 7)
  { id: 'dr-reddys', name: "Dr. Reddy's", group: 'generic' },
  { id: 'cipla', name: 'Cipla', group: 'generic' },
  { id: 'lupin', name: 'Lupin', group: 'generic' },
  { id: 'alkem', name: 'Alkem', group: 'generic' },
  { id: 'mankind', name: 'Mankind Pharma', group: 'generic' },
  { id: 'micro-labs', name: 'Micro Labs', group: 'generic' },

  // Pharmaceutical Brands — Branded Generics (Page 7 of 7)
  { id: 'zydus', name: 'Zydus', group: 'branded-generic' },
  { id: 'intas', name: 'Intas', group: 'branded-generic' },
  { id: 'abbott', name: 'Abbott', group: 'branded-generic' },
  { id: 'ipca', name: 'Ipca', group: 'branded-generic' },
  { id: 'fresenius-kabi', name: 'Fresenius Kabi', group: 'branded-generic' },
  { id: 'claris', name: 'Claris Lifesciences', group: 'branded-generic' },
  { id: 'venus-remedies', name: 'Venus Remedies', group: 'branded-generic' },
  { id: 'albert-david', name: 'Albert David', group: 'branded-generic' },
]

export const BRAND_GROUP_META = {
  'medical-surgical': {
    title: 'Medical & Surgical Brands',
    subtitle: 'Recognized medical device and surgical consumable brands featured in our supplies catalogue.',
  },
  'branded-innovator': {
    title: 'Branded / Innovator',
    subtitle: 'Global innovator pharmaceutical organizations represented across healthcare supply channels.',
  },
  generic: {
    title: 'Generic',
    subtitle: 'Widely recognized pharmaceutical manufacturers offering essential generic formulations.',
  },
  'branded-generic': {
    title: 'Branded Generics',
    subtitle: 'Established specialty and branded generic healthcare companies.',
  },
} as const
