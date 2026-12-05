export type Category = 'flat' | 'shop' | 'house' | 'land'

export type Property = {
  ref: string
  category: Category
  title: string
  location: string
  price: number
  area: number
  areaUnit: 'sq ft' | 'cottah'
  beds?: number
  baths?: number
  blurb: string
  image: string
}

export const categories: { id: Category; label: string; plural: string; intro: string }[] = [
  {
    id: 'flat',
    label: 'Flat',
    plural: 'Flats',
    intro: 'Apartments from compact studios to family penthouses across Kolkata.',
  },
  {
    id: 'shop',
    label: 'Shop',
    plural: 'Shops',
    intro: 'Retail units and showrooms on busy, high-footfall roads.',
  },
  {
    id: 'house',
    label: 'House',
    plural: 'Houses',
    intro: 'Independent houses, villas and townhouses with room to grow.',
  },
  {
    id: 'land',
    label: 'Land',
    plural: 'Land',
    intro: 'Plots measured in cottah, with titles checked before you commit.',
  },
]

export const properties: Property[] = [
  {
    ref: 'SQ-F01',
    category: 'flat',
    title: 'Ballygunge Park 2 BHK',
    location: 'Ballygunge, Kolkata',
    price: 14500000,
    area: 1150,
    areaUnit: 'sq ft',
    beds: 2,
    baths: 2,
    blurb: 'Open-plan living with large windows and a private balcony, minutes from Gariahat.',
    image: '/images/flat-1.png',
  },
  {
    ref: 'SQ-F02',
    category: 'flat',
    title: 'Sector V Studio Apartment',
    location: 'Salt Lake, Bidhannagar',
    price: 3800000,
    area: 480,
    areaUnit: 'sq ft',
    beds: 1,
    baths: 1,
    blurb: 'A bright, efficient home near the IT hub, ideal for first-time buyers and investors.',
    image: '/images/flat-2.png',
  },
  {
    ref: 'SQ-F03',
    category: 'flat',
    title: 'Alipore Skyline Penthouse',
    location: 'Alipore, Kolkata',
    price: 68000000,
    area: 2850,
    areaUnit: 'sq ft',
    beds: 3,
    baths: 3,
    blurb: 'Top-floor residence with a wraparound terrace, lift lobby and covered parking.',
    image: '/images/flat-3.png',
  },
  {
    ref: 'SQ-S01',
    category: 'shop',
    title: 'Park Street Corner Unit',
    location: 'Park Street, Kolkata',
    price: 28000000,
    area: 920,
    areaUnit: 'sq ft',
    baths: 1,
    blurb: 'Corner retail unit with wide glass frontage and steady foot traffic.',
    image: '/images/shop-1.png',
  },
  {
    ref: 'SQ-S02',
    category: 'shop',
    title: 'Gariahat Arcade Boutique',
    location: 'Gariahat, Kolkata',
    price: 9500000,
    area: 420,
    areaUnit: 'sq ft',
    baths: 1,
    blurb: 'Compact unit inside a covered arcade, fitted and ready to trade.',
    image: '/images/shop-2.png',
  },
  {
    ref: 'SQ-S03',
    category: 'shop',
    title: 'Rajarhat Anchor Showroom',
    location: 'Rajarhat, New Town',
    price: 42000000,
    area: 3200,
    areaUnit: 'sq ft',
    baths: 2,
    blurb: 'Large-format showroom with loading access and on-site customer parking.',
    image: '/images/shop-3.png',
  },
  {
    ref: 'SQ-H01',
    category: 'house',
    title: 'New Town Family Home',
    location: 'Action Area II, New Town',
    price: 29000000,
    area: 2400,
    areaUnit: 'sq ft',
    beds: 4,
    baths: 3,
    blurb: 'Independent four-bedroom home with a landscaped garden and covered car park.',
    image: '/images/house-1.png',
  },
  {
    ref: 'SQ-H02',
    category: 'house',
    title: 'Poolside Villa',
    location: 'Joka, South Kolkata',
    price: 75000000,
    area: 4200,
    areaUnit: 'sq ft',
    beds: 5,
    baths: 4,
    blurb: 'Contemporary villa with a private pool, guest suite and generous green space.',
    image: '/images/house-2.png',
  },
  {
    ref: 'SQ-H03',
    category: 'house',
    title: 'Behala Row Townhouse',
    location: 'Behala, Kolkata',
    price: 13500000,
    area: 1650,
    areaUnit: 'sq ft',
    beds: 3,
    baths: 2,
    blurb: 'Modern townhouse on a quiet tree-lined road, close to schools and the metro.',
    image: '/images/house-3.png',
  },
  {
    ref: 'SQ-L01',
    category: 'land',
    title: 'Rajarhat Residential Plot',
    location: 'Rajarhat, New Town',
    price: 7500000,
    area: 3,
    areaUnit: 'cottah',
    blurb: 'Level residential plot with road access and utilities at the boundary.',
    image: '/images/land-1.png',
  },
  {
    ref: 'SQ-L02',
    category: 'land',
    title: 'Sonarpur Gated Plot Layout',
    location: 'Sonarpur, South 24 Parganas',
    price: 5200000,
    area: 4,
    areaUnit: 'cottah',
    blurb: 'Plots in a gated layout with internal roads, drainage and open green areas.',
    image: '/images/land-2.png',
  },
  {
    ref: 'SQ-L03',
    category: 'land',
    title: 'EM Bypass Commercial Parcel',
    location: 'EM Bypass, Kolkata',
    price: 35000000,
    area: 10,
    areaUnit: 'cottah',
    blurb: 'Road-facing parcel on the Bypass, suited to showrooms, offices or warehousing.',
    image: '/images/land-3.png',
  },
]

function trim(value: number) {
  return Number(value.toFixed(2)).toString()
}

// Indian convention: Lakh (1,00,000) and Crore (1,00,00,000).
export function formatPrice(value: number) {
  if (value >= 10_000_000) return `₹${trim(value / 10_000_000)} Cr`
  if (value >= 100_000) return `₹${trim(value / 100_000)} Lakh`
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatArea(property: Pick<Property, 'area' | 'areaUnit'>) {
  return `${property.area.toLocaleString('en-IN')} ${property.areaUnit}`
}

export function getCategory(id: Category) {
  return categories.find((category) => category.id === id)!
}

export function isPropertyRef(value: string) {
  return properties.some((property) => property.ref === value)
}
