export interface GalleryImage {
  id: string;
  src: string;
  category: string;
  title: string;
}

export const galleryImages: GalleryImage[] = [
  { id: '1', src: '/images/hero-living-room.jpg', category: 'Living Rooms', title: 'Modern Living Room' },
  { id: '2', src: '/images/bedroom-luxury.jpg', category: 'Bedrooms', title: 'Master Bedroom' },
  { id: '3', src: '/images/dining-luxury.jpg', category: 'Dining Rooms', title: 'Elegant Dining' },
  { id: '4', src: '/images/kitchen-luxury.jpg', category: 'Kitchens', title: 'Contemporary Kitchen' },
  { id: '5', src: '/images/office-luxury.jpg', category: 'Offices', title: 'Executive Office' },
  { id: '6', src: '/images/decor-luxury.jpg', category: 'Decorations', title: 'Home Decor' },
  { id: '7', src: '/images/product-sofa.jpg', category: 'Living Rooms', title: 'Luxury Sofa' },
  { id: '8', src: '/images/product-bed.jpg', category: 'Bedrooms', title: 'Upholstered Bed' },
  { id: '9', src: '/images/product-dining-set.jpg', category: 'Dining Rooms', title: 'Dining Set' },
  { id: '10', src: '/images/children-room.jpg', category: 'Bedrooms', title: "Children's Room" },
  { id: '11', src: '/images/product-office-chair.jpg', category: 'Offices', title: 'Office Chair' },
  { id: '12', src: '/images/about-showroom.jpg', category: 'Living Rooms', title: 'Showroom Display' },
];

export const galleryCategories = ['All', 'Living Rooms', 'Bedrooms', 'Dining Rooms', 'Kitchens', 'Offices', 'Decorations'];
