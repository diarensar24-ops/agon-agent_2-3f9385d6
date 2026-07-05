export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
  description: string;
}

export const categories: Category[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    image: '/images/hero-living-room.jpg',
    count: 48,
    description: 'Sofas, coffee tables, TV units, and more',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    image: '/images/bedroom-luxury.jpg',
    count: 36,
    description: 'Beds, wardrobes, nightstands, and dressers',
  },
  {
    id: 'dining-room',
    name: 'Dining Room',
    image: '/images/dining-luxury.jpg',
    count: 29,
    description: 'Dining tables, chairs, and sideboards',
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    image: '/images/kitchen-luxury.jpg',
    count: 24,
    description: 'Kitchen cabinets, islands, and storage',
  },
  {
    id: 'office',
    name: 'Office',
    image: '/images/office-luxury.jpg',
    count: 22,
    description: 'Desks, office chairs, and storage solutions',
  },
  {
    id: 'children-room',
    name: "Children's Room",
    image: '/images/children-room.jpg',
    count: 18,
    description: 'Beds, desks, and playful storage',
  },
  {
    id: 'decoration',
    name: 'Decoration',
    image: '/images/decor-luxury.jpg',
    count: 45,
    description: 'Vases, mirrors, lighting, and accessories',
  },
];
