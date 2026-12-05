export type Category = 'flat' | 'shop' | 'house' | 'land'

export type Property = {
  ref: string
  category: Category
  title: string
  location: string
  price: number
  area: number
  areaUnit: 'm²' | 'acres'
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
    intro: 'Apartments from compact studios to family penthouses.',
  },
  {
    id: 'shop',
    label: 'Shop',
    plural: 'Shops',
    intro: 'Retail units and commercial frontage in busy, walkable streets.',
  },
  {
    id: 'house',
    label: 'House',
    plural: 'Houses',
    intro: 'Detached and semi-detached homes with room to grow.',
  },
  {
    id: 'land',
    label: 'Land',
    plural: 'Land',
    intro: 'Surveyed plots with clear titles, ready to build on.',
  },
]

export const properties: Property[] = [
  {
    ref: 'SQ-F01',
    category: 'flat',
    title: 'Harbour View Two-Bedroom',
    location: 'Waterfront District',
    price: 245000,
    area: 96,
    areaUnit: 'm²',
    beds: 2,
    baths: 2,
    blurb: 'Open-plan living with floor-to-ceiling windows and a private balcony.',
    image: '/images/flat-1.png',
  },
  {
    ref: 'SQ-F02',
    category: 'flat',
    title: 'Linden Court Studio',
    location: 'Old Town',
    price: 118000,
    area: 48,
    areaUnit: 'm²',
    beds: 1,
    baths: 1,
    blurb: 'A bright, efficient studio close to transit, ideal for first-time buyers.',
    image: '/images/flat-2.png',
  },
  {
    ref: 'SQ-F03',
    category: 'flat',
    title: 'Skyline Penthouse',
    location: 'Central Business District',
    price: 520000,
    area: 184,
    areaUnit: 'm²',
    beds: 3,
    baths: 3,
    blurb: 'Top-floor residence with a wraparound terrace and concierge service.',
    image: '/images/flat-3.png',
  },
  {
    ref: 'SQ-S01',
    category: 'shop',
    title: 'Market Street Corner Unit',
    location: 'Market Street',
    price: 310000,
    area: 85,
    areaUnit: 'm²',
    baths: 1,
    blurb: 'Corner retail unit with double glazed frontage and heavy foot traffic.',
    image: '/images/shop-1.png',
  },
  {
    ref: 'SQ-S02',
    category: 'shop',
    title: 'Arcade Boutique Space',
    location: 'Central Arcade',
    price: 175000,
    area: 52,
    areaUnit: 'm²',
    baths: 1,
    blurb: 'Compact unit inside a covered arcade, fitted and ready to trade.',
    image: '/images/shop-2.png',
  },
  {
    ref: 'SQ-S03',
    category: 'shop',
    title: 'Retail Park Anchor Store',
    location: 'Northgate Retail Park',
    price: 640000,
    area: 320,
    areaUnit: 'm²',
    baths: 2,
    blurb: 'Large-format store with loading bay and on-site customer parking.',
    image: '/images/shop-3.png',
  },
  {
    ref: 'SQ-H01',
    category: 'house',
    title: 'Willow Lane Family Home',
    location: 'Greenfield Estate',
    price: 395000,
    area: 210,
    areaUnit: 'm²',
    beds: 4,
    baths: 3,
    blurb: 'Detached four-bedroom home with a landscaped garden and double garage.',
    image: '/images/house-1.png',
  },
  {
    ref: 'SQ-H02',
    category: 'house',
    title: 'Cedar Court Townhouse',
    location: 'Riverside',
    price: 285000,
    area: 148,
    areaUnit: 'm²',
    beds: 3,
    baths: 2,
    blurb: 'Modern townhouse across three floors with a roof terrace.',
    image: '/images/house-2.png',
  },
  {
    ref: 'SQ-H03',
    category: 'house',
    title: 'Hillcrest Villa',
    location: 'Hillcrest',
    price: 780000,
    area: 340,
    areaUnit: 'm²',
    beds: 5,
    baths: 4,
    blurb: 'Contemporary villa with a pool, guest suite and panoramic views.',
    image: '/images/house-3.png',
  },
  {
    ref: 'SQ-L01',
    category: 'land',
    title: 'Meadow Ridge Plot',
    location: 'Meadow Ridge',
    price: 95000,
    area: 0.5,
    areaUnit: 'acres',
    blurb: 'Level residential plot with road access and utilities at the boundary.',
    image: '/images/land-1.png',
  },
  {
    ref: 'SQ-L02',
    category: 'land',
    title: 'Commerce Way Development Land',
    location: 'Commerce Way',
    price: 420000,
    area: 2.4,
    areaUnit: 'acres',
    blurb: 'Zoned for mixed commercial use on a main arterial road.',
    image: '/images/land-2.png',
  },
  {
    ref: 'SQ-L03',
    category: 'land',
    title: 'Lakeside Estate Parcel',
    location: 'Lakeside',
    price: 230000,
    area: 1.2,
    areaUnit: 'acres',
    blurb: 'Gently sloping parcel overlooking the water with a clear title.',
    image: '/images/land-3.png',
  },
]

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatArea(property: Pick<Property, 'area' | 'areaUnit'>) {
  return `${property.area} ${property.areaUnit}`
}

export function getCategory(id: Category) {
  return categories.find((category) => category.id === id)!
}

export function isPropertyRef(value: string) {
  return properties.some((property) => property.ref === value)
}
