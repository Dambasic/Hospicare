/**
 * Separate Third-Party Catalogues Archive (NOT PUBLISHED on Hospicare product pages)
 * ---------------------------------------------------------------------------------
 * Per project governance rules, products belonging to external pharmaceutical
 * companies must NOT be automatically attributed to Hospicare Health Solutions.
 *
 * Keep these entries isolated here until formal distribution relationships are
 * confirmed and approved for public display.
 *
 * NOTE: Zero MRP, selling prices, or pricing information are stored here.
 */

export interface ExternalCatalogueSource {
  id: string
  companyName: string
  sourceFile: string
  totalPages?: number
  status: 'pending-verification'
  notes: string
  sampleProductGroups?: string[]
}

export const SEPARATE_THIRD_PARTY_CATALOGUES: ExternalCatalogueSource[] = [
  {
    id: 'american-remedies',
    companyName: 'American Remedies',
    sourceFile: 'Digital Catalogue Oct 2026 with MRP.pdf',
    totalPages: 120,
    status: 'pending-verification',
    notes:
      'Separate 120-page pharmaceutical catalogue belonging to American Remedies. Excluded from the public Hospicare Health Solutions product catalogue until distribution authorization is confirmed. All MRP values excluded.',
  },
  {
    id: 'hetero-healthcare',
    companyName: 'Hetero Healthcare (Speciality Care)',
    sourceFile: 'Supplied Speciality Care reference sheets (2 images)',
    status: 'pending-verification',
    notes:
      'Separate pharmaceutical company reference posters showing specialty care injectables and formulations (e.g. Kupen, Kupen-SB, Hetexone, Kepime SB, Hetfaro, Yesom, Zylpan, Kuzet, Teicogram, Vorior, Hetparin, Hetalbu, Ighet). Not attributed to Hospicare as manufacturer.',
    sampleProductGroups: [
      'Critical Care & Carbapenems / Cephalosporins',
      'Antifungal & Antiviral Formulations',
      'Gastroenterology & Specialty Injectables',
      'Biologics, Albumin & Immunoglobulins',
    ],
  },
  {
    id: 'senores-pharmaceuticals',
    companyName: 'Senores Pharmaceuticals Limited',
    sourceFile: 'Supplied product reference sheets (2 images)',
    status: 'pending-verification',
    notes:
      'Separate pharmaceutical company reference sheets (e.g. Senfluclox, Senpoly/Plus, Sencolis, Senocycline, Senoplanin, Aztreosen, Senopenum, Cefosentum, Senotaz 4.5, Senovan, Senovir, Trasendol, Senosetron, Seneso, Senprazole, Rabsenole, Immunosen, Senumin, Senoxaparin, Senohep, Sentramic). Not attributed to Hospicare as manufacturer.',
    sampleProductGroups: [
      'Antibacterial / Antibiotic Injectables',
      'Antiviral, Analgesic & Antiemetic',
      'Proton-Pump Inhibitors',
      'Immune Globulins, Volume Expanders & Critical Care',
    ],
  },
]
