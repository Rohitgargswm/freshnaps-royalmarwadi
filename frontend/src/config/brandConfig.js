export const brands = {
  freshnaps: {
    id: 'freshnaps',
    name: 'FreshNaps',
    slug: 'freshnaps',
    color: '#22c55e',
    colorLight: '#4ade80',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
    tagline: 'Wake Up Recharged. Every Single Day.',
    description: 'Premium home solutions from sleep comfort to heritage furniture. Quality craftsmanship for every room.',
    categories: ['Mattresses', 'Pillows', 'Bedsheets', 'Bedding Accessories'],
    searchPlaceholder: 'Search Mattresses...',
  },
  'royal-marwadi': {
    id: 'royal-marwadi',
    name: 'Royal Marwadi',
    slug: 'royal-marwadi',
    color: '#7c3aed',
    colorLight: '#a78bfa',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    tagline: 'Heritage Craftsmanship for Modern Living.',
    description: 'Hand-carved premium wooden furniture and traditional Rajasthani home decor.',
    categories: ['Living Room', 'Dining Sets', 'Bedroom Furniture', 'Home Decor'],
    searchPlaceholder: 'Search Furniture...',
  },
};

export const defaultBrand = 'freshnaps';

export const getBrandConfig = (slug) => brands[slug] || brands[defaultBrand];

export const brandList = Object.values(brands);

export default brands;
