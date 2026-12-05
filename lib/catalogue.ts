export type CategorySlug = 'flats' | 'shops' | 'houses' | 'land'

export type Property = {
  id: string
  title: string
  location: string
  image: string
  area: string
  configuration: string
  status: string
  highlights: string[]
}

export type Category = {
  slug: CategorySlug
  name: string
  segment: 'Residential' | 'Commercial' | 'Residential & Commercial'
  tagline: string
  description: string
  cover: string
  properties: Property[]
}

export const company = {
  name: 'Squarify',
  promise: 'Consultant for all your residential and commercial needs',
  email: 'hello@squarify.com',
  phone: '+00 000 000 0000',
}

export const categories: Category[] = [
  {
    slug: 'flats',
    name: 'Flats',
    segment: 'Residential',
    tagline: 'Apartments built around the way you live.',
    description:
      'From compact studios to spacious family apartments, our flats are selected for light, layout and location. Every listing is verified before it reaches this catalogue.',
    cover: '/images/flat-1.png',
    properties: [
      {
        id: 'flat-skyline-3bhk',
        title: 'Skyline Residency',
        location: 'City Centre',
        image: '/images/flat-1.png',
        area: '1,650 sq.ft',
        configuration: '3 Bedroom',
        status: 'Ready to move',
        highlights: ['City-view balcony', 'Covered parking', '24/7 security'],
      },
      {
        id: 'flat-oakwood-2bhk',
        title: 'Oakwood Heights',
        location: 'Lakeside District',
        image: '/images/flat-2.png',
        area: '1,120 sq.ft',
        configuration: '2 Bedroom',
        status: 'Under construction',
        highlights: ['Open kitchen', 'Clubhouse & gym', 'Power backup'],
      },
      {
        id: 'flat-linden-studio',
        title: 'Linden Studios',
        location: 'University Quarter',
        image: '/images/flat-3.png',
        area: '540 sq.ft',
        configuration: 'Studio',
        status: 'Ready to move',
        highlights: ['Fully furnished', 'Metro nearby', 'High rental yield'],
      },
    ],
  },
  {
    slug: 'shops',
    name: 'Shops',
    segment: 'Commercial',
    tagline: 'Storefronts where footfall meets visibility.',
    description:
      'High-street units, mall frontage and showroom spaces for retailers, clinics, cafés and service businesses. We help you weigh footfall, frontage and rental potential.',
    cover: '/images/shop-1.png',
    properties: [
      {
        id: 'shop-highstreet-unit',
        title: 'High Street Retail Unit',
        location: 'Main Market Road',
        image: '/images/shop-1.png',
        area: '820 sq.ft',
        configuration: 'Ground floor',
        status: 'Available now',
        highlights: ['Full glass frontage', 'Corner visibility', 'Ready for fit-out'],
      },
      {
        id: 'shop-arcade-row',
        title: 'Central Arcade Shops',
        location: 'Business Park',
        image: '/images/shop-2.png',
        area: '350 – 600 sq.ft',
        configuration: 'Multiple units',
        status: 'Pre-launch',
        highlights: ['Pedestrian promenade', 'Shared parking', 'Anchor tenants'],
      },
      {
        id: 'shop-corner-showroom',
        title: 'Corner Showroom',
        location: 'Ring Road Junction',
        image: '/images/shop-3.png',
        area: '2,400 sq.ft',
        configuration: 'Double height',
        status: 'Available now',
        highlights: ['Double-height ceiling', 'Signage rights', 'Loading access'],
      },
    ],
  },
  {
    slug: 'houses',
    name: 'Houses',
    segment: 'Residential',
    tagline: 'Independent homes with room to grow.',
    description:
      'Villas, townhouses and independent family homes with private outdoor space. We guide you from shortlisting and site visits through to documentation and handover.',
    cover: '/images/house-1.png',
    properties: [
      {
        id: 'house-cedar-villa',
        title: 'Cedar Court Villa',
        location: 'Green Valley',
        image: '/images/house-1.png',
        area: '3,200 sq.ft',
        configuration: '4 Bedroom',
        status: 'Ready to move',
        highlights: ['Private lawn', 'Two-car driveway', 'Gated community'],
      },
      {
        id: 'house-poolside-villa',
        title: 'Poolside Residence',
        location: 'Hillcrest Estate',
        image: '/images/house-2.png',
        area: '4,100 sq.ft',
        configuration: '5 Bedroom',
        status: 'Ready to move',
        highlights: ['Private pool', 'Landscaped garden', 'Home office'],
      },
      {
        id: 'house-brook-townhouse',
        title: 'Brookside Townhouses',
        location: 'Old Town',
        image: '/images/house-3.png',
        area: '2,050 sq.ft',
        configuration: '3 Bedroom',
        status: 'Under construction',
        highlights: ['Tree-lined street', 'Front garden', 'Schools nearby'],
      },
    ],
  },
  {
    slug: 'land',
    name: 'Land',
    segment: 'Residential & Commercial',
    tagline: 'Clear-title plots ready for your plans.',
    description:
      'Residential plots, gated plotted developments and commercial land parcels. Every plot is checked for clear title, approvals and road access before we recommend it.',
    cover: '/images/land-1.png',
    properties: [
      {
        id: 'land-meadow-plot',
        title: 'Meadow View Plot',
        location: 'Outer Ring Road',
        image: '/images/land-1.png',
        area: '2,400 sq.ft',
        configuration: 'Residential plot',
        status: 'Clear title',
        highlights: ['Paved road access', 'Boundary marked', 'Utilities nearby'],
      },
      {
        id: 'land-greenfield-layout',
        title: 'Greenfield Layout',
        location: 'North Suburbs',
        image: '/images/land-2.png',
        area: '1,200 – 3,000 sq.ft',
        configuration: 'Gated plots',
        status: 'Approved layout',
        highlights: ['Internal roads', 'Parks & open space', 'Gated entry'],
      },
      {
        id: 'land-highway-parcel',
        title: 'Highway Commercial Parcel',
        location: 'National Highway',
        image: '/images/land-3.png',
        area: '1.5 acres',
        configuration: 'Commercial land',
        status: 'Clear title',
        highlights: ['Highway frontage', 'Warehousing potential', 'Wide access road'],
      },
    ],
  },
]

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}
