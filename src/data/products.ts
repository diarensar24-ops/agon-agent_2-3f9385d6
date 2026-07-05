export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery: string[];
  description: string;
  specifications: Record<string, string>;
  colors: string[];
  dimensions: string;
  material: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: 'milano-sectional-sofa',
    name: 'Milano Sectional Sofa',
    category: 'Living Room',
    price: 1899,
    oldPrice: 2299,
    image: '/images/product-sofa.jpg',
    gallery: ['/images/product-sofa.jpg', '/images/hero-living-room.jpg', '/images/product-coffee-table.jpg'],
    description: 'A luxurious sectional sofa upholstered in premium grey fabric. The Milano features deep cushioning, clean lines, and a modular design that adapts to any modern living space. Perfect for entertaining or relaxing.',
    specifications: {
      'Upholstery': 'Premium woven fabric',
      'Frame': 'Solid hardwood',
      'Cushion': 'High-density foam',
      'Legs': 'Brushed steel',
      'Warranty': '5 years',
    },
    colors: ['Charcoal', 'Light Grey', 'Navy', 'Beige'],
    dimensions: '320 x 180 x 85 cm',
    material: 'Fabric',
    isBestSeller: true,
  },
  {
    id: 'royal-upholstered-bed',
    name: 'Royal Upholstered Bed',
    category: 'Bedroom',
    price: 1499,
    image: '/images/product-bed.jpg',
    gallery: ['/images/product-bed.jpg', '/images/bedroom-luxury.jpg', '/images/product-wardrobe.jpg'],
    description: 'The Royal Upholstered Bed brings hotel-style luxury to your bedroom. Featuring a tall, padded headboard and soft-touch fabric, this bed creates a stunning centerpiece for restful nights.',
    specifications: {
      'Frame': 'Solid oak',
      'Upholstery': 'Velvet or linen',
      'Slats': 'Sprung wooden slats',
      'Storage': 'Optional ottoman',
      'Warranty': '10 years',
    },
    colors: ['Charcoal', 'Cream', 'Dusty Rose', 'Forest Green'],
    dimensions: '210 x 180 x 120 cm',
    material: 'Velvet',
    isNew: true,
  },
  {
    id: 'executive-leather-chair',
    name: 'Executive Leather Chair',
    category: 'Office',
    price: 649,
    oldPrice: 799,
    image: '/images/product-office-chair.jpg',
    gallery: ['/images/product-office-chair.jpg', '/images/office-luxury.jpg', '/images/product-bookshelf.jpg'],
    description: 'Designed for productivity and elegance, the Executive Leather Chair features ergonomic support, genuine leather upholstery, and polished aluminum base for a commanding office presence.',
    specifications: {
      'Upholstery': 'Genuine leather',
      'Base': 'Polished aluminum',
      'Mechanism': 'Multi-lock synchro',
      'Armrests': '4D adjustable',
      'Warranty': '5 years',
    },
    colors: ['Black', 'Brown', 'Grey'],
    dimensions: '68 x 68 x 110 cm',
    material: 'Leather',
    isBestSeller: true,
  },
  {
    id: 'sliding-door-wardrobe',
    name: 'Sliding Door Wardrobe',
    category: 'Bedroom',
    price: 1299,
    image: '/images/product-wardrobe.jpg',
    gallery: ['/images/product-wardrobe.jpg', '/images/bedroom-luxury.jpg'],
    description: 'Maximize your bedroom storage with this stunning sliding door wardrobe. Features mirrored panels, soft-close mechanisms, and a customizable interior layout.',
    specifications: {
      'Material': 'Melamine-faced chipboard',
      'Doors': 'Sliding with mirror',
      'Interior': 'Shelving + hanging rail',
      'Finish': 'Matte or high gloss',
      'Warranty': '7 years',
    },
    colors: ['White', 'Dark Oak', 'Graphite', 'Walnut'],
    dimensions: '240 x 220 x 65 cm',
    material: 'Wood',
  },
  {
    id: 'marble-coffee-table',
    name: 'Marble Coffee Table',
    category: 'Living Room',
    price: 799,
    image: '/images/product-coffee-table.jpg',
    gallery: ['/images/product-coffee-table.jpg', '/images/hero-living-room.jpg'],
    description: 'A statement piece for any living room, this marble-top coffee table combines natural stone beauty with a minimalist metal base for timeless sophistication.',
    specifications: {
      'Top': 'Natural marble',
      'Base': 'Powder-coated steel',
      'Finish': 'Polished',
      'Assembly': 'Minimal required',
      'Warranty': '3 years',
    },
    colors: ['White Marble', 'Black Marble', 'Emperador'],
    dimensions: '120 x 60 x 45 cm',
    material: 'Marble',
    isNew: true,
  },
  {
    id: 'media-tv-unit',
    name: 'Media TV Unit',
    category: 'Living Room',
    price: 699,
    image: '/images/product-tv-unit.jpg',
    gallery: ['/images/product-tv-unit.jpg', '/images/hero-living-room.jpg'],
    description: 'Keep your entertainment area organized and stylish with the Media TV Unit. Features push-to-open drawers, cable management, and a floating wall-mounted design.',
    specifications: {
      'Material': 'Engineered wood',
      'Finish': 'Wood veneer',
      'Mounting': 'Wall-mounted or floor',
      'Storage': '2 drawers + open shelf',
      'Warranty': '5 years',
    },
    colors: ['Dark Oak', 'Walnut', 'White'],
    dimensions: '200 x 45 x 50 cm',
    material: 'Wood',
  },
  {
    id: 'roma-dining-set',
    name: 'Roma Dining Set',
    category: 'Dining Room',
    price: 1599,
    oldPrice: 1899,
    image: '/images/product-dining-set.jpg',
    gallery: ['/images/product-dining-set.jpg', '/images/dining-luxury.jpg'],
    description: 'Gather around the Roma Dining Set, featuring a solid wood table and six ergonomically designed chairs. A perfect blend of Italian elegance and everyday durability.',
    specifications: {
      'Table top': 'Solid oak',
      'Chairs': 'Upholstered seat',
      'Seats': '6',
      'Finish': 'Natural oil',
      'Warranty': '7 years',
    },
    colors: ['Natural Oak', 'Dark Walnut', 'Black Ash'],
    dimensions: '180 x 90 x 75 cm',
    material: 'Wood',
    isBestSeller: true,
  },
  {
    id: 'modern-bookshelf',
    name: 'Modern Bookshelf',
    category: 'Office',
    price: 549,
    image: '/images/product-bookshelf.jpg',
    gallery: ['/images/product-bookshelf.jpg', '/images/office-luxury.jpg'],
    description: 'Showcase your books and decor with this geometric modern bookshelf. Its asymmetric compartments create visual interest while offering generous storage.',
    specifications: {
      'Material': 'Engineered wood + metal',
      'Shelves': '8 open compartments',
      'Mounting': 'Freestanding',
      'Finish': 'Matte lacquer',
      'Warranty': '5 years',
    },
    colors: ['White', 'Graphite', 'Oak'],
    dimensions: '160 x 30 x 190 cm',
    material: 'Wood',
  },
];

export const materials = ['Fabric', 'Leather', 'Wood', 'Marble', 'Metal'];
export const colors = ['Charcoal', 'Black', 'White', 'Grey', 'Beige', 'Brown', 'Navy', 'Green'];
