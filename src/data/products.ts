import { AMERICAN_REMEDIES_PRODUCTS } from './americanRemediesProducts'
import { SPECIALTY_CARE_PRODUCTS } from './specialtyCareProducts'

export type ProductType = 'pharmaceutical' | 'medical-surgical'

export type CategorySlug =
  | 'pharmaceutical-products'
  | 'pain-relief-muscle-care'
  | 'digestive-care'
  | 'analgesic-antibiotic-care'
  | 'antiviral-allergy-care'
  | 'respiratory-vitamin-care'
  | 'medical-surgical-supplies'
  | 'vascular-access-infusion'
  | 'injection-dispensing'
  | 'infection-control-ppe'
  | 'patient-care-support'
  | 'fluid-therapy-wound-care'
  | 'respiratory-dialysis-supplies'
  | 'ar-tablets'
  | 'ar-capsules'
  | 'ar-oral-powders-sachets'
  | 'ar-syrups'
  | 'ar-special-products'
  | 'ar-injections'
  | 'ar-infusions'
  | 'ar-cold-storage'
  | 'ar-respules-nasal'
  | 'ar-gels-creams'
  | 'ar-suppositories-enema'
  | 'ar-surgical-products'
  | 'ar-export-products'
  | 'ar-oncology-products'

export interface Product {
  id: string
  name: string
  productType: ProductType
  category: string
  categories: CategorySlug[]
  description: string
  composition?: string
  variant?: string
  image: string
  featured?: boolean
  catalogueSource: 'hospicare-pharma' | 'hospicare-medical' | 'american-remedies' | 'specialty-care'
  /** Notes whether packaging artwork is cropped from the supplied catalogue */
  imageKind?: 'catalogue-artwork' | 'studio-product'
}

export interface ShowcaseCategory {
  slug: CategorySlug
  title: string
  shortDescription: string
  image: string
  productType: ProductType
  filterCategories: CategorySlug[]
}

/**
 * Six featured category cards displayed on the Homepage and Categories page.
 */
export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    slug: 'pharmaceutical-products',
    title: 'Pharmaceutical Products',
    shortDescription:
      'Pain relief, digestive care, antibiotics, antiviral, allergy, respiratory, and vitamin formulations.',
    image: '/images/categories/pharmaceutical-products.png',
    productType: 'pharmaceutical',
    filterCategories: [
      'pharmaceutical-products',
      'pain-relief-muscle-care',
      'digestive-care',
      'analgesic-antibiotic-care',
      'antiviral-allergy-care',
      'respiratory-vitamin-care',
    ],
  },
  {
    slug: 'medical-surgical-supplies',
    title: 'Medical & Surgical Supplies',
    shortDescription:
      'IV fluids, medical cotton, woven gauze, bandages, sterile dressings, and surgical consumables.',
    image: '/images/categories/medical-surgical.png',
    productType: 'medical-surgical',
    filterCategories: ['fluid-therapy-wound-care', 'medical-surgical-supplies'],
  },
  {
    slug: 'vascular-access-infusion',
    title: 'Injection & Infusion Supplies',
    shortDescription:
      'IV infusion sets, cannulas, three-way stopcocks, scalp vein sets, disposable syringes, and accessories.',
    image: '/images/categories/injection-infusion.jpg',
    productType: 'medical-surgical',
    filterCategories: ['vascular-access-infusion', 'injection-dispensing'],
  },
  {
    slug: 'infection-control-ppe',
    title: 'Infection Control & PPE',
    shortDescription:
      'Examination gloves, sterile surgical gloves, face masks, head caps, surgical spirit, and sanitizers.',
    image: '/images/categories/infection-control-ppe.png',
    productType: 'medical-surgical',
    filterCategories: ['infection-control-ppe'],
  },
  {
    slug: 'patient-care-support',
    title: 'Patient Care Products',
    shortDescription:
      'Adult diapers, human support belts, delivery pads, urine collection bags, and care consumables.',
    image: '/images/categories/patient-care.png',
    productType: 'medical-surgical',
    filterCategories: ['patient-care-support'],
  },
  {
    slug: 'respiratory-dialysis-supplies',
    title: 'Respiratory & Hospital Essentials',
    shortDescription:
      'Oxygen masks, Venturi kits, dialysis tubes, Ryles tube, hydrogen peroxide, and clinical supplies.',
    image: '/images/categories/respiratory-essentials.png',
    productType: 'medical-surgical',
    filterCategories: ['respiratory-dialysis-supplies'],
  },
]

export const FILTER_CATEGORIES: { slug: 'all' | CategorySlug; label: string; type?: ProductType }[] = [
  { slug: 'all', label: 'All Products' },
  { slug: 'pain-relief-muscle-care', label: 'Pain Relief & Muscle Care', type: 'pharmaceutical' },
  { slug: 'digestive-care', label: 'Digestive Care', type: 'pharmaceutical' },
  { slug: 'analgesic-antibiotic-care', label: 'Analgesic & Antibiotic Care', type: 'pharmaceutical' },
  { slug: 'antiviral-allergy-care', label: 'Antiviral & Allergy Care', type: 'pharmaceutical' },
  { slug: 'respiratory-vitamin-care', label: 'Respiratory & Vitamin Care', type: 'pharmaceutical' },
  { slug: 'vascular-access-infusion', label: 'Vascular Access & Infusion', type: 'medical-surgical' },
  { slug: 'injection-dispensing', label: 'Injection & Dispensing', type: 'medical-surgical' },
  { slug: 'infection-control-ppe', label: 'Infection Control & PPE', type: 'medical-surgical' },
  { slug: 'patient-care-support', label: 'Patient Care & Support', type: 'medical-surgical' },
  { slug: 'fluid-therapy-wound-care', label: 'Fluid Therapy & Wound Care', type: 'medical-surgical' },
  { slug: 'respiratory-dialysis-supplies', label: 'Respiratory, Dialysis & Supplies', type: 'medical-surgical' },
]

/**
 * Complete Hospicare Health Solutions Product Database
 * ----------------------------------------------------
 * - 27 unique Pharmaceutical Products (from 7-page Hospicare pharma catalogue, deduplicated across categories)
 * - 38 unique Medical & Surgical Products (from 8-page Hospicare medical & surgical catalogue)
 * - Total: 65 unique products
 *
 * ZERO MRP, selling prices, or pricing fields are included.
 * Compositions, sizes, and descriptions strictly reflect verified catalogue data.
 */
export const PRODUCTS: Product[] = [
  // ------------------------------------------------------------------
  // PHARMACEUTICAL PRODUCTS — PAIN RELIEF & MUSCLE CARE (Page 2 of 7)
  // ------------------------------------------------------------------
  {
    id: 'dynaflex-spray-75g',
    name: 'Dynaflex Spray 75g',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Topical spray listed under Hospicare Pain Relief & Muscle Care range.',
    variant: '75 g Spray',
    image: '/images/products/dynaflex-spray-75g.png',
    featured: true,
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'megaceclo-p',
    name: 'Megaceclo-P',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    image: '/images/products/megaceclo-p.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'aristo-cetrest',
    name: 'Aristo Cetrest',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    image: '/images/products/aristo-cetrest.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'aristo-pyrimef-spas',
    name: 'Aristo Pyrimef Spas',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    image: '/images/products/aristo-pyrimef-spas.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'aristo-l-cetrest',
    name: 'Aristo L-Cetrest',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    image: '/images/products/aristo-l-cetrest.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'aceflick-plus',
    name: 'Aceflick Plus',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care', 'analgesic-antibiotic-care'],
    description: 'Tablet formulation listed under Pain Relief & Muscle Care and Analgesic Care.',
    composition: 'Aceclofenac + Paracetamol',
    image: '/images/products/aceflick-plus.png',
    featured: true,
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'hilnac-p',
    name: 'Hilnac-P',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care', 'analgesic-antibiotic-care'],
    description: 'Tablet formulation listed under Pain Relief & Muscle Care and Analgesic Care.',
    composition: 'Aceclofenac + Paracetamol',
    image: '/images/products/hilnac-p.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'aceflick-sp',
    name: 'Aceflick SP',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care', 'analgesic-antibiotic-care'],
    description: 'Tablet formulation listed under Pain Relief & Muscle Care and Analgesic Care.',
    composition: 'Aceclofenac + Paracetamol + Serratiopeptidase',
    image: '/images/products/aceflick-sp.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'acesic-sp',
    name: 'Acesic-SP',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    composition: 'Aceclofenac + Paracetamol + Serratiopeptidase',
    image: '/images/products/acesic-sp.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'aceflick-mr',
    name: 'Aceflick MR',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    composition: 'Aceclofenac + Paracetamol + Chlorzoxazone',
    image: '/images/products/aceflick-mr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'hilnac-mr',
    name: 'Hilnac-MR',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    composition: 'Aceclofenac + Paracetamol + Chlorzoxazone',
    image: '/images/products/hilnac-mr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'acecloflick-mr',
    name: 'Acecloflick MR',
    productType: 'pharmaceutical',
    category: 'Pain Relief & Muscle Care',
    categories: ['pharmaceutical-products', 'pain-relief-muscle-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Pain Relief & Muscle Care range.',
    composition: 'Aceclofenac + Paracetamol + Chlorzoxazone',
    image: '/images/products/acecloflick-mr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },

  // ------------------------------------------------------------------
  // PHARMACEUTICAL PRODUCTS — DIGESTIVE CARE (Page 3 of 7)
  // ------------------------------------------------------------------
  {
    id: 'pyzole-dsr',
    name: 'Pyzole-DSR',
    productType: 'pharmaceutical',
    category: 'Digestive Care',
    categories: ['pharmaceutical-products', 'digestive-care'],
    description: 'Tablet formulation listed under Hospicare Digestive Care range.',
    composition: 'Pantoprazole + Domperidone',
    image: '/images/products/pyzole-dsr.png',
    featured: true,
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'ropzole-dsr',
    name: 'Ropzole-DSR',
    productType: 'pharmaceutical',
    category: 'Digestive Care',
    categories: ['pharmaceutical-products', 'digestive-care'],
    description: 'Tablet formulation listed under Hospicare Digestive Care range.',
    composition: 'Pantoprazole + Domperidone',
    image: '/images/products/ropzole-dsr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'pantype-dsr',
    name: 'Pantype DSR',
    productType: 'pharmaceutical',
    category: 'Digestive Care',
    categories: ['pharmaceutical-products', 'digestive-care'],
    description: 'Tablet formulation listed under Hospicare Digestive Care range.',
    composition: 'Pantoprazole + Domperidone',
    image: '/images/products/pantype-dsr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'rabicam-dsr',
    name: 'Rabicam-DSR',
    productType: 'pharmaceutical',
    category: 'Digestive Care',
    categories: ['pharmaceutical-products', 'digestive-care'],
    description: 'Tablet formulation listed under Hospicare Digestive Care range.',
    composition: 'Rabeprazole + Domperidone',
    image: '/images/products/rabicam-dsr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'snurab-dsr',
    name: 'Snurab-DSR',
    productType: 'pharmaceutical',
    category: 'Digestive Care',
    categories: ['pharmaceutical-products', 'digestive-care'],
    description: 'Tablet formulation listed under Hospicare Digestive Care range.',
    composition: 'Rabeprazole + Domperidone',
    image: '/images/products/snurab-dsr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'ribtype-dsr',
    name: 'Ribtype-DSR',
    productType: 'pharmaceutical',
    category: 'Digestive Care',
    categories: ['pharmaceutical-products', 'digestive-care'],
    description: 'Tablet formulation listed under Hospicare Digestive Care range.',
    composition: 'Rabeprazole + Domperidone',
    image: '/images/products/ribtype-dsr.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },

  // ------------------------------------------------------------------
  // PHARMACEUTICAL PRODUCTS — ANTIBIOTIC CARE (Page 4 of 7)
  // (Aceflick Plus, Hilnac-P, Aceflick SP are cross-tagged above)
  // ------------------------------------------------------------------
  {
    id: 'amyclav-625',
    name: 'Amyclav 625',
    productType: 'pharmaceutical',
    category: 'Analgesic & Antibiotic Care',
    categories: ['pharmaceutical-products', 'analgesic-antibiotic-care'],
    description: 'Tablet formulation listed under Hospicare Antibiotic Care range.',
    composition: 'Amoxicillin + Potassium Clavulanate',
    image: '/images/products/amyclav-625.png',
    featured: true,
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'moxyplit-cv-625-lb',
    name: 'Moxyplit CV 625 LB',
    productType: 'pharmaceutical',
    category: 'Analgesic & Antibiotic Care',
    categories: ['pharmaceutical-products', 'analgesic-antibiotic-care'],
    description: 'Tablet formulation listed under Hospicare Antibiotic Care range.',
    composition: 'Amoxicillin + Potassium Clavulanate + Lactic Acid Bacillus',
    image: '/images/products/moxyplit-cv-625-lb.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },

  // ------------------------------------------------------------------
  // PHARMACEUTICAL PRODUCTS — ANTIVIRAL & ALLERGY CARE (Page 5 of 7)
  // ------------------------------------------------------------------
  {
    id: 'waveflu-75',
    name: 'Waveflu-75',
    productType: 'pharmaceutical',
    category: 'Antiviral & Allergy Care',
    categories: ['pharmaceutical-products', 'antiviral-allergy-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Antiviral Care range.',
    composition: 'Oseltamivir 75 mg',
    image: '/images/products/waveflu-75.png',
    featured: true,
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'monclip-lc',
    name: 'Monclip-LC',
    productType: 'pharmaceutical',
    category: 'Antiviral & Allergy Care',
    categories: ['pharmaceutical-products', 'antiviral-allergy-care', 'respiratory-vitamin-care'],
    description: 'Pharmaceutical formulation listed under Allergy Care and Respiratory & Vitamin Care.',
    composition: 'Levocetirizine + Montelukast',
    image: '/images/products/monclip-lc.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'levotair-m',
    name: 'Levotair-M',
    productType: 'pharmaceutical',
    category: 'Antiviral & Allergy Care',
    categories: ['pharmaceutical-products', 'antiviral-allergy-care'],
    description: 'Pharmaceutical formulation listed under Hospicare Allergy Care range.',
    composition: 'Levocetirizine + Montelukast',
    image: '/images/products/levotair-m.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'fedcort-6',
    name: 'Fedcort-6',
    productType: 'pharmaceutical',
    category: 'Antiviral & Allergy Care',
    categories: ['pharmaceutical-products', 'antiviral-allergy-care', 'respiratory-vitamin-care'],
    description: 'Pharmaceutical formulation listed under Corticosteroid and Respiratory & Vitamin Care.',
    composition: 'Deflazacort 6 mg',
    image: '/images/products/fedcort-6.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },

  // ------------------------------------------------------------------
  // PHARMACEUTICAL PRODUCTS — RESPIRATORY & VITAMIN CARE (Page 6 of 7)
  // (Monclip-LC and Fedcort-6 are cross-tagged above)
  // ------------------------------------------------------------------
  {
    id: 'shelok-60k',
    name: 'Shelok-60K',
    productType: 'pharmaceutical',
    category: 'Respiratory & Vitamin Care',
    categories: ['pharmaceutical-products', 'respiratory-vitamin-care'],
    description: 'Vitamin D3 formulation listed under Hospicare Respiratory & Vitamin Care range.',
    composition: 'Cholecalciferol (Vitamin D3) 60,000 IU',
    variant: '60,000 IU',
    image: '/images/products/shelok-60k.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'calostyle-d3',
    name: 'Calostyle D3',
    productType: 'pharmaceutical',
    category: 'Respiratory & Vitamin Care',
    categories: ['pharmaceutical-products', 'respiratory-vitamin-care'],
    description: 'Vitamin D3 formulation listed under Hospicare Respiratory & Vitamin Care range.',
    composition: 'Cholecalciferol (Vitamin D3) 60,000 IU',
    variant: '60,000 IU',
    image: '/images/products/calostyle-d3.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },
  {
    id: 'calcid-6-shot',
    name: 'Calcid-6 Shot',
    productType: 'pharmaceutical',
    category: 'Respiratory & Vitamin Care',
    categories: ['pharmaceutical-products', 'respiratory-vitamin-care'],
    description: 'Oral solution formulation listed under Hospicare Respiratory & Vitamin Care range.',
    composition: 'Vitamin D3 Oral Solution',
    variant: 'Oral Solution',
    image: '/images/products/calcid-6-shot.png',
    catalogueSource: 'hospicare-pharma',
    imageKind: 'catalogue-artwork',
  },

  // ------------------------------------------------------------------
  // MEDICAL & SURGICAL — VASCULAR ACCESS & INFUSION (Page 2 of 8)
  // ------------------------------------------------------------------
  {
    id: 'iv-infusion-sets',
    name: 'IV Infusion Sets',
    productType: 'medical-surgical',
    category: 'Vascular Access & Infusion',
    categories: ['medical-surgical-supplies', 'vascular-access-infusion'],
    description: 'Complete gravity infusion tubing with drip chamber and flow control.',
    image: '/images/products/iv-infusion-sets.png',
    featured: true,
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'iv-cannulas',
    name: 'IV Cannulas',
    productType: 'medical-surgical',
    category: 'Vascular Access & Infusion',
    categories: ['medical-surgical-supplies', 'vascular-access-infusion'],
    description: 'Peripheral venous catheter with winged hub and protective cover.',
    image: '/images/products/iv-cannulas.png',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'three-way-stopcocks',
    name: 'Three-Way Stopcocks',
    productType: 'medical-surgical',
    category: 'Vascular Access & Infusion',
    categories: ['medical-surgical-supplies', 'vascular-access-infusion'],
    description: 'Multi-port valve connector for controlled fluid line routing.',
    image: '/images/products/three-way-stopcocks.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'scalp-vein-sets',
    name: 'Scalp Vein Sets',
    productType: 'medical-surgical',
    category: 'Vascular Access & Infusion',
    categories: ['medical-surgical-supplies', 'vascular-access-infusion'],
    description: 'Winged butterfly infusion set with flexible extension tubing.',
    image: '/images/products/scalp-vein-sets.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'iv-line-accessories',
    name: 'IV Line Accessories',
    productType: 'medical-surgical',
    category: 'Vascular Access & Infusion',
    categories: ['medical-surgical-supplies', 'vascular-access-infusion'],
    description: 'Connectors, caps, and extension lines for infusion assemblies.',
    image: '/images/products/iv-line-accessories.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'cannula-fixation-products',
    name: 'Cannula Fixation Products',
    productType: 'medical-surgical',
    category: 'Vascular Access & Infusion',
    categories: ['medical-surgical-supplies', 'vascular-access-infusion'],
    description: 'Adhesive dressings and securement strips for IV site protection.',
    image: '/images/products/cannula-fixation-products.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'iv-switches',
    name: 'IV Switches',
    productType: 'medical-surgical',
    category: 'Vascular Access & Infusion',
    categories: ['medical-surgical-supplies', 'vascular-access-infusion'],
    description: 'Inline switching valves for managing fluid delivery pathways.',
    image: '/images/products/iv-switches-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },

  // ------------------------------------------------------------------
  // MEDICAL & SURGICAL — INJECTION & DISPENSING (Page 3 of 8)
  // ------------------------------------------------------------------
  {
    id: 'disposable-syringes-2ml',
    name: 'Disposable Syringes – 2 ml',
    productType: 'medical-surgical',
    category: 'Injection & Dispensing',
    categories: ['medical-surgical-supplies', 'injection-dispensing'],
    description: 'Sterile single-use 2 ml syringe with clear graduated barrel.',
    variant: 'Size: 2 ml',
    image: '/images/products/disposable-syringes-2ml.png',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'disposable-syringes-5ml',
    name: 'Disposable Syringes – 5 ml',
    productType: 'medical-surgical',
    category: 'Injection & Dispensing',
    categories: ['medical-surgical-supplies', 'injection-dispensing'],
    description: 'Sterile single-use 5 ml syringe with easy-read scale markings.',
    variant: 'Size: 5 ml',
    image: '/images/products/disposable-syringes-5ml.png',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'disposable-syringes-10ml',
    name: 'Disposable Syringes – 10 ml',
    productType: 'medical-surgical',
    category: 'Injection & Dispensing',
    categories: ['medical-surgical-supplies', 'injection-dispensing'],
    description: 'Sterile single-use 10 ml syringe for clinical fluid administration.',
    variant: 'Size: 10 ml',
    image: '/images/products/disposable-syringes-10ml-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'injection-accessories',
    name: 'Injection Accessories',
    productType: 'medical-surgical',
    category: 'Injection & Dispensing',
    categories: ['medical-surgical-supplies', 'injection-dispensing'],
    description: 'Sterile needles and prep accessories supporting injection care.',
    image: '/images/products/injection-accessories-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },

  // ------------------------------------------------------------------
  // MEDICAL & SURGICAL — INFECTION CONTROL & PPE (Page 4 of 8)
  // ------------------------------------------------------------------
  {
    id: 'examination-gloves-white',
    name: 'Examination Gloves – White',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Disposable medical examination gloves in white.',
    variant: 'Colour: White',
    image: '/images/products/examination-gloves-white-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'examination-gloves-blue',
    name: 'Examination Gloves – Blue',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Disposable medical examination gloves in blue.',
    variant: 'Colour: Blue',
    image: '/images/products/examination-gloves-blue.png',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'sterile-surgical-gloves',
    name: 'Sterile Surgical Gloves',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Individually packed sterile gloves for surgical procedures.',
    variant: 'Sizes: 6, 7, 7.5',
    image: '/images/products/sterile-surgical-gloves.jpg',
    featured: true,
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'disposable-face-masks',
    name: 'Disposable Face Masks',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Single-use medical face masks for routine clinical care.',
    image: '/images/products/disposable-face-masks.png',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'disposable-head-caps',
    name: 'Disposable Head Caps',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Lightweight disposable head covers for clinical environments.',
    image: '/images/products/disposable-head-caps.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'surgical-spirit',
    name: 'Surgical Spirit',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Antiseptic spirit solution for skin preparation and clinical use.',
    image: '/images/products/surgical-spirit.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'hand-sanitizers',
    name: 'Hand Sanitizers',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Clinical hand hygiene sanitizer for healthcare settings.',
    image: '/images/products/hand-sanitizers.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'medical-adhesive-tape',
    name: 'Medical Adhesive Tape / Easy Fix',
    productType: 'medical-surgical',
    category: 'Infection Control & PPE',
    categories: ['medical-surgical-supplies', 'infection-control-ppe'],
    description: 'Medical adhesive roll tape and Easy Fix fixation tape.',
    image: '/images/products/medical-adhesive-tape-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },

  // ------------------------------------------------------------------
  // MEDICAL & SURGICAL — PATIENT CARE & SUPPORT (Page 5 of 8)
  // ------------------------------------------------------------------
  {
    id: 'adult-diapers',
    name: 'Adult Diapers',
    productType: 'medical-surgical',
    category: 'Patient Care & Support',
    categories: ['medical-surgical-supplies', 'patient-care-support'],
    description: 'Absorbent disposable briefs for adult incontinence care.',
    variant: 'Sizes: Medium, Large, Extra Large',
    image: '/images/products/adult-diapers-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'human-support-belts',
    name: 'Human Support Belts',
    productType: 'medical-surgical',
    category: 'Patient Care & Support',
    categories: ['medical-surgical-supplies', 'patient-care-support'],
    description: 'Wearable medical support belts for body stabilization.',
    image: '/images/products/human-support-belts.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'delivery-pads',
    name: 'Delivery Pads',
    productType: 'medical-surgical',
    category: 'Patient Care & Support',
    categories: ['medical-surgical-supplies', 'patient-care-support'],
    description: 'Disposable absorbent pads for maternity and delivery care.',
    image: '/images/products/delivery-pads.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'urine-collection-bags',
    name: 'Urine Collection Bags',
    productType: 'medical-surgical',
    category: 'Patient Care & Support',
    categories: ['medical-surgical-supplies', 'patient-care-support'],
    description: 'Graduated medical collection bags with drainage tubing.',
    image: '/images/products/urine-collection-bags.png',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'patient-care-consumables',
    name: 'Patient Care Consumables',
    productType: 'medical-surgical',
    category: 'Patient Care & Support',
    categories: ['medical-surgical-supplies', 'patient-care-support'],
    description: 'Essential patient care consumables for hospital and clinic routines.',
    image: '/images/products/patient-care-consumables.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },

  // ------------------------------------------------------------------
  // MEDICAL & SURGICAL — FLUID THERAPY & WOUND CARE (Page 6 of 8)
  // ------------------------------------------------------------------
  {
    id: 'normal-saline-ns',
    name: 'Normal Saline (NS)',
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: '0.9% Sodium Chloride intravenous fluid solution.',
    composition: '0.9% Sodium Chloride',
    variant: 'Pack: 500 ml',
    image: '/images/products/normal-saline-ns.png',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'dns',
    name: 'DNS',
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: 'Dextrose Normal Saline intravenous fluid solution.',
    composition: 'Dextrose Normal Saline',
    image: '/images/products/dns-iv-fluid.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'ringers-lactate-rl',
    name: "Ringer's Lactate (RL)",
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: "Ringer's Lactate intravenous fluid solution.",
    image: '/images/products/ringers-lactate-rl-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'medical-cotton',
    name: 'Medical Cotton',
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: 'Absorbent medical cotton rolls for clinical and dressing care.',
    variant: 'Packs: 10–400 gm',
    image: '/images/products/medical-cotton-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'cotton-gauze',
    name: 'Cotton Gauze',
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: 'Woven cotton gauze fabric for wound care and padding.',
    image: '/images/products/cotton-gauze.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'cotton-bandages',
    name: 'Cotton Bandages',
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: 'Rolled cotton bandages for securing dressings and support.',
    image: '/images/products/cotton-bandages.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'medical-dressings',
    name: 'Medical Dressings',
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: 'Sterile wound dressings for covering and protecting wounds.',
    image: '/images/products/medical-dressings.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'surgical-consumables',
    name: 'Surgical Consumables',
    productType: 'medical-surgical',
    category: 'Fluid Therapy & Wound Care',
    categories: ['medical-surgical-supplies', 'fluid-therapy-wound-care'],
    description: 'Related surgical consumables for clinical and wound procedures.',
    image: '/images/products/surgical-consumables.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },

  // ------------------------------------------------------------------
  // MEDICAL & SURGICAL — RESPIRATORY, DIALYSIS & SUPPLIES (Page 7 of 8)
  // ------------------------------------------------------------------
  {
    id: 'oxygen-masks',
    name: 'Oxygen Masks',
    productType: 'medical-surgical',
    category: 'Respiratory, Dialysis & Supplies',
    categories: ['medical-surgical-supplies', 'respiratory-dialysis-supplies'],
    description: 'Medical oxygen delivery mask with supply tubing.',
    image: '/images/products/oxygen-masks.png',
    featured: true,
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'venturi-kits',
    name: 'Venturi Kits',
    productType: 'medical-surgical',
    category: 'Respiratory, Dialysis & Supplies',
    categories: ['medical-surgical-supplies', 'respiratory-dialysis-supplies'],
    description: 'Venturi oxygen mask kit for controlled oxygen delivery.',
    image: '/images/products/venturi-kits-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'dialysis-tubes',
    name: 'Dialysis Tubes',
    productType: 'medical-surgical',
    category: 'Respiratory, Dialysis & Supplies',
    categories: ['medical-surgical-supplies', 'respiratory-dialysis-supplies'],
    description: 'Medical dialysis tubing for extracorporeal fluid circuits.',
    image: '/images/products/dialysis-tubes-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'hydrogen-peroxide',
    name: 'Hydrogen Peroxide',
    productType: 'medical-surgical',
    category: 'Respiratory, Dialysis & Supplies',
    categories: ['medical-surgical-supplies', 'respiratory-dialysis-supplies'],
    description: 'Medical hydrogen peroxide solution in protective bottle.',
    image: '/images/products/hydrogen-peroxide-gen.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'additional-medical-consumables',
    name: 'Additional Medical Consumables',
    productType: 'medical-surgical',
    category: 'Respiratory, Dialysis & Supplies',
    categories: ['medical-surgical-supplies', 'respiratory-dialysis-supplies'],
    description: 'Supplementary medical consumables for hospital and clinic use.',
    image: '/images/products/additional-medical-consumables.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
  {
    id: 'ryles-tube',
    name: 'Ryles Tube',
    productType: 'medical-surgical',
    category: 'Respiratory, Dialysis & Supplies',
    categories: ['medical-surgical-supplies', 'respiratory-dialysis-supplies'],
    description:
      "Thin, flexible medical tube inserted through the nose, down the oesophagus and into the stomach.",
    image: '/images/products/ryles-tube.jpg',
    catalogueSource: 'hospicare-medical',
    imageKind: 'studio-product',
  },
]

export const AR_FILTER_CATEGORIES: { slug: CategorySlug; label: string }[] = [
  { slug: 'ar-tablets', label: 'Tablets' },
  { slug: 'ar-capsules', label: 'Capsules' },
  { slug: 'ar-oral-powders-sachets', label: 'Oral Powders & Sachets' },
  { slug: 'ar-syrups', label: 'Syrups' },
  { slug: 'ar-special-products', label: 'Special Products' },
  { slug: 'ar-injections', label: 'Injections' },
  { slug: 'ar-infusions', label: 'Infusions' },
  { slug: 'ar-cold-storage', label: 'Special & Cold-Storage' },
  { slug: 'ar-respules-nasal', label: 'Respules & Nasal Sprays' },
  { slug: 'ar-gels-creams', label: 'Gels & Creams' },
  { slug: 'ar-suppositories-enema', label: 'Suppositories & Enema' },
  { slug: 'ar-surgical-products', label: 'Surgical Products' },
  { slug: 'ar-export-products', label: 'Export Products' },
  { slug: 'ar-oncology-products', label: 'Oncology Products' },
]

export const ALL_PRODUCTS: Product[] = [
  ...PRODUCTS,
  ...SPECIALTY_CARE_PRODUCTS,
  ...AMERICAN_REMEDIES_PRODUCTS,
]

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id)
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = ALL_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  )
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit)
  }
  const sameType = ALL_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.category !== product.category &&
      p.productType === product.productType
  )
  return [...sameCategory, ...sameType].slice(0, limit)
}
